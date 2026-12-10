package cache

import (
	"context"
	"errors"
	"time"

	"github.com/goccy/go-json"
	"github.com/h-varmazyar/p3o/configs"
	"github.com/redis/go-redis/v9"
	log "github.com/sirupsen/logrus"
)

type VerificationCode struct {
	Code       string `json:"code"`
	Mobile     string `json:"mobile"`
	Password   string `json:"password"`
	Identifier string `json:"identifier,omitempty"`
	Purpose    string `json:"purpose,omitempty"`
	Attempts   int    `json:"attempts,omitempty"`
}
type VerificationCodeRedisCache struct {
	log    *log.Logger
	client *redis.Client
	ctx    context.Context
}

func NewVerificationCodeRedisCache(log *log.Logger, cfg configs.Redis) (*VerificationCodeRedisCache, error) {
	ctx := context.Background()
	client := redis.NewClient(&redis.Options{
		Addr:     cfg.Address,
		Password: cfg.Password,
		DB:       cfg.RegisterOTPDB,
		PoolSize: 10,
	})

	// Test connection
	if _, err := client.Ping(ctx).Result(); err != nil {
		return nil, err
	}

	if err := client.ConfigSet(ctx, "maxmemory", "100mb").Err(); err != nil {
		return nil, err
	}

	return &VerificationCodeRedisCache{
		log:    log,
		client: client,
		ctx:    ctx,
	}, nil
}

func (c *VerificationCodeRedisCache) Get(key string) (VerificationCode, error) {
	val, err := c.client.Get(c.ctx, key).Result()
	if errors.Is(err, redis.Nil) {
		return VerificationCode{}, nil
	} else if err != nil {
		return VerificationCode{}, err
	}

	vc := VerificationCode{}
	if err = json.Unmarshal([]byte(val), &vc); err != nil {
		return VerificationCode{}, err
	}

	return vc, nil
}

func (c *VerificationCodeRedisCache) Set(key string, codeValue VerificationCode, expirationDuration time.Duration) error {
	encoded, err := json.Marshal(codeValue)
	if err != nil {
		return err
	}
	return c.client.SetEx(c.ctx, key, string(encoded), expirationDuration).Err()
}

func (c *VerificationCodeRedisCache) SetIfAbsent(key string, codeValue VerificationCode, expirationDuration time.Duration) (bool, error) {
	encoded, err := json.Marshal(codeValue)
	if err != nil {
		return false, err
	}
	return c.client.SetNX(c.ctx, key, string(encoded), expirationDuration).Result()
}

func (c *VerificationCodeRedisCache) Delete(key string) error {
	return c.client.Del(c.ctx, key).Err()
}

func (c *VerificationCodeRedisCache) VerifyAndConsume(key, expectedCode string, maxAttempts int) (bool, error) {
	const verifyScript = `
local value = redis.call('GET', KEYS[1])
if not value then
  return 0
end

local data = cjson.decode(value)
if data.code == ARGV[1] then
  redis.call('DEL', KEYS[1])
  return 1
end

data.attempts = (tonumber(data.attempts) or 0) + 1
if data.attempts >= tonumber(ARGV[2]) then
  redis.call('DEL', KEYS[1])
else
  local ttl = redis.call('PTTL', KEYS[1])
  redis.call('SET', KEYS[1], cjson.encode(data))
  if ttl > 0 then
    redis.call('PEXPIRE', KEYS[1], ttl)
  end
end
return 0
`
	result, err := c.client.Eval(c.ctx, verifyScript, []string{key}, expectedCode, maxAttempts).Int()
	if err != nil {
		return false, err
	}
	return result == 1, nil
}
