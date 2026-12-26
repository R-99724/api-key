package controller

import (
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/QuantumNous/new-api/common"
	"github.com/QuantumNous/new-api/model"
	"github.com/gin-gonic/gin"
	"github.com/glebarez/sqlite"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
	"gorm.io/gorm"
)

func TestBusinessInquiry(t *testing.T) {
	db, err := gorm.Open(sqlite.Open(":memory:"), &gorm.Config{})
	require.NoError(t, err)
	sqlDB, err := db.DB()
	require.NoError(t, err)
	defer sqlDB.Close()
	previous := model.DB
	model.DB = db
	defer func() { model.DB = previous }()
	require.NoError(t, db.AutoMigrate(&model.BusinessInquiry{}))

	const body = `{"user_id":1,"username":"forged","name":" Lee ","email":"lee@example.org","description":"API","cooperation":"purchase","contact":"123","company":"Example"}`
	submit := func(input string, loggedIn bool) bool {
		w := httptest.NewRecorder()
		c, _ := gin.CreateTestContext(w)
		c.Request = httptest.NewRequest("POST", "/api/business-inquiries", strings.NewReader(input))
		if loggedIn {
			c.Set("id", 42)
			c.Set("username", "member")
		}
		CreateBusinessInquiry(c)
		var response struct {
			Success bool `json:"success"`
		}
		require.NoError(t, common.UnmarshalJsonStr(w.Body.String(), &response))
		return response.Success
	}
	for _, invalid := range []string{strings.Replace(body, " Lee ", "   ", 1), strings.Replace(body, "purchase", "other", 1), strings.Replace(body, "lee@example.org", "invalid", 1)} {
		assert.False(t, submit(invalid, false))
	}
	require.True(t, submit(body, false))
	require.True(t, submit(body, true))
	for page, username := range map[string]string{"1": "member", "2": ""} {
		w := httptest.NewRecorder()
		c, _ := gin.CreateTestContext(w)
		c.Request = httptest.NewRequest("GET", "/api/business-inquiries?page_size=1&p="+page, nil)
		ListBusinessInquiries(c)
		var result struct {
			Data struct {
				Total int
				Items []model.BusinessInquiry
			}
		}
		require.NoError(t, common.UnmarshalJsonStr(w.Body.String(), &result))
		require.Equal(t, 2, result.Data.Total)
		require.Len(t, result.Data.Items, 1)
		item := result.Data.Items[0]
		assert.Equal(t, username, item.Username)
		assert.Equal(t, map[string]int{"1": 42, "2": 0}[page], item.UserID)
		assert.Equal(t, "Lee", item.Name)
		assert.Equal(t, "123", item.Contact)
		assert.Positive(t, item.CreatedAt)
	}
}
