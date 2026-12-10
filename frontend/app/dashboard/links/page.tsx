"use client"

import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import {
  Copy, Check, ExternalLink, Search, Plus, ChevronRight, ChevronLeft,
  Link2
} from "lucide-react"
import { ShortenLinkDialog } from "@/components/dashboard/shorten-link-dialog"
import { formatPersianRelativeTime } from "@/lib/date-utils"
import { API_BASE_URL } from "@/lib/api-config"

interface Link {
  short_link: string
  url: string
  visits: number
  created_at: string
  id?: string
  status?: string
  is_immediate?: boolean
}

interface LinksResponse {
  links: Link[]
  pagination: {
    current_page: number
    page_size: number
    total_pages: number
    total: number
  }
}

function StatusBadge({ status }: { status?: string }) {
  if (!status || status === "فعال" || status === "active") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-300 dark:ring-emerald-500/30">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        فعال
      </span>
    )
  }
  if (status === "غیرفعال" || status === "deactivated") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-navy-50 px-2.5 py-0.5 text-xs font-medium text-brand-navy-500 ring-1 ring-inset ring-brand-navy-200 dark:bg-brand-navy-800 dark:text-brand-navy-400 dark:ring-brand-navy-700">
        <span className="h-1.5 w-1.5 rounded-full bg-brand-navy-300" />
        غیرفعال
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-600/20 dark:bg-amber-950/40 dark:text-amber-300 dark:ring-amber-500/30">
      <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
      محدود
    </span>
  )
}

function TransferBadge({ isImmediate }: { isImmediate?: boolean }) {
  return isImmediate ? (
    <span className="inline-flex rounded-md bg-brand-blue-50 px-2 py-0.5 text-[10px] font-medium text-brand-blue-700 dark:bg-brand-blue-950/40 dark:text-brand-blue-300">
      مستقیم
    </span>
  ) : (
    <span className="inline-flex rounded-md bg-violet-50 px-2 py-0.5 text-[10px] font-medium text-violet-700 dark:bg-violet-950/40 dark:text-violet-300">
      غیرمستقیم
    </span>
  )
}

