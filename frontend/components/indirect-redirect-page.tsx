"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LinkIcon, ExternalLink } from "lucide-react"
import Script from "next/script"

export default function IndirectRedirectPage() {
  const params = useParams()
  const keyParam = Array.isArray(params?.key) ? params.key[0] : params?.key
  const uniqueIdParam = Array.isArray(params?.uniqueId) ? params.uniqueId[0] : params?.uniqueId
  const key = typeof keyParam === "string" ? keyParam : ""
  const uniqueId = typeof uniqueIdParam === "string" ? uniqueIdParam : ""

  const [timeLeft, setTimeLeft] = useState(10)
  const [isRedirecting, setIsRedirecting] = useState(false)
  const [redirectFailed, setRedirectFailed] = useState(false)
  const [redirectUrl, setRedirectUrl] = useState<string | null>(null)

  const getRedirectUrl = async () => {
    if (!key || !uniqueId) {
      throw new Error("Missing key or uniqueId in URL")
    }

    try {
      const response = await fetch(`/api/redirect/${key}/${uniqueId}`)

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData?.error || `API request failed with status: ${response.status}`)
      }

      const data = await response.json()

      if (typeof data?.url === "string") {
        return data.url
      }

      throw new Error("No redirect URL found in response")
    } catch (error) {
      console.error("Error getting redirect URL:", error)
      throw error
    }
  }

  const performRedirect = (url: string) => {
    console.log("Performing redirect to:", url)

    let formattedUrl = url
    if (!formattedUrl.startsWith("http://") && !formattedUrl.startsWith("https://")) {
      formattedUrl = `https://${formattedUrl}`
    }

    try {
      window.location.href = formattedUrl

      setTimeout(() => {
        if (document.visibilityState !== "hidden") {
          window.location.replace(formattedUrl)
        }
      }, 500)

      setTimeout(() => {
        if (document.visibilityState !== "hidden") {
          const link = document.createElement("a")
          link.href = formattedUrl
          link.setAttribute("target", "_self")
          document.body.appendChild(link)
          link.click()
        }
      }, 1000)
    } catch (e) {
      console.error("Error during redirect:", e)
      window.location.href = formattedUrl
    }
  }

  const redirectToDestination = async () => {
    if (isRedirecting) return
    setIsRedirecting(true)

    try {
      if (redirectUrl) {
        performRedirect(redirectUrl)
        return
      }

      const url = await getRedirectUrl()
      setRedirectUrl(url)
      performRedirect(url)
    } catch (error) {
      console.error("Redirect failed:", error)
      setRedirectFailed(true)
      setIsRedirecting(false)
    }
  }

  useEffect(() => {
    if (timeLeft > 0) {
      const timerId = setTimeout(() => {
        setTimeLeft((current) => current - 1)
      }, 1000)

      return () => clearTimeout(timerId)
    }

    if (timeLeft === 0) {
      redirectToDestination()
    }
  }, [timeLeft, key, uniqueId, redirectUrl, isRedirecting])

  useEffect(() => {
    if (!key || !uniqueId) return

    getRedirectUrl()
      .then((url) => {
        setRedirectUrl(url)
      })
      .catch((error) => {
        console.error("Failed to pre-fetch redirect URL:", error)
      })
  }, [key, uniqueId])

  return (
    <>
      <Script
        id="yektanet"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            !function(e,t,n){
                e.yektanetAnalyticsObject=n,
                e[n]=e[n]||function(){e[n].q.push(arguments)},
                e[n].q=e[n].q||[];
                var a=t.getElementsByTagName("head")[0],
                    r=new Date,
                    c="https://cdn.yektanet.ir/superscript-v2/0n9tkmV6/native-p3o.ir-42288/yn_pub.js?v="
                        +r.getFullYear().toString()+"0"+r.getMonth()+"0"+r.getDate()+"0"+r.getHours(),
                    s=t.createElement("link");
                s.rel="preload",
                s.as="script",
                s.href=c,
                a.appendChild(s);
                var l=t.createElement("script");
                l.async=!0,
                l.src=c,
                a.appendChild(l);
            }(window,document,"yektanet");
          `,
        }}
      />

      <main>
        <div className="min-h-screen flex flex-col items-center justify-center bg-muted/30 p-4">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="flex items-center justify-center bg-primary text-primary-foreground p-3 rounded-md h-16 w-16">
              <LinkIcon className="h-10 w-10" />
            </div>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold mb-2">در حال انتقال به سایت مقصد</h1>
          <p className="text-muted-foreground">لطفاً تا پایان شمارش معکوس صبر کنید</p>
        </div>

        <Card className="w-full max-w-md">
          <CardContent className="p-6">
            <div className="flex flex-col items-center">
              <div className="text-5xl font-bold mb-6 text-primary">
                {timeLeft > 0 ? timeLeft : redirectFailed ? "0" : "..."}
              </div>

              <div className="w-full bg-muted rounded-full h-2.5 mb-6">
                <div
                  className="bg-primary h-2.5 rounded-full transition-all duration-1000"
                  style={{ width: `${(timeLeft / 10) * 100}%` }}
                ></div>
              </div>

              {redirectFailed && (
                <div className="text-center mb-4">
                  <p className="text-red-500 mb-2">انتقال خودکار با مشکل مواجه شد</p>
                  <p className="text-muted-foreground">لطفاً روی دکمه زیر کلیک کنید</p>
                </div>
              )}

              <Button
                onClick={redirectToDestination}
                disabled={(timeLeft > 0 && !redirectFailed) || isRedirecting}
                className="w-full flex items-center justify-center gap-2"
              >
                <ExternalLink className="h-4 w-4" />
                {isRedirecting ? "در حال انتقال..." : "انتقال به سایت مقصد"}
              </Button>
            </div>
          </CardContent>
        </Card>

        <div id="pos-article-display-106129" className="mt-8 w-full max-w-md"></div>
      </div>
      </main>
    </>
  )
}
