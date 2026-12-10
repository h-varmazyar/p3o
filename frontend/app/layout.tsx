import type React from "react"
import "@/app/globals.css"
import { Vazirmatn } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import type { Metadata } from "next"
import { AuthProvider } from "@/lib/auth-context"
// import Script from "next/script"

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://p3o.ir"),
  alternates: {
    canonical: "https://p3o.ir",
  },
  title: {
    default: "P3O | کوتاه کننده لینک رایگان و سریع",
    template: "%s | P3O",
  },
  description:
    "P3O یک سرویس کوتاه کننده لینک رایگان و سریع است؛ لینک‌های طولانی را به لینک‌های کوتاه، امن و قابل اشتراک‌گذاری تبدیل می‌کند.",
  keywords: [
    "کوتاه کننده لینک",
    "لینک کوتاه",
    "کوتاه کردن لینک",
    "لینک کوتاه رایگان",
    "url shortener",
    "link shortener",
    "short url",
    "P3O",
  ],
  authors: [{ name: "P3O" }],
  creator: "P3O",
  publisher: "P3O",
  applicationName: "P3O",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: "https://p3o.ir",
    title: "P3O | کوتاه کننده لینک رایگان و سریع",
    description:
      "کوتاه کردن لینک‌های طولانی به لینک‌های کوتاه، امن و قابل اشتراک‌گذاری با P3O.",
    siteName: "P3O",
  },
  twitter: {
    card: "summary_large_image",
    title: "P3O | کوتاه کننده لینک رایگان و سریع",
    description:
      "سرویس کوتاه کننده لینک رایگان و سریع برای اشتراک‌گذاری لینک‌های بلند در پیام‌رسان‌ها و شبکه‌های اجتماعی.",
    creator: "@p3o",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  generator: "P3O",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fa" dir="rtl">
      {/* <head> */}
        {/* <Script id="yektanet-analytics" strategy="beforeInteractive">
          {`
            !function(e,t,n){e.yektanetAnalyticsObject=n,e[n]=e[n]||function(){e[n].q.push(arguments)},e[n].q=e[n].q||[];var a=t.getElementsByTagName("head")[0],r=new Date,c="https://cdn.yektanet.com/superscript/0n9tkmV6/native-p3o.ir-42288/yn_pub.js?v="+r.getFullYear().toString()+"0"+r.getMonth()+"0"+r.getDate()+"0"+r.getHours(),s=t.createElement("link");s.rel="preload",s.as="script",s.href=c,a.appendChild(s);var l=t.createElement("script");l.async=!0,l.src=c,a.appendChild(l)}(window,document,"yektanet");
          `}
        </Script> */}
      {/* </head> */}
      <body className={vazirmatn.className}>
        <AuthProvider>
          <ThemeProvider attribute="class" defaultTheme="light">
            {children}
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
