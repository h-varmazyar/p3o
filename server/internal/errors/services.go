package errors

import (
	"net/http"

	"github.com/h-varmazyar/p3o/pkg/errors"
)

// Link service errors :300ab
var (
	ErrLinkOwnerMismatch       = errors.NewWithHttp("services.link.owner_mismatch", 30000, http.StatusForbidden)
	ErrLinkActivatedBefore     = errors.NewWithHttp("services.link.activated_before", 30001, http.StatusBadRequest)
	ErrLinkDeactivatedBefore   = errors.NewWithHttp("services.link.deactivated_before", 30002, http.StatusBadRequest)
	ErrLinkActivationBanned    = errors.NewWithHttp("services.link.activation_banned", 30003, http.StatusForbidden)
	ErrInvalidLink             = errors.NewWithHttp("services.link.invalid_link", 30004, http.StatusBadRequest)
	ErrKeyGenerationFailed     = errors.NewWithHttp("services.link.key_generation_failed", 30005, http.StatusInternalServerError)
	ErrLinkVisitMismatch       = errors.NewWithHttp("services.link.link_visit_mismatch", 30006, http.StatusBadRequest)
	ErrLinkExpired             = errors.NewWithHttp("services.link.link_expired", 30007, http.StatusPreconditionFailed)
	ErrLinkProtectedByPassword = errors.NewWithHttp("services.link.link_protected_by_password", 30008, http.StatusForbidden)
	ErrInvalidLinkPassword     = errors.NewWithHttp("services.link.invalid_password", 30009, http.StatusForbidden)
	ErrInvalidKey              = errors.NewWithHttp("کلید باید حداقل ۳ کاراکتر و فقط شامل حروف انگلیسی، اعداد، خط تیره یا زیرخط باشد", 30010, http.StatusBadRequest)
	ErrKeyUnavailable          = errors.NewWithHttp("این کلید قبلاً استفاده شده یا در حال رزرو است", 30011, http.StatusConflict)
	ErrKeyReservationFailed    = errors.NewWithHttp("رزرو کلید ممکن نشد", 30012, http.StatusInternalServerError)
)

// user service errors :301ab
var (
	ErrWrongPassword           = errors.NewWithHttp("services.user.wrong_password", 30100, http.StatusBadRequest)
	ErrLoginFailed             = errors.NewWithHttp("services.user.login_failed", 30101, http.StatusBadRequest)
	ErrInvalidUsernamePassword = errors.NewWithHttp("services.user.invalid_username", 30102, http.StatusBadRequest)
	ErrPasswordHashingFailed   = errors.NewWithHttp("services.user.password_hashing_failed", 30103, http.StatusInternalServerError)
	ErrMobileMismatch          = errors.NewWithHttp("services.user.mobile_mismatch", 30104, http.StatusBadRequest)
	ErrWrongVerificationCode   = errors.NewWithHttp("services.user.wrong_verificationCode", 30105, http.StatusBadRequest)
	ErrUserMobileAvailable     = errors.NewWithHttp("services.user.user_mobile_available", 30106, http.StatusBadRequest)
	ErrInvalidPasswordReset    = errors.NewWithHttp("services.user.invalid_password_reset", 30107, http.StatusBadRequest)
	ErrPasswordTooShort        = errors.NewWithHttp("services.user.password_too_short", 30108, http.StatusBadRequest)
	ErrOTPProviderFailed       = errors.NewWithHttp("services.user.otp_provider_failed", 30109, http.StatusInternalServerError)
	ErrPasswordTooLong         = errors.NewWithHttp("services.user.password_too_long", 30110, http.StatusBadRequest)
)
