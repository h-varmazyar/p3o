"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, AlertTriangle, Globe, Smartphone, ExternalLink } from "lucide-react"
import Link from "next/link"
import { PersianDatePicker, type DayValue } from "@/components/ui/persian-date-picker"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { dashboardApi, type LinkDetails } from "@/lib/api-services"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { ErrorMessage } from "@/components/ui/error-message"
import { useToast } from "@/components/ui/use-toast"
import { jalaliToGregorian, gregorianToJalali, formatDateForApi } from "@/lib/date-utils"
import { API_BASE_URL } from "@/lib/api-config"

// Interface for the edit link request

interface EditLinkRequest {
  expire_at?: string | null
  password?: string | null
  max_visit?: number | null
  status?: string
  immediate?: boolean | null
}

export default function LinkSettingsPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  const { toast } = useToast()

  // State for loading and error handling
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showSuccess, setShowSuccess] = useState(false)
  const [linkData, setLinkData] = useState<LinkDetails | null>(null)
  const [linkKey, setLinkKey] = useState<string>("")

  // Original values from API
  const [originalValues, setOriginalValues] = useState<{
    expired_at: string | null
    password: string | null
    max_visit: number | null
    status: string
    is_immediate: boolean
  }>({
    expired_at: null,
    password: null,
    max_visit: null,
    status: "active",
    is_immediate: false,
  })

  // Form state
  const [expirationEnabled, setExpirationEnabled] = useState(false)
  const [expirationDate, setExpirationDate] = useState<DayValue>(null)
  const [passwordProtected, setPasswordProtected] = useState(false)
  const [password, setPassword] = useState("")
  const [maxVisitsEnabled, setMaxVisitsEnabled] = useState(false)
  const [maxVisits, setMaxVisits] = useState<number | undefined>(undefined)
  const [deviceTargeting, setDeviceTargeting] = useState(false)
  const [mobileRedirect, setMobileRedirect] = useState("")
  const [desktopRedirect, setDesktopRedirect] = useState("")
  const [geoTargeting, setGeoTargeting] = useState(false)
  const [defaultCountry, setDefaultCountry] = useState("ir")
  const [utmTracking, setUtmTracking] = useState(false)
  const [utmSource, setUtmSource] = useState("")
  const [utmMedium, setUtmMedium] = useState("")
  const [utmCampaign, setUtmCampaign] = useState("")
  const [linkStatus, setLinkStatus] = useState("فعال")
  const [isDirectLink, setIsDirectLink] = useState(false) // State for direct/indirect link type

  // Map UI status to API status
  const statusMap = {
    فعال: "active",
    غیرفعال: "deactivate",
  }

  // Map API status to UI status
  const reverseStatusMap = {
    active: "فعال",
    deactivate: "غیرفعال",
  }

  // Fetch link details on component mount
  useEffect(() => {
    const fetchLinkDetails = async () => {
      if (!id) return

      setIsLoading(true)
      setError(null)

      try {
        const data = await dashboardApi.getLinkDetails(id)
        setLinkData(data)

        // Extract the link key from the short_link
        const key = data.short_link.split("/").pop() || ""
        setLinkKey(key)

        // Store original values for comparison
        setOriginalValues({
          expired_at: data.expired_at,
          password: data.password || null,
          max_visit: data.max_visit > 0 ? data.max_visit : null,
          status: data.status,
          is_immediate: data.is_immediate,
        })

        // Initialize form state with link data
        setExpirationEnabled(!!data.expired_at && data.expired_at !== "0001-01-01T00:00:00Z")
        setPasswordProtected(data.protected_by_password)
        setPassword(data.password || "")
        setMaxVisitsEnabled(data.max_visit > 0)
        setMaxVisits(data.max_visit > 0 ? data.max_visit : undefined)

        // Map API status to UI status
        setLinkStatus(reverseStatusMap[data.status as keyof typeof reverseStatusMap] || "فعال")

        setIsDirectLink(data.is_immediate) // Initialize direct/indirect link type

        // Convert expiration date to Persian DayValue
        if (data.expired_at && data.expired_at !== "0001-01-01T00:00:00Z") {
          const expDate = new Date(data.expired_at)
          const persianDate = gregorianToJalali(expDate)

          setExpirationDate({
            year: persianDate.year,
            month: persianDate.month,
            day: persianDate.day,
          })
        }
      } catch (err: any) {
        console.error("Error fetching link details:", err)
        setError(err.message || "خطا در دریافت اطلاعات لینک")
      } finally {
        setIsLoading(false)
      }
    }

    fetchLinkDetails()
  }, [id])

  const handleSaveSettings = async () => {
    if (!linkKey) {
      toast({
        title: "خطا",
        description: "کلید لینک یافت نشد.",
        variant: "destructive",
      })
      return
    }

    setIsSaving(true)
    setError(null)

    try {
      // Get current values
      // Convert Persian date to Gregorian for API
      let currentExpireAt: string | null = null

      if (expirationEnabled && expirationDate) {
        // Convert Persian date to Gregorian
        const gregorianDate = jalaliToGregorian(expirationDate.year, expirationDate.month, expirationDate.day)
        currentExpireAt = formatDateForApi(gregorianDate)
      }

      // For password, send null when password protection is disabled
      const currentPassword = passwordProtected ? password : null

      const currentMaxVisit = maxVisitsEnabled ? maxVisits || 0 : null
      const currentStatus = statusMap[linkStatus as keyof typeof statusMap]
      const currentImmediate = isDirectLink

      // Prepare request data - only include changed values
      const requestData: EditLinkRequest = {}

      // Compare with original values and only include changed fields
      if (currentExpireAt !== originalValues.expired_at) {
        requestData.expire_at = currentExpireAt
      }

      if (currentPassword !== originalValues.password) {
        requestData.password = currentPassword
      }

      if (currentMaxVisit !== originalValues.max_visit) {
        requestData.max_visit = currentMaxVisit
      }

      if (currentStatus !== originalValues.status) {
        requestData.status = currentStatus
      }

      if (currentImmediate !== originalValues.is_immediate) {
        requestData.immediate = currentImmediate
      }

      // Only proceed if there are changes
      if (Object.keys(requestData).length === 0) {
        toast({
          title: "اطلاع",
          description: "تغییری در تنظیمات ایجاد نشده است.",
        })
        setIsSaving(false)
        return
      }

      console.log("Sending request data:", requestData)

      // Call API to update link
      const token = localStorage.getItem("token")

      if (!token) {
        throw new Error("لطفا مجددا وارد شوید.")
      }

      const response = await fetch(`${API_BASE_URL}/v1/links/${linkKey}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(requestData),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.Error || "خطا در بروزرسانی لینک")
      }

      const result = await response.json()

      // Update original values with new values
      setOriginalValues({
        ...originalValues,
        expired_at: currentExpireAt,
        password: currentPassword,
        max_visit: currentMaxVisit,
        status: currentStatus,
        is_immediate: currentImmediate,
      })

      // Show success message
      setShowSuccess(true)
      toast({
        title: "موفقیت",
        description: "تنظیمات لینک با موفقیت ذخیره شد.",
      })

      // Hide success message after 3 seconds
      setTimeout(() => {
        setShowSuccess(false)
      }, 3000)
    } catch (err: any) {
      console.error("Error updating link:", err)
      setError(err.message || "خطا در بروزرسانی لینک")
      toast({
        title: "خطا",
        description: err.message || "خطا در بروزرسانی لینک",
        variant: "destructive",
      })
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[400px]">
        <LoadingSpinner />
      </div>
    )
  }

  if (error && !linkData) {
    return <ErrorMessage message={error} />
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center">
        <Link href={`/dashboard/links/${id}`}>
          <Button variant="ghost" size="icon" className="ml-2">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold">تنظیمات لینک</h1>
          <p className="text-muted-foreground">
            تنظیمات لینک <span className="font-medium text-foreground">{linkKey}</span>
          </p>
        </div>
      </div>

      {showSuccess && (
        <Alert className="bg-green-50 text-green-800 border-green-200">
          <AlertTitle className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-check"
            >
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            موفقیت
          </AlertTitle>
          <AlertDescription>تنظیمات لینک با موفقیت ذخیره شد.</AlertDescription>
        </Alert>
      )}

      {error && (
        <Alert variant="destructive">
          <AlertTitle>خطا</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle>اطلاعات پایه</CardTitle>
          <CardDescription>اطلاعات اصلی لینک کوتاه شده</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="original-url">لینک اصلی</Label>
            <Input id="original-url" value={linkData?.url || ""} readOnly className="bg-muted" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="shortened-url">لینک کوتاه</Label>
            <div className="flex items-center gap-2">
              <Input id="shortened-url" value={linkData?.short_link || ""} readOnly className="flex-1 bg-muted" />
              <Button
                variant="outline"
                onClick={() => {
                  if (linkData?.short_link) {
                    navigator.clipboard.writeText(linkData.short_link)
                    toast({
                      title: "کپی شد",
                      description: "لینک در کلیپ‌بورد کپی شد.",
                    })
                  }
                }}
              >
                کپی
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="basic" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="basic">تنظیمات پایه</TabsTrigger>
          <TabsTrigger value="targeting">هدف‌گذاری</TabsTrigger>
          <TabsTrigger value="tracking">ردیابی</TabsTrigger>
          <TabsTrigger value="advanced">پیشرفته</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-4 mt-4">
          {/* Link Type and Status moved to basic settings tab */}
          <Card>
            <CardHeader>
              <CardTitle>تنظیمات اصلی</CardTitle>
              <CardDescription>تنظیمات پایه لینک</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Link Type Switch (Direct/Indirect) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="link-type">نوع انتقال</Label>
                    <p className="text-sm text-muted-foreground">
                      انتخاب کنید که کاربر مستقیماً به مقصد منتقل شود یا ابتدا صفحه تبلیغات را مشاهده کند.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-sm ${!isDirectLink ? "font-medium" : "text-muted-foreground"}`}>
                      غیرمستقیم (با تبلیغات)
                    </span>
                    <Switch id="link-type" checked={isDirectLink} onCheckedChange={setIsDirectLink} />
                    <span className={`text-sm ${isDirectLink ? "font-medium" : "text-muted-foreground"}`}>مستقیم</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 bg-muted rounded-md mt-2">
                  <ExternalLink className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">
                    {isDirectLink
                      ? "در حالت مستقیم، کاربر بدون مشاهده صفحه تبلیغات به لینک اصلی منتقل می‌شود."
                      : "در حالت غیرمستقیم، کاربر ابتدا صفحه تبلیغات را مشاهده کرده و سپس به لینک اصلی منتقل می‌شود."}
                  </p>
                </div>
              </div>

              {/* Link Status */}
              <div className="space-y-2">
                <Label htmlFor="link-status">وضعیت لینک</Label>
                <Select value={linkStatus} onValueChange={setLinkStatus}>
                  <SelectTrigger id="link-status">
                    <SelectValue placeholder="انتخاب وضعیت" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="فعال">فعال</SelectItem>
                    <SelectItem value="غیرفعال">غیرفعال</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">وضعیت فعلی لینک. لینک‌های غیرفعال قابل دسترسی نیستند.</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>تنظیمات زمانی</CardTitle>
              <CardDescription>مدیریت زمان انقضای لینک</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="expiration">تاریخ انقضا</Label>
                  <p className="text-sm text-muted-foreground">لینک پس از این تاریخ غیرفعال خواهد شد.</p>
                </div>
                <Switch id="expiration" checked={expirationEnabled} onCheckedChange={setExpirationEnabled} />
              </div>

              {expirationEnabled && (
                <div className="pt-2">
                  <PersianDatePicker date={expirationDate} setDate={setExpirationDate} />
                  <p className="text-xs text-muted-foreground mt-1">
                    تاریخ به صورت شمسی نمایش داده می‌شود اما به صورت میلادی ذخیره می‌شود.
                  </p>

                  {expirationDate && (
                    <div className="mt-2 p-2 bg-muted rounded text-xs text-muted-foreground">
                      <p>
                        تاریخ میلادی معادل: {(() => {
                          const gregorianDate = jalaliToGregorian(
                            expirationDate.year,
                            expirationDate.month,
                            expirationDate.day,
                          )
                          return gregorianDate.toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })
                        })()}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>امنیت</CardTitle>
              <CardDescription>تنظیمات امنیتی لینک</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="password-protection">محافظت با رمز عبور</Label>
                  <p className="text-sm text-muted-foreground">کاربران برای دسترسی به لینک باید رمز عبور وارد کنند.</p>
                </div>
                <Switch id="password-protection" checked={passwordProtected} onCheckedChange={setPasswordProtected} />
              </div>

              {passwordProtected && (
                <div className="pt-2 space-y-2">
                  <Label htmlFor="password">رمز عبور</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="رمز عبور را وارد کنید"
                  />
                </div>
              )}

              <div className="flex items-center justify-between pt-4">
                <div className="space-y-0.5">
                  <Label htmlFor="max-visits">محدودیت تعداد بازدید</Label>
                  <p className="text-sm text-muted-foreground">
                    لینک پس از رسیدن به این تعداد بازدید غیرفعال خواهد شد.
                  </p>
                </div>
                <Switch id="max-visits" checked={maxVisitsEnabled} onCheckedChange={setMaxVisitsEnabled} />
              </div>

              {maxVisitsEnabled && (
                <div className="pt-2 space-y-2">
                  <Label htmlFor="max-visits-count">حداکثر تعداد بازدید</Label>
                  <Input
                    id="max-visits-count"
                    type="number"
                    value={maxVisits || ""}
                    onChange={(e) => setMaxVisits(Number.parseInt(e.target.value) || undefined)}
                    placeholder="تعداد بازدید"
                    min="1"
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="targeting" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Smartphone className="h-5 w-5" />
                هدف‌گذاری دستگاه
              </CardTitle>
              <CardDescription>مقاصد مختلف برای انواع دستگاه‌ها</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="device-targeting">فعال‌سازی هدف‌گذاری دستگاه</Label>
                  <p className="text-sm text-muted-foreground">
                    کاربران بر اساس نوع دستگاه به مقاصد مختلف هدایت می‌شوند.
                  </p>
                </div>
                <Switch id="device-targeting" checked={deviceTargeting} onCheckedChange={setDeviceTargeting} />
              </div>

              {deviceTargeting && (
                <div className="space-y-4 pt-2">
                  <div className="space-y-2">
                    <Label htmlFor="mobile-redirect">مقصد موبایل</Label>
                    <Input
                      id="mobile-redirect"
                      placeholder="https://mobile.example.com"
                      value={mobileRedirect}
                      onChange={(e) => setMobileRedirect(e.target.value)}
                    />
                    <p className="text-xs text-muted-foreground">کاربران موبایل به این آدرس هدایت می‌شوند.</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="desktop-redirect">مقصد دسکتاپ</Label>
                    <Input
                      id="desktop-redirect"
                      placeholder="https://desktop.example.com"
                      value={desktopRedirect}
                      onChange={(e) => setDesktopRedirect(e.target.value)}
                    />
                    <p className="text-xs text-muted-foreground">کاربران دسکتاپ به این آدرس هدایت می‌شوند.</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                هدف‌گذاری جغرافیایی
              </CardTitle>
              <CardDescription>مقاصد مختلف بر اساس موقعیت جغرافیایی</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="geo-targeting">فعال‌سازی هدف‌گذاری جغرافیایی</Label>
                  <p className="text-sm text-muted-foreground">
                    کاربران بر اساس موقعیت جغرافیایی به مقاصد مختلف هدایت می‌شوند.
                  </p>
                </div>
                <Switch id="geo-targeting" checked={geoTargeting} onCheckedChange={setGeoTargeting} />
              </div>

              {geoTargeting && (
                <div className="space-y-4 pt-2">
                  <div className="space-y-2">
                    <Label htmlFor="default-country">کشور پیش‌فرض</Label>
                    <Select value={defaultCountry} onValueChange={setDefaultCountry}>
                      <SelectTrigger id="default-country">
                        <SelectValue placeholder="انتخاب کشور پیش‌فرض" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ir">ایران</SelectItem>
                        <SelectItem value="us">آمریکا</SelectItem>
                        <SelectItem value="gb">انگلستان</SelectItem>
                        <SelectItem value="de">آلمان</SelectItem>
                        <SelectItem value="fr">فرانسه</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground">کشور پیش‌فرض برای هدف‌گذاری جغرافیایی</p>
                  </div>

                  <Alert className="bg-amber-50 border-amber-200 text-amber-800">
                    <AlertTitle>توجه</AlertTitle>
                    <AlertDescription>
                      برای تنظیم مقاصد مختلف برای کشورهای مختلف، لطفاً با پشتیبانی تماس بگیرید.
                    </AlertDescription>
                  </Alert>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tracking" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>پارامترهای UTM</CardTitle>
              <CardDescription>افزودن پارامترهای UTM به لینک اصلی</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="utm-tracking">فعال‌سازی پارامترهای UTM</Label>
                  <p className="text-sm text-muted-foreground">پارامترهای UTM به لینک اصلی اضافه می‌شوند.</p>
                </div>
                <Switch id="utm-tracking" checked={utmTracking} onCheckedChange={setUtmTracking} />
              </div>

              {utmTracking && (
                <div className="space-y-4 pt-2">
                  <div className="space-y-2">
                    <Label htmlFor="utm-source">UTM Source</Label>
                    <Input
                      id="utm-source"
                      placeholder="p3o"
                      value={utmSource}
                      onChange={(e) => setUtmSource(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="utm-medium">UTM Medium</Label>
                    <Input
                      id="utm-medium"
                      placeholder="shortlink"
                      value={utmMedium}
                      onChange={(e) => setUtmMedium(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="utm-campaign">UTM Campaign</Label>
                    <Input
                      id="utm-campaign"
                      placeholder="summer_promo"
                      value={utmCampaign}
                      onChange={(e) => setUtmCampaign(e.target.value)}
                    />
                  </div>

                  <div className="p-3 bg-muted rounded-md">
                    <p className="text-sm font-medium mb-1">پیش‌نمایش لینک با پارامترهای UTM:</p>
                    <p className="text-xs break-all">
                      {linkData?.url || ""}
                      {(linkData?.url || "").includes("?") ? "&" : "?"}
                      {utmSource ? `utm_source=${utmSource}` : ""}
                      {utmMedium ? `&utm_medium=${utmMedium}` : ""}
                      {utmCampaign ? `&utm_campaign=${utmCampaign}` : ""}
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="advanced" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>تنظیمات پیشرفته</CardTitle>
              <CardDescription>گزینه‌های پیشرفته برای لینک</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2 space-x-reverse">
                <Checkbox id="track-ip" />
                <Label htmlFor="track-ip">ذخیره آدرس IP بازدیدکنندگان</Label>
              </div>

              <div className="flex items-center space-x-2 space-x-reverse">
                <Checkbox id="track-referrer" />
                <Label htmlFor="track-referrer">ذخیره منبع ارجاع بازدیدکنندگان</Label>
              </div>

              <div className="flex items-center space-x-2 space-x-reverse">
                <Checkbox id="track-device" />
                <Label htmlFor="track-device">ذخیره اطلاعات دستگاه بازدیدکنندگان</Label>
              </div>

              <div className="flex items-center space-x-2 space-x-reverse">
                <Checkbox id="enable-preview" />
                <Label htmlFor="enable-preview">نمایش پیش‌نمایش لینک قبل از انتقال</Label>
              </div>

              <div className="flex items-center space-x-2 space-x-reverse">
                <Checkbox id="enable-robots" />
                <Label htmlFor="enable-robots">اجازه دسترسی به روبات‌های موتورهای جستجو</Label>
              </div>
            </CardContent>
          </Card>

          <Card className="border-red-200 bg-red-50">
            <CardHeader>
              <CardTitle className="text-red-600 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                حذف لینک
              </CardTitle>
              <CardDescription className="text-red-600">
                این عملیات غیرقابل بازگشت است. تمام داده‌های مرتبط با این لینک حذف خواهد شد.
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Button variant="destructive">حذف لینک</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end gap-4">
        <Button variant="outline" onClick={() => router.back()}>
          انصراف
        </Button>
        <Button onClick={handleSaveSettings} disabled={isSaving}>
          {isSaving ? "در حال ذخیره..." : "ذخیره تنظیمات"}
        </Button>
      </div>
    </div>
  )
}
