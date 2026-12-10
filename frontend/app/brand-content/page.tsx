import type { Metadata } from "next"
import Link from "next/link"
import { SeoPageShell } from "@/components/seo-page-shell"

export const metadata: Metadata = {
  title: "محتوای برند P3O برای رشد در شبکه‌های اجتماعی و وب‌سایت‌ها",
  description:
    "نسخه آماده انتشار محتوای برند P3O برای وب‌سایت‌ها، شبکه‌های اجتماعی و معرفی کوتاه کننده لینک رایگان.",
  alternates: {
    canonical: "https://p3o.ir/brand-content",
  },
}

const posts = [
  {
    title: "P3O برای کوتاه کردن لینک‌های طولانی",
    text:
      "اگر برای اشتراک‌گذاری لینک‌های طولانی در پیام‌رسان‌ها، شبکه‌های اجتماعی یا ایمیل‌ها به یک راه‌حل ساده و سریع نیاز دارید، P3O می‌تواند گزینه‌ای مناسب باشد. با کوتاه کردن لینک، اشتراک‌گذاری سریع‌تر و حرفه‌ای‌تر می‌شود.",
  },
  {
    title: "کوتاه کننده لینک رایگان برای کارهای روزمره",
    text:
      "یکی از مهم‌ترین کاربردهای کوتاه‌کننده لینک، ساده‌تر شدن اشتراک‌گذاری لینک‌های پیچیده است. P3O با رویکرد ساده و سریع، این تجربه را برای کاربران ایرانی ساده‌تر می‌کند.",
  },
  {
    title: "چرا کوتاه کردن لینک اهمیت دارد؟",
    text:
      "لینک کوتاه‌تر هم بیشتر دیده می‌شود و هم برای اشتراک‌گذاری در فضاهای محدود مناسب‌تر است. این موضوع به‌خصوص در شبکه‌های اجتماعی و کمپین‌های تبلیغاتی اهمیت زیادی دارد.",
  },
]

export default function BrandContentPage() {
  return (
    <SeoPageShell>
      <main className="container mx-auto max-w-5xl px-4 py-12 md:py-16">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-medium text-primary">محتوای برند</p>
          <h1 className="text-3xl font-black md:text-4xl">نسخه آماده انتشار برای رشد برند P3O</h1>
        </div>

        <div className="space-y-6">
          {posts.map((post) => (
            <article key={post.title} className="rounded-2xl border bg-card p-6 shadow-sm">
              <h2 className="mb-3 text-2xl font-bold">{post.title}</h2>
              <p className="leading-8 text-slate-600">{post.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border bg-slate-50 p-6">
          <h2 className="mb-3 text-2xl font-bold">متن کوتاه برای انتشار در شبکه‌های اجتماعی</h2>
          <p className="leading-8 text-slate-600">
            با P3O، لینک‌های طولانی را در چند ثانیه به لینک‌های کوتاه، ساده و قابل اشتراک‌گذاری تبدیل کنید. کوتاه‌کننده لینک رایگان و سریع برای شبکه‌های اجتماعی، پیام‌رسان‌ها و کمپین‌های آنلاین.
          </p>
        </div>

        <div className="mt-10 text-center">
          <Link href="/" className="inline-flex items-center rounded-full bg-primary px-5 py-3 font-medium text-white hover:bg-primary/90">
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </main>
    </SeoPageShell>
  )
}
