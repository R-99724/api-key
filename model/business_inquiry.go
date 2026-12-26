package model

type BusinessInquiry struct {
	ID              int    `json:"id" gorm:"primaryKey"`
	UserID          int    `json:"user_id"`
	Username        string `json:"username"`
	CreatedAt       int64  `json:"created_at" gorm:"autoCreateTime"`
	BusinessDetails `gorm:"embedded"`
}

type BusinessDetails struct {
	Cooperation string `json:"cooperation" binding:"oneof=supplier purchase partnership"`
	Name        string `json:"name" binding:"required,max=80"`
	Email       string `json:"email" binding:"required,email,max=254"`
	Description string `json:"description" binding:"required,max=2000" gorm:"type:text"`
	Company     string `json:"company" binding:"max=120"`
	Contact     string `json:"contact" binding:"max=160"`
}

func (inquiry *BusinessInquiry) Insert() error {
	return DB.Create(inquiry).Error
}

func GetBusinessInquiries(offset, limit int) ([]BusinessInquiry, int64, error) {
	var items []BusinessInquiry
	var total int64
	if err := DB.Model(&BusinessInquiry{}).Count(&total).Error; err != nil {
		return nil, 0, err
	}
	err := DB.Order("id DESC").Offset(offset).Limit(limit).Find(&items).Error
	return items, total, err
}
