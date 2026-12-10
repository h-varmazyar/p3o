package configs

import (
	"errors"
	"fmt"

	gormext "github.com/h-varmazyar/gopack/gorm"
	"github.com/spf13/viper"
)

func load() (Configs, error) {
	viper.SetConfigType("env")
	viper.AddConfigPath(".")
	viper.SetConfigName(".env")
	viper.AllowEmptyEnv(true)

	viper.AutomaticEnv()
	if err := viper.ReadInConfig(); err != nil {
		if !errors.As(err, &viper.ConfigFileNotFoundError{}) {
			return Configs{}, fmt.Errorf("reading config: %w", err)
		}
	}

	return Configs{
		DB: gormext.Configs{
			Port:        uint16(loadInt("POSTGRES_PORT")),
			Host:        loadString("POSTGRES_HOST"),
			Username:    loadString("POSTGRES_USERNAME"),
			Password:    loadString("POSTGRES_PASSWORD"),
			Name:        loadString("POSTGRES_DB_NAME"),
			IsSSLEnable: loadBool("IS_SSL_ENABLE"),
		},
		Redis: Redis{
			Address:       loadString("REDIS_ADDRESS"),
			Username:      loadString("REDIS_USERNAME"),
			Password:      loadString("REDIS_PASSWORD"),
			LinkCacheDB:   loadInt("REDIS_LINK_CACHE_DB"),
			RegisterOTPDB: loadInt("REDIS_REGISTER_OTP_DB"),
		},
		Server: Server{
			HttpAddress: loadString("SERVER_HOST"),
			HttpPort:    loadInt("SERVER_PORT"),
		},
		UserService: UserService{
			//JWTPublicKey:  loadString("JWT_PUBLIC_KEY"),
			//JWTPrivateKey: loadString("JWT_PRIVATE_KEY"),
		},
		OTP: OTPProviders{
			EmailProvider:     loadString("OTP_EMAIL_PROVIDER"),
			SMTPHost:          loadString("SMTP_HOST"),
			SMTPPort:          loadInt("SMTP_PORT"),
			SMTPUsername:      loadString("SMTP_USERNAME"),
			SMTPPassword:      loadString("SMTP_PASSWORD"),
			SMTPFrom:          loadString("SMTP_FROM"),
			SMSProvider:       loadString("OTP_SMS_PROVIDER"),
			KavenegarAPIKey:   loadString("KAVENEGAR_API_KEY"),
			KavenegarTemplate: loadString("KAVENEGAR_TEMPLATE"),
		},
		LinkService: LinkService{
			IndirectBaseURL: loadString("INDIRECT_BASE_URL"),
		},
	}, nil
}
