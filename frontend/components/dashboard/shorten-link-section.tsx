"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { AlertCircle, LinkIcon, Copy, ExternalLink } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useToast } from "@/components/ui/use-toast"
import { API_BASE_URL } from "@/lib/api-config"
import { ShortLinkKeyInput } from "@/components/dashboard/short-link-key-input"
import { useShortLinkKey } from "@/hooks/use-short-link-key"

export function ShortenLinkSection() {
  const [url, setUrl] = useState("")
  const { key: customKey, setKey, resetKey, status: keyStatus } = useShortLinkKey(url)
  const [immediate, setImmediate] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [shortenedLink, setShortenedLink] = useState<string | null>(null)
  const { toast } = useToast()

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

      const response = await fetch(`${API_BASE_URL}/v1/links`, {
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

      toast({
        title: "لینک با موفقیت کوتاه شد",
        description: `لینک کوتاه شما: p3o.ir/${data.Message.key}`,
      })

      setShortenedLink(`p3o.ir/${data.Message.key}`)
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

  const handleReset = () => {
    setUrl("")
    resetKey()
    setShortenedLink(null)
    setError(null)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>کوتاه کردن لینک</CardTitle>
        <CardDescription>لینک خود را وارد کنید تا آن را کوتاه کنیم</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <Label htmlFor="url">لینک اصلی</Label>
              <div className="relative mt-1">
                <LinkIcon className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://example.com"
                  className="pr-10 text-right"
                  dir="ltr"
                  required
                />
              </div>
            </div>

            <ShortLinkKeyInput id="custom-key" value={customKey} onChange={setKey} status={keyStatus} />
          </div>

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
                <Button type="button" onClick={handleCopy} variant="outline" size="icon" title="کپی لینک">
                  <Copy className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  onClick={() => window.open(`https://${shortenedLink}`, "_blank")}
                  variant="outline"
                  size="icon"
                  title="باز کردن لینک"
                >
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          <div className="flex justify-end gap-2">
            {shortenedLink && (
              <Button type="button" variant="outline" onClick={handleReset}>
                کوتاه کردن لینک دیگر
              </Button>
            )}

            {!shortenedLink && (
              <Button
                type="submit"
                disabled={
                  isLoading ||
                  ["checking", "unavailable", "too-short", "invalid"].includes(keyStatus)
                }
              >
                {isLoading ? "در حال کوتاه کردن..." : "کوتاه کردن لینک"}
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
