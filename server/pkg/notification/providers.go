package notification

import (
	"fmt"
	"strings"

	"github.com/h-varmazyar/p3o/configs"
)

func NewProviders(cfg configs.OTPProviders) (OTPDelivery, error) {
	emailProviderName := strings.ToLower(strings.TrimSpace(cfg.EmailProvider))
	if emailProviderName == "" {
		emailProviderName = "smtp"
	}
	if emailProviderName != "smtp" {
		return nil, fmt.Errorf("%w: email provider %q", ErrInvalidProvider, emailProviderName)
	}

	smsProviderName := strings.ToLower(strings.TrimSpace(cfg.SMSProvider))
	if smsProviderName == "" {
		smsProviderName = "kavenegar"
	}
	if smsProviderName != "kavenegar" {
		return nil, fmt.Errorf("%w: SMS provider %q", ErrInvalidProvider, smsProviderName)
	}

	return NewProviderRegistry(
		SMTPProvider{
			Host:     cfg.SMTPHost,
			Port:     cfg.SMTPPort,
			Username: cfg.SMTPUsername,
			Password: cfg.SMTPPassword,
			From:     cfg.SMTPFrom,
		},
		KavenegarProvider{
			APIKey:   cfg.KavenegarAPIKey,
			Template: cfg.KavenegarTemplate,
		},
	), nil
}
