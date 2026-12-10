package cache

import (
	"context"
	"encoding/json"
	"fmt"
	"strconv"
	"time"

	"github.com/h-varmazyar/p3o/configs"
	"github.com/h-varmazyar/p3o/pkg/errors"
	log "github.com/sirupsen/logrus"

	"github.com/go-redis/redis/v8"
)

const keyReservationTTL = time.Minute
const keyReservationPrefix = "link:key-reservation:"

type Link struct {
	URL        string
	ID         uint
	OwnerID    uint
	Iimmidiate bool
	Error      *errors.Error
}

type LinkRedisCache struct {
	log    *log.Logger
	client *redis.Client
	ctx    context.Context
}

func NewLinkRedisCache(log *log.Logger, cfg configs.Redis) (*LinkRedisCache, error) {
	ctx := context.Background()
	client := redis.NewClient(&redis.Options{
		Addr:     cfg.Address,
		Password: cfg.Password,
		DB:       cfg.LinkCacheDB,
		PoolSize: 10,
	})

	// Test connection
	if _, err := client.Ping(ctx).Result(); err != nil {
		return nil, err
	}

	if err := client.ConfigSet(ctx, "maxmemory", "100mb").Err(); err != nil {
		return nil, err
	}

	if err := client.ConfigSet(ctx, "maxmemory-policy", "allkeys-lfu").Err(); err != nil {
		return nil, err
	}

	return &LinkRedisCache{
		log:    log,
		client: client,
		ctx:    ctx,
	}, nil
}

func (c *LinkRedisCache) Get(key string) (Link, bool, error) {

	val, err := c.client.Get(c.ctx, key).Result()
	if err == redis.Nil {
		return Link{}, false, nil
	} else if err != nil {
		return Link{}, false, err
	}

	link := Link{}

	err = json.Unmarshal([]byte(val), &link)
	if err != nil {
		return Link{}, false, err
	}

	return link, true, nil
}

func (c *LinkRedisCache) Set(key string, link Link) error {
	cacheValue, err := json.Marshal(link)
	if err != nil {
		return err
	}
	return c.client.Set(c.ctx, key, cacheValue, 0).Err() // No TTL, LFU handles eviction
}

func (c *LinkRedisCache) Delete(key string) error {
	return c.client.Del(c.ctx, key).Err()
}

func (c *LinkRedisCache) ReserveKey(key string, ownerID uint) (bool, error) {
	reservationKey := keyReservationPrefix + key
	owner := strconv.FormatUint(uint64(ownerID), 10)

	reserved, err := c.client.SetNX(c.ctx, reservationKey, owner, keyReservationTTL).Result()
	if err != nil {
		return false, err
	}
	if reserved {
		return true, nil
	}

	currentOwner, err := c.client.Get(c.ctx, reservationKey).Result()
	if err == redis.Nil {
		return false, nil
	}
	if err != nil {
		return false, err
	}

	return currentOwner == owner, nil
}

func (c *LinkRedisCache) KeyReservationOwner(key string) (uint, bool, error) {
	owner, err := c.client.Get(c.ctx, keyReservationPrefix+key).Result()
	if err == redis.Nil {
		return 0, false, nil
	}
	if err != nil {
		return 0, false, err
	}

	ownerID, err := strconv.ParseUint(owner, 10, 64)
	if err != nil {
		return 0, false, fmt.Errorf("invalid owner for reserved link key %q: %w", key, err)
	}

	return uint(ownerID), true, nil
}

func (c *LinkRedisCache) ReleaseReservedKey(key string, ownerID uint) error {
	const releaseReservationScript = `
if redis.call("GET", KEYS[1]) == ARGV[1] then
	return redis.call("DEL", KEYS[1])
end
return 0
`

	return c.client.Eval(
		c.ctx,
		releaseReservationScript,
		[]string{keyReservationPrefix + key},
		strconv.FormatUint(uint64(ownerID), 10),
	).Err()
}
