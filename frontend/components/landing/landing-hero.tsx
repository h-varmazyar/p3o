"use client"

import { useState } from "react"
import { ArrowLeft, Link2, Copy, Check, ExternalLink } from "lucide-react"

interface RecentLink {
  original: string
  shortened: string
  date: string
}

interface LandingHeroProps {
  onLinkShorten: (url: string) => void
  recentLinks: RecentLink[]
  isLoggedIn: boolean
  isLoading: boolean
  error: string | null
}

export function LandingHero({ onLinkShorten, recentLinks, isLoggedIn, isLoading, error }: LandingHeroProps) {
  const [url, setUrl] = useState("")
  const [copied, setCopied] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!url.trim()) return
    onLinkShorten(url.trim())
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(text)
      setTimeout(() => setCopied(null), 2000)
    })
  }

  const stats = [
    { value: "۵۰۰K+", label: "لینک کوتاه شده" },
    { value: "۱۲K+", label: "کاربر فعال" },
    { value: "۹۹.۹٪", label: "آپتایم" },
  ]

  return (
    <section className="relative overflow-hidden bg-landing-bg-dark px-4 py-20 sm:py-28">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/4 rounded-full bg-brand-blue-500/8 blur-3xl" />
        <div className="absolute right-0 top-1/2 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-brand-blue-400/6 blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(38,176,176,1) 1px, transparent 1px), linear-gradient(90deg, rgba(38,176,176,1) 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-3xl text-center">
        {/* Eyebrow */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-blue-500/30 bg-brand-blue-500/10 px-4 py-1.5">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-landing-accent" />
          <span className="text-sm font-semibold tracking-wide text-landing-accent">
            سرویس کوتاه‌کننده لینک رایگان
          </span>
        </div>

        {/* Headline */}
        <h1 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          لینک‌های طولانی را در{" "}
          <span className="text-brand-blue-400">یک ثانیه</span>{" "}
          کوتاه کنید
        </h1>

        <p className="mx-auto mb-10 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
          با P3O لینک‌های طولانی خود را به آدرس‌های کوتاه، امن و قابل ردیابی تبدیل کنید.
          رایگان، سریع و حرفه‌ای.
        </p>

        {/* URL input */}
        <form onSubmit={handleSubmit} className="mx-auto mb-4 max-w-2xl">
          <div className="flex gap-2 rounded-2xl border border-white/10 bg-white/5 p-2 backdrop-blur-sm">
            <div className="flex flex-1 items-center gap-3 rounded-xl bg-white/8 px-4">
              <Link2 className="h-4 w-4 shrink-0 text-white/40" />
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="لینک خود را اینجا بچسبانید..."
                dir="ltr"
                className="w-full bg-transparent py-3 text-sm text-white placeholder:text-white/30 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading || !url.trim()}
              className="flex shrink-0 items-center gap-2 rounded-xl bg-brand-blue-600 px-5 py-3 text-sm font-medium text-white transition-all hover:bg-brand-blue-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-brand-blue-500 dark:shadow-glow dark:hover:bg-brand-blue-400"
            >
              {isLoading ? (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              ) : (
                <ArrowLeft className="h-4 w-4" />
              )}
              <span className="hidden sm:inline">کوتاه کن</span>
            </button>
          </div>
        </form>

        {/* Error */}
        {error && (
          <p className="mb-4 text-sm text-red-400">{error}</p>
        )}

        {/* Social proof hint */}
        <p className="mb-12 text-xs text-white/35">
          بدون نیاز به کارت بانکی — همین الان شروع کنید
        </p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 border-t border-white/8 pt-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold tabular-nums text-white sm:text-3xl">{stat.value}</div>
              <div className="mt-1 text-xs text-white/45">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Recent links */}
        {recentLinks.length > 0 && (
          <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-4 text-right backdrop-blur-sm">
            <p className="mb-3 text-xs font-medium text-white/50">آخرین لینک‌های کوتاه شده</p>
            <div className="space-y-2">
              {recentLinks.map((link, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-white/5 px-3 py-2.5"
                >
                  <button
                    onClick={() => handleCopy(link.shortened)}
                    className="flex items-center gap-1.5 text-xs text-brand-blue-400 transition-colors hover:text-brand-blue-300"
                  >
                    {copied === link.shortened ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span dir="ltr" className="font-medium">{link.shortened}</span>
                  </button>
                  <div className="flex min-w-0 flex-1 items-center gap-2">
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-white/25" />
                    <span dir="ltr" className="truncate text-xs text-white/35">{link.original}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
