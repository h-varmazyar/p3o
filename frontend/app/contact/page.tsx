import type { Metadata } from "next"
import Link from "next/link"
import { SeoPageShell } from "@/components/seo-page-shell"

export const metadata: Metadata = {
  title: "تماس با P3O | پشتیبانی کوتاه کننده لینک",
  description:
    "برای تماس با پشتیبانی P3O و کسب اطلاعات بیشتر درباره کوتاه کننده لینک، با ما در ارتباط باشید.",
  alternates: {
    canonical: "https://p3o.ir/contact",
  },
}

export default function ContactPage() {
  return (
    <SeoPageShell>
      <main className="container mx-auto max-w-4xl px-4 py-12 md:py-16">
        <div className="mb-8">
          <p className="mb-3 text-sm font-medium text-primary">تماس با ما</p>
          <h1 className="text-3xl font-black md:text-4xl">پشتیبانی P3O</h1>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border bg-card p-6 shadow-sm">
            <h2 className="mb-4 text-2xl font-bold">اطلاعات تماس</h2>
            <ul className="space-y-4 text-slate-600">
              <li>ایمیل: support@p3o.ir</li>
              <li>وب‌سایت: https://p3o.ir</li>
              <li>زمان پاسخگویی: شنبه تا چهارشنبه، ۹ تا ۱۸</li>
            </ul>
          </div>

          <div className="rounded-2xl border bg-card p-6 shadow-sm">
            <h2 className="mb-4 text-2xl font-bold">پرسش‌های مهم</h2>
            <p className="leading-8 text-slate-600">
              اگر درباره کوتاه کردن لینک، امنیت، سرعت، اشتراک‌گذاری یا نحوه استفاده از سرویس سؤال دارید، تیم پشتیبانی ما در خدمت شماست.
            </p>
          </div>
        </div>

        <div className="mt-10">
          <Link href="/" className="inline-flex items-center rounded-full bg-primary px-5 py-3 font-medium text-white hover:bg-primary/90">
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </main>
    </SeoPageShell>
  )
}
