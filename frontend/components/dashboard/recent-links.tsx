"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Copy, ExternalLink } from "lucide-react"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { ErrorMessage } from "@/components/ui/error-message"
import { dashboardApi, type RecentLinksData } from "@/lib/api-services"
import Link from "next/link"
import { useToast } from "@/components/ui/use-toast"
import { formatPersianRelativeTime } from "@/lib/date-utils"

interface RecentLink {
  short_link: string
  url: string
  visits: number
  created_at: string
  id?: string // We'll extract this from short_link
  status?: "active" | "deactivated" | "limited"
  is_immediate?: boolean
}

export function RecentLinks() {
  const router = useRouter()
  const [data, setData] = useState<RecentLinksData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState<string | null>(null)
  const { toast } = useToast()

  const fetchData = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const recentData = await dashboardApi.getRecentLinks()

      // Process links to extract ID from short_link if not already present
      if (recentData && recentData.links) {
        recentData.links = recentData.links.map((link) => {
          if (!link.id) {
            // Extract ID from short_link (assuming format like p3o.ir/abc123)
            const parts = link.short_link.split("/")
            link.id = parts[parts.length - 1]
          }
          return link
        })
      }

      setData(recentData)
    } catch (err: any) {
      setError(err.message || "خطا در دریافت لینک‌های اخیر")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  // Update the handleCopy function to use the shortened URL as the unique identifier
  const handleCopy = (text: string, e: React.MouseEvent) => {
    e.stopPropagation() // Prevent row click

    // Remove any existing https:// prefix to avoid duplication
    let formattedText = text
    if (formattedText.startsWith("https://")) {
      formattedText = formattedText.substring(8)
    }

    navigator.clipboard.writeText(`https://${formattedText}`)
    setCopied(text) // Use the shortened URL as the unique identifier

    toast({
      title: "کپی شد",
      description: "لینک در کلیپ‌بورد کپی شد.",
    })

    setTimeout(() => setCopied(null), 2000)
  }

  const handleRowClick = (id: string) => {
    console.log("Navigating to link details:", id)
    router.push(`/dashboard/links/${id}`)
  }

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>لینک‌های اخیر</CardTitle>
          <CardDescription>آخرین لینک‌های کوتاه شده شما</CardDescription>
        </CardHeader>
        <CardContent className="h-[300px] flex items-center justify-center">
          <LoadingSpinner />
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>لینک‌های اخیر</CardTitle>
          <CardDescription>آخرین لینک‌های کوتاه شده شما</CardDescription>
        </CardHeader>
        <CardContent>
          <ErrorMessage message={error} onRetry={fetchData} />
        </CardContent>
      </Card>
    )
  }

  if (!data || !data.links || data.links.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>لینک‌های اخیر</CardTitle>
          <CardDescription>آخرین لینک‌های کوتاه شده شما</CardDescription>
        </CardHeader>
        <CardContent className="h-[200px] flex items-center justify-center">
          <p className="text-muted-foreground">هیچ لینکی وجود ندارد.</p>
        </CardContent>
      </Card>
    )
  }

  // Format the date to a human-readable Persian relative format
  const formatDate = (dateString: string) => {
    try {
      // Use formatPersianRelativeTime to show relative time in Persian
      return formatPersianRelativeTime(new Date(dateString))
    } catch (e) {
      console.error("Error formatting date:", e)
      return dateString
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>لینک‌های اخیر</CardTitle>
        <CardDescription>آخرین لینک‌های کوتاه شده شما</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-center w-10">#</TableHead>
                <TableHead className="text-center">لینک کوتاه</TableHead>
                <TableHead className="text-center">لینک اصلی</TableHead>
                <TableHead className="text-right">بازدید</TableHead>
                <TableHead className="text-right">وضعیت</TableHead>
                <TableHead className="text-right">نوع انتقال</TableHead>
                <TableHead className="text-right">تاریخ ایجاد</TableHead>
                <TableHead className="text-center">عملیات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.links.map((link, index) => (
                <TableRow
                  key={link.id || index}
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => handleRowClick(link.id || "")}
                >
                  <TableCell className="text-center font-medium">{index + 1}</TableCell>
                  <TableCell className="text-center font-medium">{link.short_link}</TableCell>
                  <TableCell className="text-center max-w-[200px] truncate">{link.url}</TableCell>
                  <TableCell>{link.visits.toLocaleString("fa-IR")}</TableCell>
                  <TableCell>
                    {link.status === "فعال" ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {link.status}
                      </span>
                    ) : link.status === "غیرفعال" ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        {link.status}
                      </span>
                    ) : link.status === "محدود شده" ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        {link.status}
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        فعال
                      </span>
                    )}
                  </TableCell>
                  <TableCell>
                    {link.is_immediate ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        مستقیم
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                        غیرمستقیم
                      </span>
                    )}
                  </TableCell>
                  <TableCell>{formatDate(link.created_at)}</TableCell>
                  <TableCell>
                    <div className="flex justify-center gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => handleCopy(link.short_link, e)}
                        title={copied === link.short_link ? "کپی شد" : "کپی لینک"}
                      >
                        <Copy className={`h-4 w-4 ${copied === link.short_link ? "text-green-500" : ""}`} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                          e.stopPropagation() // Prevent row click
                          window.open(link.url, "_blank")
                        }}
                        title="باز کردن لینک"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="mt-4 flex justify-end">
          <Link href="/dashboard/links">
            <Button variant="outline" size="sm">
              مشاهده همه لینک‌ها
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
