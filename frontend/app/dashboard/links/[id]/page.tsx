"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Copy, ExternalLink, Calendar, Clock, Eye, Lock } from "lucide-react"
import Link from "next/link"
import { GeoMap } from "@/components/dashboard/geo-map"
import { DeviceStats } from "@/components/dashboard/device-stats"
import { ReferrerStats } from "@/components/dashboard/referrer-stats"
import { dashboardApi, type LinkDetails } from "@/lib/api-services"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { ErrorMessage } from "@/components/ui/error-message"
import { formatPersianDate, formatPersianRelativeTime } from "@/lib/date-utils"
import { useToast } from "@/components/ui/use-toast"
import { CustomQRCode } from "@/components/ui/custom-qr-code"
import { LinkVisitChart } from "@/components/dashboard/link-visit-chart"

export default function LinkDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  const [copied, setCopied] = useState(false)
  const [linkData, setLinkData] = useState<LinkDetails | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { toast } = useToast()

  useEffect(() => {
    const fetchLinkDetails = async () => {
      if (!id) return

      console.log("Fetching details for link ID:", id)
      setIsLoading(true)
      setError(null)

      try {
        const data = await dashboardApi.getLinkDetails(id)
        console.log("Link details received:", data)
        setLinkData(data)
      } catch (err: any) {
        console.error("Error fetching link details:", err)
        setError(err.message || "خطا در دریافت اطلاعات لینک")
      } finally {
        setIsLoading(false)
      }
    }

    fetchLinkDetails()
  }, [id])

  const handleCopy = () => {
    if (!linkData) return

    navigator.clipboard.writeText(linkData.short_link)
    setCopied(true)

    toast({
      title: "کپی شد",
      description: "لینک در کلیپ‌بورد کپی شد.",
    })

    setTimeout(() => setCopied(false), 2000)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[400px]">
        <LoadingSpinner />
      </div>
    )
  }

  if (error) {
    return <ErrorMessage message={error} />
  }

  if (!linkData) {
    return (
      <div className="flex items-center justify-center h-[400px]">
        <p className="text-muted-foreground">اطلاعات لینک یافت نشد.</p>
      </div>
    )
  }

  // Check if the link has an expiration date
  const hasExpiration = linkData.expired_at && linkData.expired_at !== "0001-01-01T00:00:00Z"

  // Check if the link has a visit limit
  const hasVisitLimit = linkData.max_visit > 0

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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left column - Link details */}
            <div className="space-y-4 md:col-span-2">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">لینک کوتاه:</p>
                <div className="flex items-center gap-2">
                  <p className="text-lg font-medium">{linkData.short_link}</p>
                  <Button variant="ghost" size="icon" onClick={handleCopy} title={copied ? "کپی شد" : "کپی لینک"}>
                    <Copy className={`h-4 w-4 ${copied ? "text-green-500" : ""}`} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => window.open(linkData.short_link, "_blank")}
                    title="باز کردن لینک"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">لینک اصلی:</p>
                <p className="text-sm break-all">{linkData.url}</p>
              </div>

              <div className="flex flex-wrap gap-6">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">تاریخ ایجاد:</p>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <p>{formatPersianDate(linkData.created_at)}</p>
                    <p className="text-xs text-muted-foreground">
                      ({formatPersianRelativeTime(new Date(linkData.created_at))})
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">تاریخ انقضا:</p>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <p>{hasExpiration ? formatPersianDate(linkData.expired_at) : "بدون تاریخ انقضا"}</p>
                  </div>
                </div>
              </div>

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
                  <p>{hasVisitLimit ? linkData.max_visit.toLocaleString("fa-IR") : "نامحدود"}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-6">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">وضعیت:</p>
                  <Badge variant={linkData.status === "فعال" ? "success" : "destructive"}>{linkData.status}</Badge>
                </div>

                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">نوع انتقال:</p>
                  <Badge variant={linkData.is_immediate ? "default" : "outline"}>
                    {linkData.is_immediate ? "مستقیم" : "غیرمستقیم"}
                  </Badge>
                </div>

                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">محافظت با رمز عبور:</p>
                  <div className="flex items-center gap-1">
                    <Lock className="h-4 w-4 text-muted-foreground" />
                    <p>{linkData.protected_by_password ? "فعال" : "غیرفعال"}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right column - QR Code */}
            <div className="flex flex-col items-center justify-start">
              <p className="text-sm font-medium text-muted-foreground mb-3">کد QR لینک</p>
              <CustomQRCode url={linkData.short_link} size={150} siteUrl="p3o.ir" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="visits" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-4">
          <TabsTrigger value="visits">آمار بازدید</TabsTrigger>
          <TabsTrigger value="geography">جغرافیا</TabsTrigger>
          <TabsTrigger value="devices">دستگاه‌ها</TabsTrigger>
          <TabsTrigger value="referrers">منابع ارجاع</TabsTrigger>
        </TabsList>

        <TabsContent value="visits" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>روند بازدید</CardTitle>
              <CardDescription>تعداد بازدید روزانه در طول زمان</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <LinkVisitChart linkKey={id} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="geography" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>توزیع جغرافیایی</CardTitle>
              <CardDescription>بازدیدکنندگان از کشورهای مختلف</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[500px]">
                <GeoMap data={[]} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="devices" className="mt-6">
          <DeviceStats devices={[]} browsers={[]} />
        </TabsContent>

        <TabsContent value="referrers" className="mt-6">
          <ReferrerStats data={[]} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
