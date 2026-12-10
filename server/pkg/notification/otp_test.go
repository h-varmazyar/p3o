package notification

import (
	"context"
	"errors"
	"testing"
)

type testOTPProvider struct {
	destination string
	code        string
	err         error
	calls       int
}

func (p *testOTPProvider) SendOTP(_ context.Context, destination, code string) error {
	p.destination = destination
	p.code = code
	p.calls++
	return p.err
}

func TestProviderRegistryDispatchesByChannel(t *testing.T) {
	emailProvider := &testOTPProvider{}
	smsProvider := &testOTPProvider{}
	registry := NewProviderRegistry(emailProvider, smsProvider)

	if err := registry.SendOTP(context.Background(), EmailChannel, "user@example.com", "123456"); err != nil {
		t.Fatalf("SendOTP returned an error: %v", err)
	}
	if emailProvider.calls != 1 || emailProvider.destination != "user@example.com" || emailProvider.code != "123456" {
		t.Fatalf("email provider received unexpected values: %+v", emailProvider)
	}
	if smsProvider.calls != 0 {
		t.Fatalf("SMS provider was called for an email OTP: %d calls", smsProvider.calls)
	}

	if err := registry.SendOTP(context.Background(), SMSChannel, "+989121234567", "654321"); err != nil {
		t.Fatalf("SendOTP returned an error: %v", err)
	}
	if smsProvider.calls != 1 || smsProvider.destination != "+989121234567" || smsProvider.code != "654321" {
		t.Fatalf("SMS provider received unexpected values: %+v", smsProvider)
	}
}

func TestProviderRegistryReturnsProviderErrors(t *testing.T) {
	expectedErr := errors.New("provider unavailable")
	registry := NewProviderRegistry(&testOTPProvider{err: expectedErr}, nil)

	err := registry.SendOTP(context.Background(), EmailChannel, "user@example.com", "123456")
	if !errors.Is(err, expectedErr) {
		t.Fatalf("SendOTP error = %v, want wrapped provider error", err)
	}
	if err := registry.SendOTP(context.Background(), SMSChannel, "+989121234567", "123456"); err == nil {
		t.Fatal("SendOTP should report a missing provider")
	}
}
