import type { Metadata } from "next"
import Link from "next/link"
import { SeoPageShell } from "@/components/seo-page-shell"

export const metadata: Metadata = {
  title: "نقشه محتوایی 90 روزه برای رشد رتبه و برند P3O",
  description:
    "برنامه 90 روزه برای افزایش رتبه و رشد برند P3O، با تمرکز بر سئو، محتوای هدفمند و شبکه‌های اجتماعی.",
  alternates: {
    canonical: "https://p3o.ir/90-day-content-plan",
  },
}

const plan = [
  {
    phase: "ماه اول",
    title: "پایه‌گذاری و ساختار SEO",
    items: [
      "ایجاد و بهینه‌سازی صفحات کوتاه کننده لینک، faq، درباره ما و تماس",
      "افزایش محتوای هدفمند با کلمات کلیدی اصلی و long-tail",
      "تنظیم اسکیما و بهبود metadata",
      "ثبت لینک‌های داخلی و بهینه‌سازی ناوبری سایت",
    ],
  },
  {
    phase: "ماه دوم",
    title: "تولید محتوای آموزشی و برندینگ",
    items: [
      "انتشار مقاله‌های آموزشی درباره کاربردهای کوتاه‌کننده لینک",
      "تولید محتوای شبکه‌های اجتماعی با تمرکز بر نیازهای واقعی کاربران",
      "اولویت‌بندی محتوای مرتبط با کوتاه کننده لینک رایگان",
      "تقویت برند با پیام‌های ساده و قابل‌درک",
    ],
  },
  {
    phase: "ماه سوم",
    title: "افزایش اعتبار و جذب ترافیک",
    items: [
      "ثبت لینک در سایت‌ها و پلتفرم‌های مرتبط",
      "حمایت از محتوای برند و خبررسانی در شبکه‌های اجتماعی",
      "تکرار محتوای ارزشمند در قالب‌های مختلف",
      "بررسی رفتار کاربران و بهبود صفحات پرجستجو",
    ],
  },
]

export default function ContentPlanPage() {
  return (
    <SeoPageShell>
      <main className="mx-auto max-w-5xl px-4 py-12 md:py-16">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-medium text-primary">نقشه محتوایی 90 روزه</p>
          <h1 className="text-3xl font-black md:text-5xl">برنامه رشد رتبه و برند P3O</h1>
        </div>

        <div className="space-y-6">
          {plan.map((phase) => (
            <section key={phase.phase} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="mb-2 text-sm font-medium text-primary">{phase.phase}</p>
              <h2 className="mb-4 text-2xl font-bold">{phase.title}</h2>
              <ul className="space-y-3 text-slate-700">
                {phase.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="mb-4 text-2xl font-bold">هدف اصلی</h2>
          <p className="leading-8 text-slate-700">
            در 90 روز آینده، تمرکز بر رشد ترافیک هدفمند، افزایش اعتبار برند، بهبود صفحات SEO و توسعه محتوای مرتبط با کوتاه کننده لینک در ایران است. این مسیر به‌صورت سازگار با قوانین موتورهای جستجو و مبتنی بر نیاز واقعی کاربران پیش می‌رود.
          </p>
        </div>

        <div className="mt-10 text-center">
          <Link href="/seo-article" className="inline-flex items-center rounded-full bg-primary px-6 py-3 font-medium text-white shadow-sm transition hover:bg-primary/90">
            مطالعه مقاله SEO
          </Link>
        </div>
      </main>
    </SeoPageShell>
  )
}
