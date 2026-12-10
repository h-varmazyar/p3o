package notification

import (
	"context"
	"crypto/tls"
	"errors"
	"fmt"
	"io"
	"net"
	"net/mail"
	"net/smtp"
	"strconv"
	"strings"
	"time"
)

type SMTPProvider struct {
	Host     string
	Port     int
	Username string
	Password string
	From     string
}

func (p SMTPProvider) SendOTP(ctx context.Context, destination, code string) error {
	if p.Host == "" || p.Port <= 0 || p.From == "" {
		return errors.New("SMTP host, port, and sender address must be configured")
	}
	if (p.Username == "") != (p.Password == "") {
		return errors.New("SMTP username and password must both be configured")
	}

	from, err := mail.ParseAddress(p.From)
	if err != nil {
		return fmt.Errorf("invalid SMTP sender address: %w", err)
	}
	to, err := mail.ParseAddress(destination)
	if err != nil {
		return fmt.Errorf("invalid email destination: %w", err)
	}
	if err := ctx.Err(); err != nil {
		return err
	}

	address := net.JoinHostPort(p.Host, strconv.Itoa(p.Port))
	dialer := &net.Dialer{Timeout: 10 * time.Second}
	connection, err := dialer.DialContext(ctx, "tcp", address)
	if err != nil {
		return fmt.Errorf("connect to SMTP server: %w", err)
	}
	defer connection.Close()

	if err := connection.SetDeadline(time.Now().Add(15 * time.Second)); err != nil {
		return fmt.Errorf("set SMTP connection deadline: %w", err)
	}

	tlsConfig := &tls.Config{
		ServerName: p.Host,
		MinVersion: tls.VersionTLS12,
	}
	if p.Port == 465 {
		tlsConnection := tls.Client(connection, tlsConfig)
		if err := tlsConnection.HandshakeContext(ctx); err != nil {
			return fmt.Errorf("start SMTP TLS: %w", err)
		}
		connection = tlsConnection
	} else {
		client, err := smtp.NewClient(connection, p.Host)
		if err != nil {
			return fmt.Errorf("initialize SMTP client: %w", err)
		}
		defer client.Close()

		if ok, _ := client.Extension("STARTTLS"); !ok {
			return errors.New("SMTP server does not support STARTTLS")
		}
		if err := client.StartTLS(tlsConfig); err != nil {
			return fmt.Errorf("start SMTP TLS: %w", err)
		}
		return sendSMTPMessage(client, p, from.Address, to.Address, code)
	}

	client, err := smtp.NewClient(connection, p.Host)
	if err != nil {
		return fmt.Errorf("initialize SMTP client: %w", err)
	}
	defer client.Close()

	return sendSMTPMessage(client, p, from.Address, to.Address, code)
}

func sendSMTPMessage(client *smtp.Client, provider SMTPProvider, from, to, code string) error {
	if provider.Username != "" {
		if err := client.Auth(smtp.PlainAuth("", provider.Username, provider.Password, provider.Host)); err != nil {
			return fmt.Errorf("authenticate with SMTP server: %w", err)
		}
	}
	if err := client.Mail(from); err != nil {
		return fmt.Errorf("set SMTP sender: %w", err)
	}
	if err := client.Rcpt(to); err != nil {
		return fmt.Errorf("set SMTP recipient: %w", err)
	}

	writer, err := client.Data()
	if err != nil {
		return fmt.Errorf("start SMTP message: %w", err)
	}
	message := "From: " + from + "\r\n" +
		"To: " + to + "\r\n" +
		"Subject: P3O password reset code\r\n" +
		"MIME-Version: 1.0\r\n" +
		"Content-Type: text/plain; charset=UTF-8\r\n" +
		"\r\n" +
		"Your P3O password reset code is: " + strings.TrimSpace(code) + "\r\n" +
		"This code expires in 2 minutes. If you did not request a password reset, ignore this email.\r\n"
	if _, err := io.WriteString(writer, message); err != nil {
		_ = writer.Close()
		return fmt.Errorf("write SMTP message: %w", err)
	}
	if err := writer.Close(); err != nil {
		return fmt.Errorf("send SMTP message: %w", err)
	}
	return client.Quit()
}