export default function LinksPage() {
  const router = useRouter()
  const [search, setSearch] = useState("")
  const [copied, setCopied] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [pageSize] = useState(10)
  const [totalPages, setTotalPages] = useState(1)
  const [links, setLinks] = useState<Link[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const fetchLinks = useCallback(async (p = 1) => {
    setLoading(true)
    setError(null)
    try {
      const token = localStorage.getItem("token")
      if (!token) throw new Error("لطفا ابتدا وارد حساب کاربری خود شوید")

      const res = await fetch(`${API_BASE_URL}/v1/links?page=${p}&page-size=${pageSize}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json()
      if (!data.Success) throw new Error(data.Error?.Message || "خطا در دریافت لینک‌ها")

      const r = data.Message as LinksResponse
      setLinks(r.links.map((l) => ({ ...l, id: l.short_link.split("/").pop() || "" })))
      setPage(r.pagination.current_page)
      setTotalPages(Math.max(1, Math.ceil(r.pagination.total / r.pagination.page_size)))
    } catch (e: any) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [pageSize])

  useEffect(() => { fetchLinks(page) }, [page])

  const handleCopy = (text: string, e: React.MouseEvent) => {
    e.stopPropagation()
    navigator.clipboard.writeText(`https://${text.replace(/^https?:\/\//, "")}`)
    setCopied(text)
    setTimeout(() => setCopied(null), 2000)
  }

  const handleNewLink = (data: any) => {
    const newLink: Link = {
      short_link: `p3o.ir/${data.key}`,
      url: data.real_url,
      visits: 0,
      created_at: new Date().toISOString(),
      id: data.key,
      status: "active",
      is_immediate: data.immediate !== false,
    }
    setLinks((prev) => [newLink, ...prev])
  }

  const formatDate = (d: string) => {
    try { return formatPersianRelativeTime(new Date(d)) } catch { return d }
  }

  const filtered = links.filter(
    (l) => l.url.includes(search) || l.short_link.includes(search)
  )

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-brand-navy-800 dark:text-white">لینک‌های من</h1>
          <p className="mt-0.5 text-sm text-brand-navy-500 dark:text-brand-navy-400">
            مدیریت و پیگیری تمام لینک‌های کوتاه شده
          </p>
        </div>
        <button
          onClick={() => setIsDialogOpen(true)}
          className="btn-action-primary self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          لینک جدید
        </button>
      </div>

      {/* Table card */}
      <div className="overflow-hidden rounded-xl border border-brand-navy-100 bg-white shadow-card dark:border-brand-navy-800 dark:bg-brand-navy-900 dark:shadow-card-dark">
        {/* Toolbar */}
        <div className="flex items-center gap-3 border-b border-brand-navy-100 px-4 py-3 dark:border-brand-navy-800">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-navy-300" strokeWidth={2} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="جستجو در لینک‌ها..."
              className="w-full rounded-xl border border-brand-navy-200 bg-brand-navy-50 py-2 pr-9 pl-4 text-xs text-brand-navy-800 outline-none transition-all placeholder:text-brand-navy-300 focus:border-brand-blue-500 focus:bg-white focus:ring-2 focus:ring-brand-blue-500/20 dark:border-brand-navy-700 dark:bg-brand-navy-900 dark:text-brand-navy-50"
            />
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex h-48 items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-navy-200 border-t-brand-blue-500" />
          </div>
        ) : error ? (
          <div className="flex flex-col items-center gap-2 py-12">
            <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            <button
              onClick={() => fetchLinks(page)}
              className="text-xs text-brand-blue-600 hover:underline dark:text-brand-blue-400"
            >
              تلاش مجدد
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-brand-navy-200 bg-white py-16 dark:border-brand-navy-700 dark:bg-brand-navy-900">
            <div className="rounded-lg bg-brand-blue-50 p-3 dark:bg-brand-blue-950/40">
              <Link2 className="h-6 w-6 text-brand-blue-600 dark:text-brand-blue-400" />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-brand-navy-700 dark:text-brand-navy-200">
                {search ? "لینکی یافت نشد" : "هنوز لینکی ندارید"}
              </p>
              <p className="mt-0.5 text-xs text-brand-navy-400">
                {search ? "عبارت جستجو را تغییر دهید" : "اولین لینک خود را کوتاه کنید"}
              </p>
            </div>
            {!search && (
              <button onClick={() => setIsDialogOpen(true)} className="btn-action-primary mt-2">
                <Plus className="h-4 w-4" />
                لینک جدید
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-brand-navy-100 bg-brand-navy-50/50 dark:border-brand-navy-800 dark:bg-brand-navy-800/30">
                  <th className="px-4 py-3 text-start text-xs font-semibold text-brand-navy-600 dark:text-brand-navy-300 w-10">#</th>
                  <th className="px-4 py-3 text-start text-xs font-semibold text-brand-navy-600 dark:text-brand-navy-300">لینک کوتاه</th>
                  <th className="px-4 py-3 text-start text-xs font-semibold text-brand-navy-600 dark:text-brand-navy-300">لینک اصلی</th>
                  <th className="px-4 py-3 text-start text-xs font-semibold text-brand-navy-600 dark:text-brand-navy-300">وضعیت</th>
                  <th className="px-4 py-3 text-start text-xs font-semibold text-brand-navy-600 dark:text-brand-navy-300">نوع</th>
                  <th className="px-4 py-3 text-start text-xs font-semibold text-brand-navy-600 dark:text-brand-navy-300 tabular-nums">بازدید</th>
                  <th className="px-4 py-3 text-start text-xs font-semibold text-brand-navy-600 dark:text-brand-navy-300">تاریخ</th>
                  <th className="px-4 py-3 text-start text-xs font-semibold text-brand-navy-600 dark:text-brand-navy-300"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((link, i) => (
                  <tr
                    key={link.id || i}
                    onClick={() => router.push(`/dashboard/links/${link.id}`)}
                    className="cursor-pointer border-b border-brand-navy-50 transition-colors last:border-0 hover:bg-brand-navy-50/50 dark:border-brand-navy-800 dark:hover:bg-brand-navy-800/30"
                  >
                    <td className="px-4 py-3 text-xs text-brand-navy-400">
                      {((page - 1) * pageSize + i + 1).toLocaleString("fa-IR")}
                    </td>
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
                    <td className="px-4 py-3">
                      <StatusBadge status={link.status} />
                    </td>
                    <td className="px-4 py-3">
                      <TransferBadge isImmediate={link.is_immediate} />
                    </td>
                    <td className="px-4 py-3 tabular-nums text-xs text-brand-navy-700 dark:text-brand-navy-300">
                      {link.visits.toLocaleString("fa-IR")}
                    </td>
                    <td className="px-4 py-3 text-xs text-brand-navy-400">
                      {formatDate(link.created_at)}
                    </td>
                    <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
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
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-md p-1.5 text-brand-navy-400 transition-colors hover:bg-brand-navy-100 hover:text-brand-navy-700 dark:hover:bg-brand-navy-800 dark:hover:text-brand-navy-200"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && !loading && !error && (
          <div className="flex items-center justify-between border-t border-brand-navy-100 px-4 py-3 dark:border-brand-navy-800">
            <p className="text-xs text-brand-navy-400">
              صفحه {page.toLocaleString("fa-IR")} از {totalPages.toLocaleString("fa-IR")}
            </p>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="rounded-lg border border-brand-navy-200 p-1.5 text-brand-navy-600 transition-colors hover:bg-brand-navy-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-brand-navy-700 dark:text-brand-navy-300 dark:hover:bg-brand-navy-800"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="rounded-lg border border-brand-navy-200 p-1.5 text-brand-navy-600 transition-colors hover:bg-brand-navy-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-brand-navy-700 dark:text-brand-navy-300 dark:hover:bg-brand-navy-800"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      <ShortenLinkDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onSuccess={handleNewLink}
      />
    </div>
  )
}
