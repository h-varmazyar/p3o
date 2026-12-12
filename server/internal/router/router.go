package router

import (
	"context"
	"fmt"
	"net"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/h-varmazyar/p3o/internal/domain"
	"github.com/h-varmazyar/p3o/internal/router/middlewares"
	v1 "github.com/h-varmazyar/p3o/internal/router/v1"
	"github.com/h-varmazyar/p3o/pkg/utils"
	log "github.com/sirupsen/logrus"
)

type linkService interface {
	ReturnByKey(ctx context.Context, key, password string) (domain.Link, error)
}

type Router struct {
	log      *log.Logger
	v1Router v1.Router
	linkSrv  linkService
}

func New(log *log.Logger, v1Router v1.Router, linkSrv linkService) Router {
	return Router{
		v1Router: v1Router,
		linkSrv:  linkSrv,
		log:      log,
	}
}

func (r Router) StartServing(ginEngine *gin.Engine, address string) error {
	handleRedirects(ginEngine, r.linkSrv)

	// ginEngine.Use(middlewares.CORSMiddleware())
	r.RegisterRoutes(ginEngine)

	srv := &http.Server{
		Addr:    address,
		Handler: ginEngine,
	}

	ln, err := net.Listen("tcp", srv.Addr)
	if err != nil {
		fmt.Println("[My Demo] Failed to start HTTP Server at", srv.Addr)
		return err
	}
	go srv.Serve(ln)

	return err
}

func (r Router) RegisterRoutes(ginRouter *gin.Engine) {
	r.log.Infof("********** registering routes")
	ginRouter.Use(gin.Recovery())
	ginRouter.Use(gin.Logger())
	ginRouter.Use(middlewares.CORSMiddleware())
	// apiRouter := ginRouter.Group("/api")
	r.v1Router.RegisterRoutes(ginRouter.Group("/"))
	r.log.Info("all routes registered")
}

func handleRedirects(router *gin.Engine, linkSrv linkService) {
	router.GET("/:key", func(c *gin.Context) {
		key := c.Param("key")
		password := c.Query("p")
		link, err := linkSrv.ReturnByKey(c, key, password)
		if err != nil {
			utils.JsonHttpResponse(c, nil, err, false)
			return
		}
		c.Redirect(http.StatusTemporaryRedirect, link.Url)
	})
}
