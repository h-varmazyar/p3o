import type { Metadata } from "next"
import Link from "next/link"
import { SeoPageShell } from "@/components/seo-page-shell"

export const metadata: Metadata = {
  title: "درباره P3O | کوتاه کننده لینک ایرانی",
  description:
    "درباره P3O، سرویس کوتاه کننده لینک رایگان و سریع برای اشتراک‌گذاری لینک‌های طولانی در ایران و جهان.",
  alternates: {
    canonical: "https://p3o.ir/about",
  },
}

export default function AboutPage() {
  return (
    <SeoPageShell>
      <main className="container mx-auto max-w-5xl px-4 py-12 md:py-16">
        <div className="mb-8">
          <p className="mb-3 text-sm font-medium text-primary">درباره ما</p>
          <h1 className="text-3xl font-black md:text-4xl">P3O؛ کوتاه کننده لینک ساده و قابل اعتماد</h1>
        </div>

        <div className="space-y-6 text-base leading-8 text-slate-600 md:text-lg">
          <p>
            P3O یک سرویس کوتاه کننده لینک است که هدف آن ساده‌تر کردن اشتراک‌گذاری لینک‌ها در پیام‌رسان‌ها، شبکه‌های اجتماعی و ایمیل‌ها است.
          </p>
          <p>
            ما به کاربران کمک می‌کنیم لینک‌های طولانی و پیچیده را به آدرس‌های کوتاه‌تر، خوانا و حرفه‌ای‌تر تبدیل کنند، بدون اینکه تجربه استفاده دشوار شود.
          </p>
          <p>
            این سرویس برای کسانی ساخته شده که به دنبال کوتاه کردن لینک، اشتراک‌گذاری سریع و مدیریت بهتر لینک‌ها هستند.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border bg-card p-6 shadow-sm">
            <h2 className="mb-3 text-xl font-bold">سرعت</h2>
            <p className="text-slate-600">کوتاه‌سازی لینک‌ها در چند ثانیه و بدون دردسر.</p>
          </div>
          <div className="rounded-2xl border bg-card p-6 shadow-sm">
            <h2 className="mb-3 text-xl font-bold">امنیت</h2>
            <p className="text-slate-600">تجربه‌ای ساده، قابل اعتماد و مناسب برای استفاده روزمره.</p>
          </div>
          <div className="rounded-2xl border bg-card p-6 shadow-sm">
            <h2 className="mb-3 text-xl font-bold">راحتی</h2>
            <p className="text-slate-600">اشتراک‌گذاری لینک‌ها در پیام‌رسان‌ها و شبکه‌های اجتماعی با سرعت بیشتر.</p>
          </div>
        </div>

        <div className="mt-12">
          <Link href="/" className="inline-flex items-center rounded-full bg-primary px-5 py-3 font-medium text-white hover:bg-primary/90">
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </main>
    </SeoPageShell>
  )
}
