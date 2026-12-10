import type { Metadata } from "next"
import Link from "next/link"
import { SeoPageShell } from "@/components/seo-page-shell"

export const metadata: Metadata = {
  title: "محتوای شبکه‌های اجتماعی P3O",
  description:
    "متن‌های آماده انتشار برای شبکه‌های اجتماعی و معرفی برند P3O، کوتاه کننده لینک رایگان و سریع برای اشتراک‌گذاری لینک‌ها.",
  alternates: {
    canonical: "https://p3o.ir/social-content",
  },
}

const posts = [
  {
    title: "پست کوتاه",
    text:
      "لینک‌های طولانی را ساده‌تر کنید. با P3O، کوتاه کردن لینک فقط در چند ثانیه انجام می‌شود. برای اشتراک‌گذاری در پیام‌رسان‌ها، شبکه‌های اجتماعی و کمپین‌های تبلیغاتی، P3O ساده، سریع و کاربردی است.",
  },
  {
    title: "پست آموزشی",
    text:
      "چرا لینک کوتاه مهم است؟ چون لینک‌های کوتاه راحت‌تر دیده می‌شوند، راحت‌تر کپی می‌شوند و برای اشتراک‌گذاری در شبکه‌های اجتماعی بهتر هستند. اگر به دنبال یک کوتاه کننده لینک رایگان و سریع هستید، P3O می‌تواند گزینه‌ای مناسب باشد.",
  },
  {
    title: "پست برندینگ",
    text:
      "P3O با تمرکز بر سادگی و سرعت، تجربه کوتاه کردن لینک را برای کاربران آسان کرده است. اگر لینک‌های طولانی و پیچیده را به نسخه کوتاه‌تر و حرفه‌ای‌تر نیاز دارید، P3O راه‌حل ساده‌ای است.",
  },
  {
    title: "پست جستجو/SEO",
    text:
      "اگر دنبال یک کوتاه کننده لینک رایگان هستید، P3O به شما کمک می‌کند لینک‌های طولانی را به آدرس‌های کوتاه‌تر و قابل اشتراک‌گذاری تبدیل کنید. ترکیب سادگی، سرعت و تجربه کاربری خوب، P3O را به گزین‌های مناسب برای اشتراک‌گذاری آنلاین تبدیل کرده است.",
  },
]

const captions = [
  "فقط یک کلیک تا لینک کوتاه‌تری که راحت‌تر به اشتراک گذاشته می‌شود.",
  "P3O برای وقتی است که لینک‌های طولانی، عبور از پیام‌رسان‌ها و شبکه‌های اجتماعی را سخت می‌کنند.",
  "اگر لینک‌های بلند را می‌خواهید راحت‌تر و حرفه‌ای‌تر منتشر کنید، P3O این کار را ساده می‌کند.",
]

export default function SocialContentPage() {
  return (
    <SeoPageShell>
      <main className="mx-auto max-w-5xl px-4 py-12 md:py-16">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-medium text-primary">محتوای شبکه‌های اجتماعی</p>
          <h1 className="text-3xl font-black md:text-5xl">متن‌های آماده انتشار برای رشد برند P3O</h1>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <article key={post.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-3 text-xl font-bold">{post.title}</h2>
              <p className="leading-8 text-slate-700">{post.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="mb-5 text-2xl font-bold">کپشن‌های کوتاه و آماده انتشار</h2>
          <ul className="space-y-3 text-slate-700">
            {captions.map((caption) => (
              <li key={caption}>• {caption}</li>
            ))}
          </ul>
        </div>

        <div className="mt-10 text-center">
          <Link href="/short-link" className="inline-flex items-center rounded-full bg-primary px-6 py-3 font-medium text-white shadow-sm transition hover:bg-primary/90">
            دیدن صفحه کوتاه کننده لینک
          </Link>
        </div>
      </main>
    </SeoPageShell>
  )
}
