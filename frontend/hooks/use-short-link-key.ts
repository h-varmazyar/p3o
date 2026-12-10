"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { API_BASE_URL } from "@/lib/api-config"

export type ShortLinkKeyStatus =
  | "idle"
  | "checking"
  | "available"
  | "unavailable"
  | "too-short"
  | "invalid"
  | "error"

interface ApiResponse<T> {
  Message: T
  Success: boolean
  Error?: string | { Message?: string } | null
}

interface ReservedKey {
  key: string
}

interface KeyAvailability {
  available: boolean
}

function getErrorMessage(error: ApiResponse<unknown>["Error"]): string {
  return typeof error === "string" ? error : error?.Message || "درخواست بررسی کلید ناموفق بود"
}

export function useShortLinkKey(url: string) {
  const [key, setKeyValue] = useState("")
  const [status, setStatus] = useState<ShortLinkKeyStatus>("idle")
  const hasUserEditedKey = useRef(false)
  const generatedKey = useRef<string | null>(null)

  const setKey = useCallback((value: string) => {
    hasUserEditedKey.current = true
    generatedKey.current = null
    setKeyValue(value)
  }, [])

  const resetKey = useCallback(() => {
    hasUserEditedKey.current = false
    generatedKey.current = null
    setKeyValue("")
    setStatus("idle")
  }, [])

  useEffect(() => {
    if (!url.trim() || key.trim() || hasUserEditedKey.current) {
      return
    }

    const controller = new AbortController()
    setStatus("checking")

    const timeout = window.setTimeout(async () => {
      try {
        const token = localStorage.getItem("token")
        if (!token) {
          throw new Error("لطفا ابتدا وارد حساب کاربری خود شوید")
        }

        const response = await fetch(`${API_BASE_URL}/v1/links/keys/reserve`, {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
          signal: controller.signal,
        })
        const data: ApiResponse<ReservedKey> = await response.json()
        if (!data.Success) {
          throw new Error(getErrorMessage(data.Error))
        }

        if (!controller.signal.aborted && !hasUserEditedKey.current && !key.trim()) {
          generatedKey.current = data.Message.key
          setKeyValue(data.Message.key)
          setStatus("available")
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setStatus("error")
          console.error("Could not reserve a short link key:", error)
        }
      }
    }, 350)

    return () => {
      window.clearTimeout(timeout)
      controller.abort()
    }
  }, [url, key])

  useEffect(() => {
    const trimmedKey = key.trim()
    if (!trimmedKey) {
      if (!url.trim() || hasUserEditedKey.current) {
        setStatus("idle")
      }
      return
    }

    if (generatedKey.current === trimmedKey) {
      setStatus("available")
      return
    }

    if (trimmedKey.length < 3) {
      setStatus("too-short")
      return
    }

    if (!/^[a-zA-Z0-9_-]+$/.test(trimmedKey)) {
      setStatus("invalid")
      return
    }

    const controller = new AbortController()
    setStatus("checking")

    const timeout = window.setTimeout(async () => {
      try {
        const token = localStorage.getItem("token")
        if (!token) {
          throw new Error("لطفا ابتدا وارد حساب کاربری خود شوید")
        }

        const response = await fetch(
          `${API_BASE_URL}/v1/links/keys/availability?key=${encodeURIComponent(trimmedKey)}`,
          {
            headers: { Authorization: `Bearer ${token}` },
            signal: controller.signal,
          },
        )
        const data: ApiResponse<KeyAvailability> = await response.json()
        if (!data.Success) {
          throw new Error(getErrorMessage(data.Error))
        }

        if (!controller.signal.aborted) {
          setStatus(data.Message.available ? "available" : "unavailable")
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setStatus("error")
          console.error("Could not check short link key:", error)
        }
      }
    }, 350)

    return () => {
      window.clearTimeout(timeout)
      controller.abort()
    }
  }, [key, url])

  return { key, setKey, resetKey, status }
}
