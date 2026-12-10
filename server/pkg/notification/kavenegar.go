package notification

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"net/url"
	"strings"
	"time"
)

type KavenegarProvider struct {
	APIKey   string
	Template string
	Client   *http.Client
}

func (p KavenegarProvider) SendOTP(ctx context.Context, destination, code string) error {
	if p.APIKey == "" || p.Template == "" {
		return errors.New("Kavenegar API key and verification template must be configured")
	}

	values := url.Values{
		"receptor": {destination},
		"token":    {code},
		"template": {p.Template},
	}
	endpoint := "https://api.kavenegar.com/v1/" + url.PathEscape(p.APIKey) + "/verify/lookup.json"
	request, err := http.NewRequestWithContext(ctx, http.MethodPost, endpoint, strings.NewReader(values.Encode()))
	if err != nil {
		return fmt.Errorf("create Kavenegar request: %w", err)
	}
	request.Header.Set("Content-Type", "application/x-www-form-urlencoded")

	client := p.Client
	if client == nil {
		client = &http.Client{Timeout: 10 * time.Second}
	}
	response, err := client.Do(request)
	if err != nil {
		return fmt.Errorf("call Kavenegar API: %w", err)
	}
	defer response.Body.Close()

	var result struct {
		Return struct {
			Status  int    `json:"status"`
			Message string `json:"message"`
		} `json:"return"`
	}
	if err := json.NewDecoder(response.Body).Decode(&result); err != nil {
		return fmt.Errorf("decode Kavenegar response: %w", err)
	}
	if response.StatusCode < http.StatusOK || response.StatusCode >= http.StatusMultipleChoices {
		return fmt.Errorf("Kavenegar returned HTTP status %d", response.StatusCode)
	}
	if result.Return.Status != http.StatusOK {
		return fmt.Errorf("Kavenegar rejected OTP request: %s", result.Return.Message)
	}
	return nil
}
