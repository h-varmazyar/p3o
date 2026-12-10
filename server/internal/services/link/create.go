package link

import (
	"context"
	"strings"

	"github.com/h-varmazyar/p3o/internal/domain"
	"github.com/h-varmazyar/p3o/internal/entities"
	"github.com/h-varmazyar/p3o/internal/errors"
)

func (s Service) Create(ctx context.Context, req domain.LinkCreateReq) (domain.LinkCreateResp, error) {
	if !isValidLink(req.RealUrl) {
		return domain.LinkCreateResp{}, errors.ErrInvalidLink
	}

	req.Key = strings.TrimSpace(req.Key)
	if req.Key == "" {
		var err error
		req.Key, err = s.ReserveKey(ctx, req.UserId)
		if err != nil {
			return domain.LinkCreateResp{}, err
		}
	} else if !isValidKey(req.Key) {
		return domain.LinkCreateResp{}, errors.ErrInvalidKey
	} else if err := s.reserveExistingKey(ctx, req.Key, req.UserId); err != nil {
		return domain.LinkCreateResp{}, err
	}

	defer func() {
		if err := s.linksCache.ReleaseReservedKey(req.Key, req.UserId); err != nil {
			s.log.WithError(err).Error("failed to release link key reservation")
		}
	}()

	linkData := entities.Link{
		OwnerId:   req.UserId,
		Key:       req.Key,
		RealLink:  req.RealUrl,
		Immediate: req.Immediate,
		Status:    entities.LinkStatusActive,
	}

	link, err := s.linkRepo.Create(ctx, linkData)
	if err != nil {
		exists, checkErr := s.linkRepo.KeyExists(ctx, req.Key)
		if checkErr == nil && exists {
			return domain.LinkCreateResp{}, errors.ErrKeyUnavailable
		}
		return domain.LinkCreateResp{}, errors.ErrUnexpected.AddOriginalError(err)
	}

	if err = s.linksCache.Delete(req.Key); err != nil {
		s.log.Error(err)
	}

	return domain.LinkCreateResp{
		Url:       linkData.RealLink,
		Key:       linkData.Key,
		Status:    string(link.Status),
		Immediate: linkData.Immediate,
	}, nil
}

func (s Service) ReserveKey(ctx context.Context, userID uint) (string, error) {
	for attempt := 0; attempt < 10; attempt++ {
		key, err := pickKey()
		if err != nil {
			return "", errors.ErrKeyGenerationFailed.AddOriginalError(err)
		}

		exists, err := s.linkRepo.KeyExists(ctx, key)
		if err != nil {
			return "", err
		}
		if exists {
			continue
		}

		reserved, err := s.linksCache.ReserveKey(key, userID)
		if err != nil {
			return "", errors.ErrKeyReservationFailed.AddOriginalError(err)
		}
		if reserved {
			return key, nil
		}
	}

	return "", errors.ErrKeyGenerationFailed
}

func (s Service) CheckKeyAvailability(ctx context.Context, key string, userID uint) (bool, error) {
	key = strings.TrimSpace(key)
	if !isValidKey(key) {
		return false, errors.ErrInvalidKey
	}

	exists, err := s.linkRepo.KeyExists(ctx, key)
	if err != nil {
		return false, err
	}
	if exists {
		return false, nil
	}

	ownerID, reserved, err := s.linksCache.KeyReservationOwner(key)
	if err != nil {
		return false, errors.ErrKeyReservationFailed.AddOriginalError(err)
	}

	return !reserved || ownerID == userID, nil
}

func (s Service) reserveExistingKey(ctx context.Context, key string, userID uint) error {
	available, err := s.CheckKeyAvailability(ctx, key, userID)
	if err != nil {
		return err
	}
	if !available {
		return errors.ErrKeyUnavailable
	}

	reserved, err := s.linksCache.ReserveKey(key, userID)
	if err != nil {
		return errors.ErrKeyReservationFailed.AddOriginalError(err)
	}
	if !reserved {
		return errors.ErrKeyUnavailable
	}

	return nil
}
