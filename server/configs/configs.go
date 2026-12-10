package configs

import (
	gormext "github.com/h-varmazyar/gopack/gorm"
)

func New() (Configs, error) {
	cfg, err := load()
	if err != nil {
		return Configs{}, err
	}

	return cfg, nil
}

type Configs struct {
	DB          gormext.Configs
	Redis       Redis
	Server      Server
	UserService UserService
	OTP         OTPProviders
	LinkService LinkService
}

type OTPProviders struct {
	EmailProvider     string
	SMTPHost          string
	SMTPPort          int
	SMTPUsername      string
	SMTPPassword      string
	SMTPFrom          string
	SMSProvider       string
	KavenegarAPIKey   string
	KavenegarTemplate string
}
