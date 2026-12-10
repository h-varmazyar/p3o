import { NewLandingPage } from "@/components/landing/landing-page"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "کوتاه کننده لینک رایگان و سریع | P3O",
  description:
    "P3O سرویس کوتاه کننده لینک رایگان و سریع است؛ لینک‌های طولانی را به لینک‌های کوتاه، امن و قابل اشتراک‌گذاری تبدیل می‌کند.",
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
  alternates: { canonical: "https://p3o.ir" },
  openGraph: {
    title: "کوتاه کننده لینک رایگان و سریع | P3O",
    description: "با P3O می‌توانید لینک‌های طولانی را در یک کلیک به لینک‌های کوتاه، امن و حرفه‌ای تبدیل کنید.",
    type: "website",
    locale: "fa_IR",
    url: "https://p3o.ir",
  },
}

export default function Home() {
  return <NewLandingPage />
}
