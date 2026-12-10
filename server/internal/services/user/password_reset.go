package user

import (
	"context"
	stdErr "errors"
	"fmt"
	"strings"
	"unicode/utf8"

	"github.com/h-varmazyar/p3o/internal/domain"
	"github.com/h-varmazyar/p3o/internal/entities"
	serviceErrors "github.com/h-varmazyar/p3o/internal/errors"
	"github.com/h-varmazyar/p3o/pkg/cache"
	"github.com/h-varmazyar/p3o/pkg/notification"
	"github.com/h-varmazyar/p3o/pkg/utils"
)

const (
	passwordResetKeyPrefix = "password-reset:"
	passwordResetPurpose   = "password_reset"
	maxPasswordResetTries  = 5
)

func (s Service) RequestPasswordReset(ctx context.Context, req domain.RequestPasswordResetReq) error {
	identifier := strings.TrimSpace(req.Identifier)
	user, channel, err := s.findPasswordResetUser(ctx, identifier)
	if err != nil {
		if err == serviceErrors.ErrInvalidPasswordReset {
			return err
		}
		if isUserNotFound(err) {
			return nil
		}
		return err
	}

	code, err := utils.RandomOTP(6)
	if err != nil {
		return err
	}

	key := passwordResetCacheKey(channel, identifier)
	created, err := s.verificationCodeCache.SetIfAbsent(key, cache.VerificationCode{
		Code:       code,
		Identifier: identifier,
		Purpose:    passwordResetPurpose,
	}, expirationDuration)
	if err != nil {
		return err
	}
	if !created {
		return nil
	}

	destination := identifier
	if channel == notification.SMSChannel {
		destination = user.Mobile
	} else if user.Email != nil {
		destination = *user.Email
	}
	if err := s.otpDelivery.SendOTP(ctx, channel, destination, code); err != nil {
		if deleteErr := s.verificationCodeCache.Delete(key); deleteErr != nil {
			return serviceErrors.ErrOTPProviderFailed.AddOriginalError(fmt.Errorf("delivery failed: %v; clearing reset code failed: %w", err, deleteErr))
		}
		return serviceErrors.ErrOTPProviderFailed.AddOriginalError(err)
	}
	return nil
}

func (s Service) ResetPassword(ctx context.Context, req domain.ResetPasswordReq) error {
	identifier := strings.TrimSpace(req.Identifier)
	if utf8.RuneCountInString(req.NewPassword) < 8 {
		return serviceErrors.ErrPasswordTooShort
	}
	if len(req.NewPassword) > 72 {
		return serviceErrors.ErrPasswordTooLong
	}

	user, channel, err := s.findPasswordResetUser(ctx, identifier)
	if err != nil {
		if err == serviceErrors.ErrInvalidPasswordReset || isUserNotFound(err) {
			return serviceErrors.ErrWrongVerificationCode
		}
		return err
	}

	key := passwordResetCacheKey(channel, identifier)
	verificationCode, err := s.verificationCodeCache.Get(key)
	if err != nil {
		return err
	}
	if verificationCode.Purpose != passwordResetPurpose || verificationCode.Identifier != identifier || req.Code == "" {
		return serviceErrors.ErrWrongVerificationCode
	}

	valid, err := s.verificationCodeCache.VerifyAndConsume(key, req.Code, maxPasswordResetTries)
	if err != nil {
		return err
	}
	if !valid {
		return serviceErrors.ErrWrongVerificationCode
	}

	user.HashedPassword, err = utils.GenerateHashPassword(req.NewPassword)
	if err != nil {
		return serviceErrors.ErrPasswordHashingFailed.AddOriginalError(err)
	}
	return s.userRepo.Update(ctx, user)
}

func (s Service) findPasswordResetUser(ctx context.Context, identifier string) (entities.User, notification.Channel, error) {
	if utils.IsValidMobile(identifier) {
		user, err := s.userRepo.ReturnByMobile(ctx, identifier)
		return user, notification.SMSChannel, err
	}
	if utils.IsValidEmail(identifier) {
		user, err := s.userRepo.ReturnByEmail(ctx, identifier)
		return user, notification.EmailChannel, err
	}
	return entities.User{}, "", serviceErrors.ErrInvalidPasswordReset
}

func passwordResetCacheKey(channel notification.Channel, identifier string) string {
	return passwordResetKeyPrefix + string(channel) + ":" + identifier
}

func isUserNotFound(err error) bool {
	return err != nil && stdErr.As(err, &serviceErrors.ErrUserNotFound)
}
