"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Copy, Check, ExternalLink, ArrowLeft } from "lucide-react"
import { dashboardApi, type RecentLinksData } from "@/lib/api-services"
import { formatPersianRelativeTime } from "@/lib/date-utils"

export function OverviewRecentLinks() {
  const router = useRouter()
  const [data, setData] = useState<RecentLinksData | null>(null)
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState<string | null>(null)

  useEffect(() => {
    dashboardApi.getRecentLinks()
      .then(setData)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const handleCopy = (text: string, e: React.MouseEvent) => {
    e.stopPropagation()
    navigator.clipboard.writeText(`https://${text.replace(/^https?:\/\//, "")}`)
    setCopied(text)
    setTimeout(() => setCopied(null), 2000)
  }

  const extractId = (shortLink: string) => {
    const parts = shortLink.split("/")
    return parts[parts.length - 1]
  }

  const formatDate = (d: string) => {
    try { return formatPersianRelativeTime(new Date(d)) } catch { return d }
  }

  const getStatusBadge = (status: string | undefined) => {
    if (!status || status === "فعال" || status === "active") {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          فعال
        </span>
      )
    }
    if (status === "غیرفعال" || status === "deactivated") {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-navy-400">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-navy-300" />
          غیرفعال
        </span>
      )
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-600 dark:text-amber-400">
        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
        محدود
      </span>
    )
  }

  return (
    <div className="rounded-xl border border-brand-navy-100 bg-white shadow-card dark:border-brand-navy-800 dark:bg-brand-navy-900 dark:shadow-card-dark">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-brand-navy-100 px-4 py-3 dark:border-brand-navy-800">
        <div>
          <h3 className="text-sm font-semibold text-brand-navy-800 dark:text-white">لینک‌های اخیر</h3>
          <p className="text-xs text-brand-navy-400">آخرین لینک‌های کوتاه شده</p>
        </div>
        <Link
          href="/dashboard/links"
          className="flex items-center gap-1 text-xs font-medium text-brand-blue-600 transition-colors hover:text-brand-blue-700 dark:text-brand-blue-400 dark:hover:text-brand-blue-300"
        >
          همه لینک‌ها
          <ArrowLeft className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        {loading ? (
          <div className="space-y-0">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center gap-4 border-b border-brand-navy-50 px-4 py-3 last:border-0 dark:border-brand-navy-800">
                <div className="h-4 flex-1 animate-pulse rounded bg-brand-navy-100 dark:bg-brand-navy-800" />
                <div className="h-4 w-24 animate-pulse rounded bg-brand-navy-100 dark:bg-brand-navy-800" />
                <div className="h-4 w-16 animate-pulse rounded bg-brand-navy-100 dark:bg-brand-navy-800" />
              </div>
            ))}
          </div>
        ) : !data?.links?.length ? (
          <div className="flex flex-col items-center justify-center gap-2 py-12">
            <p className="text-sm text-brand-navy-400">هیچ لینکی وجود ندارد</p>
            <p className="text-xs text-brand-navy-300">اولین لینک خود را کوتاه کنید</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-brand-navy-100 bg-brand-navy-50/50 dark:border-brand-navy-800 dark:bg-brand-navy-800/30">
                <th className="px-4 py-3 text-start text-xs font-semibold text-brand-navy-600 dark:text-brand-navy-300">لینک کوتاه</th>
                <th className="px-4 py-3 text-start text-xs font-semibold text-brand-navy-600 dark:text-brand-navy-300">لینک اصلی</th>
                <th className="px-4 py-3 text-start text-xs font-semibold text-brand-navy-600 dark:text-brand-navy-300">وضعیت</th>
                <th className="px-4 py-3 text-start text-xs font-semibold text-brand-navy-600 dark:text-brand-navy-300">بازدید</th>
                <th className="px-4 py-3 text-start text-xs font-semibold text-brand-navy-600 dark:text-brand-navy-300">تاریخ</th>
                <th className="px-4 py-3 text-start text-xs font-semibold text-brand-navy-600 dark:text-brand-navy-300"></th>
              </tr>
            </thead>
            <tbody>
              {data.links.slice(0, 5).map((link, i) => {
                const id = link.id || extractId(link.short_link)
                return (
                  <tr
                    key={id || i}
                    onClick={() => router.push(`/dashboard/links/${id}`)}
                    className="cursor-pointer border-b border-brand-navy-50 transition-colors last:border-0 hover:bg-brand-navy-50/50 dark:border-brand-navy-800 dark:hover:bg-brand-navy-800/30"
                  >
                    <td className="px-4 py-3">
                      <span dir="ltr" className="font-medium text-brand-blue-600 dark:text-brand-blue-400">
                        {link.short_link}
                      </span>
                    </td>
                    <td className="max-w-[200px] px-4 py-3">
                      <span dir="ltr" className="block truncate text-xs text-brand-navy-500 dark:text-brand-navy-400">
                        {link.url}
                      </span>
                    </td>
                    <td className="px-4 py-3">{getStatusBadge(link.status)}</td>
                    <td className="px-4 py-3 tabular-nums text-brand-navy-700 dark:text-brand-navy-300">
                      {link.visits.toLocaleString("fa-IR")}
                    </td>
                    <td className="px-4 py-3 text-xs text-brand-navy-400">
                      {formatDate(link.created_at)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={(e) => handleCopy(link.short_link, e)}
                          className="rounded-md p-1.5 text-brand-navy-400 transition-colors hover:bg-brand-navy-100 hover:text-brand-navy-700 dark:hover:bg-brand-navy-800 dark:hover:text-brand-navy-200"
                        >
                          {copied === link.short_link ? (
                            <Check className="h-3.5 w-3.5 text-emerald-500" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <a
                          href={`https://${link.short_link.replace(/^https?:\/\//, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="rounded-md p-1.5 text-brand-navy-400 transition-colors hover:bg-brand-navy-100 hover:text-brand-navy-700 dark:hover:bg-brand-navy-800 dark:hover:text-brand-navy-200"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
