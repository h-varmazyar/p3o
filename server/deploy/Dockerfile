FROM golang:1.26-alpine AS builder

ARG CMD_PATH=./cmd/main.go

WORKDIR /src

RUN apk add --no-cache ca-certificates git

ENV GOPROXY=https://goproxy.cn,direct

COPY go.mod go.sum ./
RUN go mod download

COPY . .

RUN CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build \
    -ldflags="-s -w" \
    -o /out/p3o \
    "${CMD_PATH}"

FROM alpine:3.21

RUN apk add --no-cache ca-certificates tzdata \
    && addgroup -S app \
    && adduser -S app -G app

WORKDIR /app

COPY --from=builder /out/p3o /app/p3o
COPY assets/locales ./assets/locales

# The upload directories exist and belong to app, so the service can write to them even
# before a volume is mounted. A bind-mounted host directory keeps its own owner: it must be
# writable by app's uid (docker compose exec gozargah id -u).
RUN mkdir -p /app/configs && chown -R app:app /app/p3o

USER app

EXPOSE 8080

ENTRYPOINT ["/app/p3o"]
