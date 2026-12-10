import type { Metadata } from "next"
import Link from "next/link"
import { SeoPageShell } from "@/components/seo-page-shell"

export const metadata: Metadata = {
  title: "استراتژی سئو کوتاه کننده لینک در ایران | P3O",
  description:
    "برنامه سئو برای رتبه گرفتن روی عبارت کوتاه کننده لینک در ایران، با تمرکز بر محتوای معتبر، ساختار SEO و افزایش اعتماد کاربران.",
  alternates: {
    canonical: "https://p3o.ir/strategy",
  },
}

const keywordGroups = [
  {
    title: "کلمات اصلی",
    items: ["کوتاه کننده لینک", "لینک کوتاه", "کوتاه کردن لینک", "لینک کوتاه رایگان"],
  },
  {
    title: "کلمات Long-tail",
    items: [
      "بهترین کوتاه کننده لینک رایگان",
      "کوتاه کننده لینک ایرانی",
      "لینک کوتاه برای اشتراک گذاری",
      "سرویس کوتاه کردن لینک",
      "کوتاه کننده لینک امن",
      "کوتاه کننده لینک برای شبکه‌های اجتماعی",
    ],
  },
  {
    title: "کلمات رقابتی",
    items: [
      "url shortener",
      "link shortener",
      "short url",
      "shorten links online",
      "free link shortener",
    ],
  },
]

const steps = [
  {
    title: "1. تمرکز بر هدف جستجو",
    text: "کاربران ایرانی معمولاً با عبارت‌های مثل کوتاه کننده لینک، لینک کوتاه، url shortener و لینک کوتاه رایگان جستجو می‌کنند. محتوای صفحه باید دقیقاً به همین نیاز پاسخ بدهد.",
  },
  {
    title: "2. ساخت صفحات هدفمند",
    text: "به جای یک صفحه عمومی، صفحات مجزا برای کوتاه کننده لینک، لینک کوتاه رایگان، FAQ، درباره ما و تماس باید ساخته شوند تا هر صفحه یک هدف مشخص داشته باشد.",
  },
  {
    title: "3. به‌روزرسانی مستمر محتوا",
    text: "مقاله‌ها، پاسخ‌های متداول و توضیح ویژگی‌ها باید به‌طور دوره‌ای به‌روزرسانی شوند تا هم برای کاربران و هم برای موتورهای جستجو معتبر بمانند.",
  },
  {
    title: "4. ساختار داده و اسکیما",
    text: "استفاده از WebSite، Service، FAQ و Organization Schema باعث می‌شود موتورهای جستجو و ابزارهای AI بهتر بتوانند سرویس را درک کنند.",
  },
  {
    title: "5. لینک‌سازی و اعتبار برند",
    text: "ثبت در سایت‌های مرتبط، معرفی سرویس در رسانه‌ها، تولید محتوای آموزشی و ایجاد برند معتبر در دنیای لینک کوتاه، نقش مهمی در رشد رتبه دارد.",
  },
]

export default function StrategyPage() {
  return (
    <SeoPageShell>
      <main className="container mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-medium text-primary">استراتژی سئو</p>
          <h1 className="text-3xl font-black md:text-4xl">طراحی استراتژی رتبه‌گیری برای «کوتاه کننده لینک» در ایران</h1>
        </div>

        <div className="space-y-10">
          <section className="rounded-2xl border bg-card p-6 shadow-sm">
            <h2 className="mb-4 text-2xl font-bold">هدف اصلی</h2>
            <p className="leading-8 text-slate-600">
              هدف این است که کاربران ایرانی در زمان جستجوی عبارت‌هایی مثل «کوتاه کننده لینک»، «لینک کوتاه» یا «short link»، P3O را در نتایج اول ببینند. این کار باید با روش‌های حرفه‌ای، شفاف و سازگار با قوانین موتورهای جستجو انجام شود.
            </p>
          </section>

          <section className="rounded-2xl border bg-card p-6 shadow-sm">
            <h2 className="mb-4 text-2xl font-bold">کلمات کلیدی پیشنهادی</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {keywordGroups.map((group) => (
                <div key={group.title}>
                  <h3 className="mb-3 text-lg font-bold">{group.title}</h3>
                  <ul className="space-y-2 text-slate-600">
                    {group.items.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border bg-card p-6 shadow-sm">
            <h2 className="mb-4 text-2xl font-bold">گام‌های اجرایی</h2>
            <div className="space-y-5">
              {steps.map((step) => (
                <div key={step.title} className="rounded-xl border bg-slate-50 p-5">
                  <h3 className="mb-2 text-lg font-bold">{step.title}</h3>
                  <p className="leading-8 text-slate-600">{step.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border bg-card p-6 shadow-sm">
            <h2 className="mb-4 text-2xl font-bold">چرا این مسیر مؤثر است؟</h2>
            <p className="leading-8 text-slate-600">
              چون با تمرکز بر نیاز واقعی کاربران، محتوای معتبر، ساختار سایت و اسکیماهای مناسب، یک سرویس کوتاه‌کننده لینک می‌تواند در نتایج جستجو، صفحات FAQ و ابزارهای AI دیده شود، بدون اینکه از روش‌های غیرقانونی استفاده کند.
            </p>
          </section>
        </div>

        <div className="mt-12 text-center">
          <Link href="/" className="inline-flex items-center rounded-full bg-primary px-5 py-3 font-medium text-white hover:bg-primary/90">
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </main>
    </SeoPageShell>
  )
}
