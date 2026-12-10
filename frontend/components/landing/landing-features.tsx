import { BarChart3, Zap, Shield, Globe, Link2, QrCode } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "کوتاه‌سازی فوری",
    description: "در کمتر از یک ثانیه لینک‌های طولانی را به آدرس‌های کوتاه تبدیل کنید.",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  {
    icon: BarChart3,
    title: "آمار دقیق",
    description: "تعداد کلیک، دستگاه بازدیدکننده، موقعیت جغرافیایی و بیشتر را ردیابی کنید.",
    color: "text-brand-blue-400",
    bg: "bg-brand-blue-500/10",
  },
  {
    icon: Shield,
    title: "امنیت بالا",
    description: "لینک‌های شما با پروتکل HTTPS ایمن هستند و از دسترسی غیرمجاز محافظت می‌شوند.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    icon: Globe,
    title: "دسترسی جهانی",
    description: "سرورهای توزیع‌شده سرعت باز شدن لینک‌ها را در سراسر جهان تضمین می‌کنند.",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
  },
  {
    icon: Link2,
    title: "لینک سفارشی",
    description: "آدرس دلخواه خود را انتخاب کنید و برند خود را در لینک‌هایتان نمایش دهید.",
    color: "text-sky-400",
    bg: "bg-sky-500/10",
  },
  {
    icon: QrCode,
    title: "کد QR خودکار",
    description: "برای هر لینک کوتاه، کد QR اختصاصی آماده دانلود و استفاده دریافت کنید.",
    color: "text-orange-400",
    bg: "bg-orange-500/10",
  },
]

export function LandingFeatures() {
  return (
    <section id="features" className="bg-landing-bg-light px-4 py-20 dark:bg-brand-navy-950">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold tracking-wide text-landing-accent">ویژگی‌ها</p>
          <h2 className="text-2xl font-bold tracking-tight text-landing-text-primary dark:text-white sm:text-3xl">
            همه چیزی که برای مدیریت لینک‌ها نیاز دارید
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-landing-text-body dark:text-brand-navy-400">
            P3O ابزارهای حرفه‌ای برای کوتاه‌سازی، ردیابی و مدیریت لینک‌های شما فراهم می‌کند.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-xl border border-landing-border bg-white p-6 transition-all duration-200 hover:border-brand-blue-200 hover:shadow-card dark:border-brand-navy-800 dark:bg-brand-navy-900 dark:hover:border-brand-navy-700"
            >
              <div className={`mb-4 inline-flex rounded-lg p-2.5 ${feature.bg}`}>
                <feature.icon className={`h-5 w-5 ${feature.color}`} strokeWidth={2} />
              </div>
              <h3 className="mb-2 text-sm font-semibold text-landing-text-primary dark:text-white">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-landing-text-body dark:text-brand-navy-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
