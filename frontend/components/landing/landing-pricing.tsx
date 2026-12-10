import { Check } from "lucide-react"

const plans = [
  {
    name: "رایگان",
    price: "۰",
    period: "همیشه رایگان",
    description: "برای شروع و استفاده شخصی",
    cta: "شروع رایگان",
    ctaStyle: "border border-landing-border bg-white text-landing-text-primary hover:border-brand-blue-300 dark:border-brand-navy-700 dark:bg-brand-navy-900 dark:text-white",
    features: [
      "۵۰ لینک در ماه",
      "آمار پایه",
      "کد QR",
      "پشتیبانی ایمیل",
    ],
    highlight: false,
  },
  {
    name: "حرفه‌ای",
    price: "۴۹,۰۰۰",
    period: "تومان / ماه",
    description: "برای کسب‌وکارها و تیم‌های کوچک",
    cta: "شروع ۱۴ روز رایگان",
    ctaStyle: "bg-brand-blue-600 text-white hover:bg-brand-blue-700 dark:bg-brand-blue-500 dark:shadow-glow dark:hover:bg-brand-blue-400",
    features: [
      "لینک نامحدود",
      "آمار پیشرفته",
      "لینک سفارشی",
      "گزارش دوره‌ای",
      "API دسترسی",
      "پشتیبانی اولویت‌دار",
    ],
    highlight: true,
  },
  {
    name: "سازمانی",
    price: "تماس بگیرید",
    period: "",
    description: "برای سازمان‌های بزرگ",
    cta: "تماس با ما",
    ctaStyle: "border border-landing-border bg-white text-landing-text-primary hover:border-brand-blue-300 dark:border-brand-navy-700 dark:bg-brand-navy-900 dark:text-white",
    features: [
      "همه امکانات حرفه‌ای",
      "دامنه اختصاصی",
      "SSO / SAML",
      "SLA اختصاصی",
      "مدیریت تیم",
      "پشتیبانی ۲۴/۷",
    ],
    highlight: false,
  },
]

export function LandingPricing() {
  return (
    <section id="pricing" className="bg-landing-bg-dark px-4 py-20">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold tracking-wide text-landing-accent">قیمت‌گذاری</p>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            ساده، شفاف، بدون هزینه پنهان
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/50">
            با طرح رایگان شروع کنید و هر زمان که آماده شدید ارتقا دهید.
          </p>
        </div>

        {/* Plans */}
        <div className="grid gap-5 sm:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl p-6 transition-all ${
                plan.highlight
                  ? "border-2 border-brand-blue-500 bg-brand-blue-950/40 shadow-glow"
                  : "border border-white/10 bg-white/5"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-brand-blue-500 px-3 py-1 text-[11px] font-semibold text-white">
                    پیشنهادی
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="mb-1 text-sm font-semibold text-white/70">{plan.name}</h3>
                <div className="mb-1 flex items-end gap-1.5">
                  <span className="text-2xl font-bold tabular-nums text-white sm:text-3xl">{plan.price}</span>
                  {plan.period && (
                    <span className="mb-0.5 text-xs text-white/40">{plan.period}</span>
                  )}
                </div>
                <p className="text-xs text-white/45">{plan.description}</p>
              </div>

              <ul className="mb-8 flex-1 space-y-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-white/75">
                    <Check className="h-4 w-4 shrink-0 text-landing-accent" strokeWidth={2.5} />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full rounded-xl px-4 py-2.5 text-sm font-medium transition-all active:scale-[0.98] ${plan.ctaStyle}`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
