import type { Metadata } from "next"
import Link from "next/link"
import { SeoPageShell } from "@/components/seo-page-shell"

export const metadata: Metadata = {
  title: "سوالات متداول کوتاه کننده لینک | P3O",
  description:
    "پاسخ به سوالات متداول درباره کوتاه کننده لینک، لینک کوتاه رایگان، اشتراک‌گذاری و امنیت در P3O.",
  alternates: {
    canonical: "https://p3o.ir/faq",
  },
}

const faqItems = [
  {
    question: "کوتاه کننده لینک چیست؟",
    answer:
      "کوتاه کننده لینک ابزاری است که لینک‌های طولانی را به آدرس کوتاه‌تری تبدیل می‌کند تا اشتراک‌گذاری آن‌ها ساده‌تر شود.",
  },
  {
    question: "آیا P3O کوتاه‌کننده لینک رایگان است؟",
    answer:
      "بله، P3O برای کاربران امکان کوتاه کردن لینک را به‌صورت رایگان فراهم می‌کند تا سریع‌تر و راحت‌تر لینک‌ها را به اشتراک بگذارند.",
  },
  {
    question: "لینک کوتاه شده امن است؟",
    answer:
      "بله، سرویس P3O با تمرکز بر سادگی و قابل اعتماد بودن طراحی شده و کاربران می‌توانند لینک‌های کوتاه‌شده را با اطمینان به اشتراک بگذارند.",
  },
  {
    question: "برای چه استفاده‌هایی مناسب است؟",
    answer:
      "برای اشتراک‌گذاری لینک در شبکه‌های اجتماعی، پیام‌رسان‌ها، ایمیل‌ها، تبلیغات و گزارش‌های آنلاین بسیار مناسب است.",
  },
  {
    question: "پیشنهاد شما برای کوتاه کردن لینک بهتر چیست؟",
    answer:
      "استفاده از سرویس کوتاه‌کننده لینک معتبر و ساده مانند P3O که تجربه‌ای سریع و امن برای کاربران فراهم می‌کند، مناسب‌تر است.",
  },
]

export default function FaqPage() {
  return (
    <SeoPageShell>
      <main className="container mx-auto max-w-4xl px-4 py-12 md:py-16">
        <div className="mb-8 text-center">
          <p className="mb-3 text-sm font-medium text-primary">سوالات متداول</p>
          <h1 className="text-3xl font-black md:text-4xl">کوتاه کننده لینک و لینک کوتاه</h1>
        </div>

        <div className="space-y-5">
          {faqItems.map((item) => (
            <div key={item.question} className="rounded-2xl border bg-card p-6 shadow-sm">
              <h2 className="mb-3 text-xl font-bold">{item.question}</h2>
              <p className="leading-8 text-slate-600">{item.answer}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/" className="inline-flex items-center rounded-full bg-primary px-5 py-3 font-medium text-white hover:bg-primary/90">
            کوتاه کردن لینک را شروع کنید
          </Link>
        </div>
      </main>
    </SeoPageShell>
  )
}
