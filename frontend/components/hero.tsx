"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { LinkIcon, Copy, Check, ExternalLink } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface HeroProps {
  onLinkShorten: (link: string) => Promise<string | null>
  recentLinks: { original: string; shortened: string; date: string }[]
  isLoggedIn: boolean
  isLoading?: boolean
  error?: string | null
}

export function Hero({ onLinkShorten, recentLinks, isLoggedIn, isLoading = false, error }: HeroProps) {
  const [link, setLink] = useState("")
  const [shortenedLink, setShortenedLink] = useState("")
  const [copied, setCopied] = useState(false)
  const [isSticky, setIsSticky] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 200)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!link) return

    try {
      const shortened = await onLinkShorten(link)
      if (shortened) {
        setShortenedLink(shortened)
      }
    } catch (error) {
      console.error("Error shortening link:", error)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(shortenedLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={`transition-all duration-300 ${isSticky ? "pt-4" : "pt-16 md:pt-24"}`}>
      <div className="container mx-auto max-w-6xl px-4">
        <div
          className={`mx-auto max-w-4xl rounded-[28px] border border-[#B1BFE2] bg-white p-4 shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all duration-300 ${
            isSticky ? "fixed left-0 right-0 top-0 z-40 mx-auto w-full max-w-4xl animate-in slide-in-from-top-5 fade-in" : ""
          }`}
        >
          <div className="text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#16336F]/20 bg-[#16336F]/5 px-4 py-1.5 text-sm font-semibold text-[#16336F]">
              <span className="inline-block h-2 w-2 rounded-full bg-[#FE492A]" />
              کوتاه کننده لینک رایگان و سریع
            </div>

            <h1 className="text-3xl font-black leading-[1.2] text-[#1C1C1A] md:text-5xl">
              کوتاه کردن لینک‌ها، ساده‌تر از همیشه
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-[#1C1C1A]/70 md:text-lg">
              P3O به شما کمک می‌کند لینک‌های طولانی را در چند ثانیه به نسخه کوتاه، تمیز و قابل اشتراک‌گذاری تبدیل کنید.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button type="button" className="bg-[#16336F] hover:bg-[#142d5e] px-6 py-3">
                شروع رایگان
              </Button>
              <Button type="button" variant="outline" className="border-[#B1BFE2] text-[#16336F] hover:bg-[#16336F]/5 hover:border-[#16336F] px-6 py-3">
                مشاهده امکانات
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm text-[#1C1C1A]/60">
              <div className="rounded-full border border-[#B1BFE2] bg-[#F0EEDF] px-4 py-2">حذف لینک‌های طولانی</div>
              <div className="rounded-full border border-[#B1BFE2] bg-[#F0EEDF] px-4 py-2">اشتراک‌گذاری سریع</div>
              <div className="rounded-full border border-[#B1BFE2] bg-[#F0EEDF] px-4 py-2">رابط کاربری روان</div>
            </div>
          </div>

          <div className="mt-10">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="relative flex items-center">
                <LinkIcon className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#1C1C1A]/30" />
                <Input
                  type="url"
                  placeholder="لینک طولانی خود را وارد کنید..."
                  value={link}
                  onChange={(e) => setLink(e.target.value)}
                  className="h-16 w-full border-[#B1BFE2] bg-[#F0EEDF] pr-14 text-right text-lg shadow-sm focus-visible:ring-[#16336F] focus-visible:ring-offset-0"
                  required
                  aria-label="لینک طولانی"
                />
              </div>

              <Button
                type="submit"
                className="h-16 w-full bg-[#16336F] text-lg shadow-md hover:bg-[#142d5e] hover:shadow-lg"
                disabled={isLoading}
              >
                {isLoading ? "در حال کوتاه کردن..." : "کوتاه کن"}
              </Button>
            </form>

            {error && (
              <div className="mt-5 rounded-2xl border border-[#FE492A]/20 bg-[#FE492A]/10 px-4 py-3 text-sm text-[#FE492A]">
                {error}
              </div>
            )}

            {shortenedLink && (
              <Card className="mt-6 overflow-hidden border-[#B1BFE2] bg-white shadow-sm">
                <CardContent className="p-5">
                  <p className="mb-2 text-xs font-semibold text-[#1C1C1A]/50">لینک کوتاه‌شده</p>
                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <p className="truncate text-lg font-bold text-[#1C1C1A]">{shortenedLink}</p>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={handleCopy} className="h-10 w-10 px-0" aria-label={copied ? "کپی شد" : "کپی کردن لینک"}>
                        {copied ? <Check className="h-5 w-5 text-[#FE492A]" /> : <Copy className="h-5 w-5 text-[#1C1C1A]/60" />}
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => window.open(`https://${shortenedLink}`, "_blank")} className="h-10 w-10 px-0" aria-label="باز کردن لینک">
                        <ExternalLink className="h-5 w-5 text-[#1C1C1A]/60" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {isLoggedIn && recentLinks.length > 0 && (
          <div className="mx-auto mt-12 max-w-3xl">
            <h3 className="mb-5 text-lg font-bold text-[#1C1C1A]">لینک‌های اخیر شما</h3>
            <div className="space-y-3">
              {recentLinks.map((item, index) => (
                <Card key={index} className="overflow-hidden border-[#B1BFE2] bg-white shadow-sm">
                  <CardContent className="p-5">
                    <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                      <span className="text-xs text-[#1C1C1A]/50">{item.date}</span>
                      <span className="font-bold text-[#1C1C1A]">{item.shortened}</span>
                    </div>
                    <p className="mt-2 truncate text-sm text-[#1C1C1A]/60">{item.original}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
