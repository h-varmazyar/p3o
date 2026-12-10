"use client"

import type React from "react"

import { useState, useEffect, useCallback, useRef } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { AlertCircle, LinkIcon, Copy, ExternalLink } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useToast } from "@/components/ui/use-toast"
import { API_BASE_URL } from "@/lib/api-config"
import { ShortLinkKeyInput } from "@/components/dashboard/short-link-key-input"
import { useShortLinkKey } from "@/hooks/use-short-link-key"

interface ShortenLinkDialogProps {
  isOpen: boolean
  onClose: () => void
  onSuccess?: (data: any) => void
  initialUrl?: string
}

export function ShortenLinkDialog({ isOpen, onClose, onSuccess, initialUrl = "" }: ShortenLinkDialogProps) {
  const [url, setUrl] = useState(initialUrl)
  const { key: customKey, setKey, resetKey, status: keyStatus } = useShortLinkKey(url)
  const [immediate, setImmediate] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [shortenedLink, setShortenedLink] = useState<string | null>(null)
  const { toast } = useToast()
  const lastAppliedInitialUrl = useRef<string | null>(null)

  const resetForm = useCallback(() => {
    setUrl("")
    resetKey()
    setImmediate(true)
    setShortenedLink(null)
    setError(null)
  }, [resetKey])

  useEffect(() => {
    if (!isOpen) {
      resetForm()
      return
    }

    if (!initialUrl) {
      lastAppliedInitialUrl.current = null
    } else if (initialUrl !== lastAppliedInitialUrl.current) {
      setUrl(initialUrl)
      lastAppliedInitialUrl.current = initialUrl
    }
  }, [isOpen, initialUrl, resetForm])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!url) return

    setIsLoading(true)
    setError(null)
    setShortenedLink(null)

    try {
      const token = localStorage.getItem("token")
      if (!token) {
        throw new Error("لطفا ابتدا وارد حساب کاربری خود شوید")
      }

      // Make sure we're using the correct API endpoint
      const apiUrl = `${API_BASE_URL}/v1/links`
      console.log("Shortening link using API URL:", apiUrl)
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          key: customKey.trim() || undefined,
          real_url: url,
          immediate: immediate,
        }),
      })

      const data = await response.json()

      if (!data.Success) {
        throw new Error(data.Error?.Message || "خطا در کوتاه کردن لینک")
      }

      // Show success toast
      toast({
        title: "لینک با موفقیت کوتاه شد",
        description: `لینک کوتاه شما: p3o.ir/${data.Message.key}`,
      })

      // Set shortened link for display
      setShortenedLink(`p3o.ir/${data.Message.key}`)

      // Call onSuccess callback with the data
      if (onSuccess) {
        // Make sure we're passing the correct data structure
        const successData = {
          key: data.Message.key,
          real_url: url, // Use the URL from our form state to ensure it's defined
          short_link: `p3o.ir/${data.Message.key}`,
          url: url, // Add this for compatibility with existing code
        }
        onSuccess(successData)
      }
    } catch (err: any) {
      setError(err.message || "خطایی در کوتاه کردن لینک رخ داد")
      console.error("Error shortening link:", err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopy = () => {
    if (shortenedLink) {
      navigator.clipboard.writeText(`https://${shortenedLink}`)
      toast({
        title: "کپی شد",
        description: "لینک کوتاه در کلیپ‌بورد کپی شد.",
      })
    }
  }

  const handleClose = () => {
    resetForm()
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="sm:max-w-[500px] bg-white text-right dark:bg-brand-navy-900">
        <DialogHeader>
          <DialogTitle>کوتاه کردن لینک جدید</DialogTitle>
          <DialogDescription>
            لینک خود را وارد کنید تا آن را کوتاه کنیم. می‌توانید یک نام سفارشی نیز انتخاب کنید.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="url">لینک اصلی</Label>
            <div className="relative">
              <LinkIcon className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com"
                className="pr-10 text-left"
                dir="ltr"
                required
              />
            </div>
          </div>

          <ShortLinkKeyInput id="custom-key" value={customKey} onChange={setKey} status={keyStatus} />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="immediate">انتقال مستقیم</Label>
              <p className="text-xs text-muted-foreground">
                {immediate
                  ? "کاربران مستقیماً به لینک اصلی منتقل می‌شوند."
                  : "کاربران ابتدا یک صفحه تبلیغاتی می‌بینند و سپس منتقل می‌شوند. شما از این تبلیغات درآمد کسب می‌کنید."}
              </p>
            </div>
            <Switch id="immediate" checked={immediate} onCheckedChange={setImmediate} />
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {shortenedLink && (
            <div className="p-4 bg-muted/30 rounded-md">
              <p className="font-medium mb-2">لینک کوتاه شده:</p>
              <div className="flex items-center gap-2">
                <Input value={`https://${shortenedLink}`} readOnly dir="ltr" />
                <Button type="button" onClick={handleCopy} variant="outline" size="icon">
                  <Copy className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  onClick={() => window.open(`https://${shortenedLink}`, "_blank")}
                  variant="outline"
                  size="icon"
                >
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          <DialogFooter className="sm:justify-start mt-6">
            {!shortenedLink ? (
              <Button
                type="submit"
                disabled={
                  isLoading ||
                  ["checking", "unavailable", "too-short", "invalid"].includes(keyStatus)
                }
              >
                {isLoading ? "در حال کوتاه کردن..." : "کوتاه کردن لینک"}
              </Button>
            ) : (
              <Button
                type="button"
                onClick={() => {
                  setUrl("")
                  resetKey()
                  setShortenedLink(null)
                }}
              >
                کوتاه کردن لینک دیگر
              </Button>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
