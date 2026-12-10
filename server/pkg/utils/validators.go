package utils

import (
	"github.com/h-varmazyar/gopet/phone"
	"net/mail"
)

func IsValidMobile(input string) bool {
	_, err := phone.GetPhoneNumberDetails(input)
	if err != nil {
		return false
	}
	return true
}

func IsValidEmail(input string) bool {
	address, err := mail.ParseAddress(input)
	if err != nil {
		return false
	}
	return address.Address == input
}
