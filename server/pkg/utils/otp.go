package utils

import (
	"crypto/rand"
	"math/big"
)

func RandomOTP(length int) (string, error) {
	if length <= 0 {
		return "", nil
	}

	otp := make([]byte, 0, length)
	var lastDigit byte = 255
	repeatCount := 0

	for len(otp) < length {
		randomDigit, err := rand.Int(rand.Reader, big.NewInt(10))
		if err != nil {
			return "", err
		}
		digit := byte(randomDigit.Int64())

		if digit == lastDigit {
			repeatCount++
			if repeatCount >= 2 {
				continue
			}
		} else {
			lastDigit = digit
			repeatCount = 0
		}

		otp = append(otp, digit)
	}

	result := make([]byte, len(otp))
	for i, digit := range otp {
		result[i] = digit + '0'
	}
	return string(result), nil
}
