"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Copy, ExternalLink, Calendar, Clock, Eye, Lock, Settings } from "lucide-react"
import Link from "next/link"
import { EnhancedStatistics } from "@/components/dashboard/enhanced-statistics"

export default function StatisticsPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  const [copied, setCopied] = useState(false)

  // Mock data for a single link
  const linkData = {
    id: id,
    original: "https://example.com/very/long/url/that/needs/to/be/shortened/for/better/sharing",
    shortened: "p3o.ir/abc123",
    visits: 1245,
    createdAt: "۱۴۰۲/۰۱/۰۱",
    status: "active",
    expiresAt: "۱۴۰۳/۰۱/۰۱",
    passwordProtected: true,
    maxVisits: 2000,
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(`https://${linkData.shortened}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center">
          <Link href="/dashboard/links">
            <Button variant="ghost" size="icon" className="ml-2">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-2xl font-bold">آمار و جزئیات لینک</h1>
        </div>
        <Link href={`/dashboard/links/${id}/settings`}>
          <Button variant="outline" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            <span>تنظیمات لینک</span>
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>اطلاعات لینک</CardTitle>
          <CardDescription>جزئیات اصلی لینک کوتاه شده</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">لینک کوتاه:</p>
                <div className="flex items-center gap-2">
                  <p className="text-lg font-medium">{linkData.shortened}</p>
                  <Button variant="ghost" size="icon" onClick={handleCopy} title={copied ? "کپی شد" : "کپی لینک"}>
                    <Copy className={`h-4 w-4 ${copied ? "text-green-500" : ""}`} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => window.open(`https://${linkData.shortened}`, "_blank")}
                    title="باز کردن لینک"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">لینک اصلی:</p>
                <p className="text-sm break-all">{linkData.original}</p>
              </div>

              <div className="flex flex-wrap gap-6">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">تاریخ ایجاد:</p>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <p>{linkData.createdAt}</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">تاریخ انقضا:</p>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <p>{linkData.expiresAt || "بدون تاریخ انقضا"}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap gap-6">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">تعداد بازدید:</p>
                  <div className="flex items-center gap-1">
                    <Eye className="h-4 w-4 text-muted-foreground" />
                    <p className="text-lg font-medium">{linkData.visits.toLocaleString("fa-IR")}</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">حداکثر بازدید:</p>
                  <p>{linkData.maxVisits ? linkData.maxVisits.toLocaleString("fa-IR") : "نامحدود"}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-6">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">وضعیت:</p>
                  <Badge variant={linkData.status === "active" ? "success" : "destructive"}>
                    {linkData.status === "active" ? "فعال" : "منقضی شده"}
                  </Badge>
                </div>

                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">محافظت با رمز عبور:</p>
                  <div className="flex items-center gap-1">
                    <Lock className="h-4 w-4 text-muted-foreground" />
                    <p>{linkData.passwordProtected ? "فعال" : "غیرفعال"}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <EnhancedStatistics />
    </div>
  )
}
