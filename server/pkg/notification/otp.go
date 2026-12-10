package notification

import (
	"context"
	"errors"
	"fmt"
)

type Channel string

const (
	EmailChannel Channel = "email"
	SMSChannel   Channel = "sms"
)

type OTPProvider interface {
	SendOTP(ctx context.Context, destination, code string) error
}

type OTPDelivery interface {
	SendOTP(ctx context.Context, channel Channel, destination, code string) error
}

type ProviderRegistry struct {
	providers map[Channel]OTPProvider
}

func NewProviderRegistry(emailProvider, smsProvider OTPProvider) *ProviderRegistry {
	return &ProviderRegistry{
		providers: map[Channel]OTPProvider{
			EmailChannel: emailProvider,
			SMSChannel:   smsProvider,
		},
	}
}

func (r *ProviderRegistry) SendOTP(ctx context.Context, channel Channel, destination, code string) error {
	provider, ok := r.providers[channel]
	if !ok || provider == nil {
		return fmt.Errorf("no OTP provider configured for %q", channel)
	}
	if err := provider.SendOTP(ctx, destination, code); err != nil {
		return fmt.Errorf("send OTP via %s provider: %w", channel, err)
	}
	return nil
}

var ErrInvalidProvider = errors.New("invalid OTP provider")
