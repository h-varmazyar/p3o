package auth

import (
	"github.com/gin-gonic/gin"
	"github.com/h-varmazyar/p3o/internal/domain"
	"github.com/h-varmazyar/p3o/internal/errors"
	"github.com/h-varmazyar/p3o/pkg/utils"
)

func (c *Controller) RequestPasswordReset(ctx *gin.Context) {
	req := domain.RequestPasswordResetReq{}
	if err := ctx.ShouldBindJSON(&req); err != nil {
		utils.JsonHttpResponse(ctx, nil, errors.ErrInvalidData.AddOriginalError(err), false)
		return
	}

	if err := c.userService.RequestPasswordReset(ctx, req); err != nil {
		utils.JsonHttpResponse(ctx, nil, err, false)
		return
	}
	utils.JsonHttpResponse(ctx, "", nil, true)
}

func (c *Controller) ResetPassword(ctx *gin.Context) {
	req := domain.ResetPasswordReq{}
	if err := ctx.ShouldBindJSON(&req); err != nil {
		utils.JsonHttpResponse(ctx, nil, errors.ErrInvalidData.AddOriginalError(err), false)
		return
	}

	if err := c.userService.ResetPassword(ctx, req); err != nil {
		utils.JsonHttpResponse(ctx, nil, err, false)
		return
	}
	utils.JsonHttpResponse(ctx, "", nil, true)
}
