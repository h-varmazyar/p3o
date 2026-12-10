package link

import (
	"context"
	"crypto/rand"
	"encoding/base32"
	"regexp"
	"strings"
	"time"

	"github.com/h-varmazyar/p3o/configs"
	"github.com/h-varmazyar/p3o/internal/entities"
	visitRepo "github.com/h-varmazyar/p3o/internal/repositories/visit"
	"github.com/h-varmazyar/p3o/pkg/cache"
	"github.com/h-varmazyar/p3o/pkg/pagination"
	log "github.com/sirupsen/logrus"
)

type linkRepository interface {
	Create(ctx context.Context, link entities.Link) (entities.Link, error)
	ReturnByKey(ctx context.Context, key string) (entities.Link, error)
	KeyExists(ctx context.Context, key string) (bool, error)
	List(ctx context.Context, userId uint, paginator pagination.Paginator) ([]entities.Link, pagination.Pagination, error)
	Update(ctx context.Context, link entities.Link) error
	UpdateFields(ctx context.Context, id uint, fields map[string]any) error
	TotalLinkCount(ctx context.Context, userId uint) (int64, error)
	TotalVisits(ctx context.Context, userId uint) (int64, error)
	Delete(ctx context.Context, key string) error
}

type visitRepository interface {
	VisitCount(ctx context.Context, userId uint, from, to time.Time) (int64, error)
	DailyVisitCount(ctx context.Context, userId, linkId uint, count uint) ([]visitRepo.DailyCount, error)
	ReturnByID(ctx context.Context, id string) (entities.Visit, error)
	Update(ctx context.Context, visit entities.Visit) error
	Create(ctx context.Context, visit entities.Visit) (entities.Visit, error)
}

type Service struct {
	log        *log.Logger
	linkRepo   linkRepository
	visitRepo  visitRepository
	cfg        configs.LinkService
	linksCache *cache.LinkRedisCache
}

func New(log *log.Logger, cfg configs.LinkService, linkRepo linkRepository, visitRepo visitRepository, linksCache *cache.LinkRedisCache) Service {
	return Service{
		log:        log,
		cfg:        cfg,
		linkRepo:   linkRepo,
		visitRepo:  visitRepo,
		linksCache: linksCache,
	}
}

func pickKey() (string, error) {
	randomBytes := make([]byte, 5)
	if _, err := rand.Read(randomBytes); err != nil {
		return "", err
	}

	return strings.ToLower(base32.StdEncoding.WithPadding(base32.NoPadding).EncodeToString(randomBytes)), nil
}

func isValidLink(link string) bool {
	pattern, err := regexp.Compile(`^(http|ftp|https)?(\:\/\/)?[\w-]+(\.[\w-]+)+([\w.,@?^!=%&amp;:\/~+#-]*[\w@?^=%&amp;\/~+#-])+$`)
	if err != nil {
		return false
	}

	return pattern.MatchString(link)
}

func isValidKey(key string) bool {
	if len(key) < 3 {
		return false
	}

	valid, err := regexp.MatchString(`^[a-zA-Z0-9_-]+$`, key)
	return err == nil && valid
}
