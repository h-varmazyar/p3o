import type { Metadata } from "next"
import Link from "next/link"
import { SeoPageShell } from "@/components/seo-page-shell"

export const metadata: Metadata = {
  title: "ویژگی‌های کوتاه کننده لینک P3O",
  description:
    "ویژگی‌های P3O: کوتاه کردن لینک، اشتراک‌گذاری سریع، امنیت، رابط کاربری ساده و امکانات حرفه‌ای برای کاربران ایرانی.",
  alternates: {
    canonical: "https://p3o.ir/features",
  },
}

const features = [
  {
    title: "کوتاه کردن لینک سریع",
    text: "با یک کلیک، لینک‌های طولانی را به نسخه کوتاه‌تر و ساده‌تری تبدیل کنید.",
  },
  {
    title: "اشتراک‌گذاری آسان",
    text: "لینک کوتاه شده را در پیام‌رسان‌ها، شبکه‌های اجتماعی و ایمیل‌ها با سرعت بیشتری ارسال کنید.",
  },
  {
    title: "رابط کاربری ساده",
    text: "محیطی ساده و روان که برای کاربران مبتدی و حرفه‌ای مناسب است.",
  },
  {
    title: "امن و قابل اعتماد",
    text: "P3O با تمرکز بر تجربه‌ای امن و پایدار، سرویس کوتاه‌سازی لینک را ارائه می‌دهد.",
  },
  {
    title: "پشتیبانی از موبایل",
    text: "استفاده از سرویس در موبایل و دسک‌تاپ با تجربه یکسان و روان.",
  },
  {
    title: "مدیریت لینک‌ها",
    text: "دسترسی ساده به لینک‌های کوتاه‌شده برای کاربران و تیم‌ها.",
  },
]

export default function FeaturesPage() {
  return (
    <SeoPageShell>
      <main className="container mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-medium text-primary">ویژگی‌ها</p>
          <h1 className="text-3xl font-black md:text-4xl">چرا P3O را برای کوتاه کردن لینک انتخاب می‌کنیم؟</h1>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-2xl border bg-card p-6 shadow-sm">
              <h2 className="mb-3 text-xl font-bold">{feature.title}</h2>
              <p className="leading-8 text-slate-600">{feature.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/" className="inline-flex items-center rounded-full bg-primary px-5 py-3 font-medium text-white hover:bg-primary/90">
            شروع کوتاه کردن لینک
          </Link>
        </div>
      </main>
    </SeoPageShell>
  )
}
