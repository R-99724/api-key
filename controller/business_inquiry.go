package controller

import (
	"strings"

	"github.com/QuantumNous/new-api/common"
	"github.com/QuantumNous/new-api/i18n"
	"github.com/QuantumNous/new-api/model"
	"github.com/gin-gonic/gin"
)

func CreateBusinessInquiry(c *gin.Context) {
	var details model.BusinessDetails
	if err := c.ShouldBindJSON(&details); err != nil {
		common.ApiErrorI18n(c, i18n.MsgInvalidParams)
		return
	}
	details.Name = strings.TrimSpace(details.Name)
	details.Description = strings.TrimSpace(details.Description)
	details.Company = strings.TrimSpace(details.Company)
	details.Contact = strings.TrimSpace(details.Contact)
	if details.Name == "" || details.Description == "" {
		common.ApiErrorI18n(c, i18n.MsgInvalidParams)
		return
	}
	inquiry := model.BusinessInquiry{BusinessDetails: details, UserID: c.GetInt("id"), Username: c.GetString("username")}
	if err := inquiry.Insert(); err != nil {
		common.ApiErrorI18n(c, i18n.MsgDatabaseError)
		return
	}
	common.ApiSuccess(c, nil)
}

func ListBusinessInquiries(c *gin.Context) {
	page := common.GetPageQuery(c)
	if page.Page < 1 || page.PageSize < 1 {
		common.ApiErrorI18n(c, i18n.MsgInvalidParams)
		return
	}
	items, total, err := model.GetBusinessInquiries(page.GetStartIdx(), page.GetPageSize())
	if err != nil {
		common.ApiErrorI18n(c, i18n.MsgDatabaseError)
		return
	}
	page.SetItems(items)
	page.SetTotal(int(total))
	common.ApiSuccess(c, page)
}
