package domain

import "time"

type ChangePasswordReq struct {
	UserId      uint   `json:"user_id"`
	OldPassword string `json:"old_password"`
	NewPassword string `json:"new_password"`
}

type UserInfo struct {
	FirstName  string `json:"first_name"`
	LastName   string `json:"last_name"`
	Email      string `json:"email"`
	Mobile     string `json:"mobile"`
	IsVerified bool   `json:"is_verified"`
}

type EditUserReq struct {
	UserId    uint   `json:"user_id"`
	FirstName string `json:"first_name"`
	LastName  string `json:"last_name"`
	Email     string `json:"email"`
}

type RegisterUserReq struct {
	Password string `json:"code"`
	Mobile   string `json:"mobile"`
}

type VerifyUserReq struct {
	Mobile string `json:"mobile"`
	Code   string `json:"code"`
}

type RequestPasswordResetReq struct {
	Identifier string `json:"identifier"`
}

type ResetPasswordReq struct {
	Identifier  string `json:"identifier"`
	Code        string `json:"code"`
	NewPassword string `json:"new_password"`
}

type RegisterResp struct {
	ExpirationDuration time.Duration `json:"expiration_duration"`
}
