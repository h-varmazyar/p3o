import type { Metadata } from "next"
import Link from "next/link"
import { SeoPageShell } from "@/components/seo-page-shell"

export const metadata: Metadata = {
  title: "کوتاه کننده لینک رایگان | P3O",
  description:
    "کوتاه کننده لینک رایگان P3O برای تبدیل لینک‌های طولانی به URL کوتاه، سریع و قابل اشتراک‌گذاری در ایران.",
  alternates: {
    canonical: "https://p3o.ir/short-link",
  },
}

const faqItems = [
  {
    question: "کوتاه کننده لینک رایگان چیست؟",
    answer:
      "کوتاه کننده لینک رایگان ابزاری است که لینک‌های طولانی را به آدرس کوتاه‌تر، ساده‌تر و قابل اشتراک‌گذاری تبدیل می‌کند.",
  },
  {
    question: "چرا از کوتاه‌کننده لینک استفاده کنیم؟",
    answer:
      "چون لینک‌های کوتاه بهتر دیده می‌شوند، فضای کمتری اشغال می‌کنند و در پیام‌رسان‌ها و شبکه‌های اجتماعی راحت‌تر اشتراک‌گذاری می‌شوند.",
  },
  {
    question: "آیا P3O مناسب برای لینک‌های تبلیغاتی است؟",
    answer:
      "بله، P3O برای لینک‌های تبلیغاتی، لینک‌های شبکه‌های اجتماعی و کمپین‌های کوتاه‌مدت مناسب است و تجربه‌ای ساده‌تر و حرفه‌ای‌تر ارائه می‌دهد.",
  },
]

export default function ShortLinkPage() {
  return (
    <SeoPageShell>
      <main className="mx-auto max-w-6xl bg-slate-50 px-4 py-12 md:py-16">
        <section className="mb-12 rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                کوتاه کننده لینک رایگان
              </span>
              <h1 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
                لینک‌ها را کوتاه‌تر، ساده‌تر و راحت‌تر برای اشتراک‌گذاری کنید
              </h1>
              <p className="mt-5 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
                با P3O می‌توانید لینک‌های طولانی را در چند ثانیه به نسخه کوتاه‌تر و حرفه‌ای‌تر تبدیل کنید. برای اشتراک‌گذاری در پیام‌رسان‌ها، شبکه‌های اجتماعی و کمپین‌ها مناسب است.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/" className="inline-flex items-center rounded-full bg-primary px-5 py-3 font-medium text-white hover:bg-primary/90">
                  شروع سریع
                </Link>
                <Link href="/faq" className="inline-flex items-center rounded-full border border-slate-200 bg-white px-5 py-3 font-medium text-slate-700 hover:border-slate-300">
                  سوالات متداول
                </Link>
              </div>
            </div>

            <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm font-medium text-slate-500">کوتاه کردن لینک</span>
                <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700">رایگان</span>
              </div>

              <form className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">لینک اصلی</label>
                  <input
                    type="url"
                    placeholder="https://example.com/your-long-link"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-right outline-none transition focus:border-primary"
                    aria-label="لینک طولانی"
                  />
                </div>

                <button type="submit" className="w-full rounded-xl bg-primary px-4 py-3 font-medium text-white transition hover:bg-primary/90">
                  کوتاه کن
                </button>
              </form>
            </div>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h2 className="mb-3 text-xl font-bold">سریع</h2>
            <p className="leading-8 text-slate-600">در چند ثانیه لینک کوتاه می‌شود و آماده اشتراک‌گذاری است.</p>
          </div>
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h2 className="mb-3 text-xl font-bold">رایگان</h2>
            <p className="leading-8 text-slate-600">برای کارهای روزمره و اشتراک‌گذاری ساده، سرویس به‌صورت رایگان در دسترس است.</p>
          </div>
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h2 className="mb-3 text-xl font-bold">آسان</h2>
            <p className="leading-8 text-slate-600">رابط کاربری ساده و مناسب برای استفاده روزانه.</p>
          </div>
        </section>

        <section className="mt-12 rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-2xl font-bold">چرا کوتاه‌کننده لینک مهم است؟</h2>
          <div className="space-y-5 text-base leading-8 text-slate-600 md:text-lg">
            <p>
              وقتی یک لینک طولانی باید در پیام‌رسان، شبکه اجتماعی، ایمیل یا کمپین تبلیغاتی ارسال شود، نسخه کوتاه‌تر مزیت‌هایی مثل خوانایی بهتر، ارسال ساده‌تر و اشتراک‌گذاری راحت‌تر دارد.
            </p>
            <p>
              P3O تلاش می‌کند این تجربه را برای کاربران ایرانی ساده‌تر و حرفه‌ای‌تر کند، به‌خصوص وقتی لازم است لینک‌ها سریع، شفاف و تمیز به اشتراک گذاشته شوند.
            </p>
          </div>
        </section>

        <section className="mt-12 rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-2xl font-bold">سوالات متداول</h2>
          <div className="space-y-5">
            {faqItems.map((item) => (
              <div key={item.question} className="rounded-xl border bg-slate-50 p-4">
                <h3 className="mb-2 text-lg font-bold">{item.question}</h3>
                <p className="leading-8 text-slate-600">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-12 text-center">
          <Link href="/" className="inline-flex items-center rounded-full bg-primary px-5 py-3 font-medium text-white hover:bg-primary/90">
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </main>
    </SeoPageShell>
  )
}
