"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    q: "کوتاه کننده لینک چیست؟",
    a: "کوتاه‌کننده لینک ابزاری است که URLهای طولانی را به آدرس‌های کوتاه‌تر تبدیل می‌کند تا اشتراک‌گذاری آن‌ها آسان‌تر شود.",
  },
  {
    q: "آیا P3O رایگان است؟",
    a: "بله، طرح رایگان P3O امکان کوتاه‌سازی تا ۵۰ لینک در ماه را بدون هیچ هزینه‌ای فراهم می‌کند.",
  },
  {
    q: "آیا لینک‌های کوتاه شده منقضی می‌شوند؟",
    a: "در طرح رایگان لینک‌ها تا ۶ ماه فعال هستند. در طرح‌های پولی لینک‌ها دائمی هستند.",
  },
  {
    q: "چه آماری می‌توانم ببینم؟",
    a: "تعداد کلیک، نوع دستگاه، مرورگر، موقعیت جغرافیایی، منبع ترافیک و روند زمانی بازدیدها.",
  },
  {
    q: "آیا می‌توانم آدرس دلخواه انتخاب کنم؟",
    a: "بله، در طرح حرفه‌ای می‌توانید انتهای لینک کوتاه را سفارشی کنید؛ مثلاً p3o.ir/نام-شما.",
  },
  {
    q: "API در دسترس است؟",
    a: "بله، در طرح حرفه‌ای و سازمانی دسترسی به API کامل برای ادغام با سایر سرویس‌ها فراهم است.",
  },
]

export function LandingFaq() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="bg-landing-bg-light px-4 py-20 dark:bg-brand-navy-950">
      <div className="mx-auto max-w-2xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold tracking-wide text-landing-accent">سوالات متداول</p>
          <h2 className="text-2xl font-bold tracking-tight text-landing-text-primary dark:text-white sm:text-3xl">
            جواب سوالات شما اینجاست
          </h2>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl border border-landing-border bg-white transition-all dark:border-brand-navy-800 dark:bg-brand-navy-900"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-right"
                aria-expanded={open === i}
              >
                <span className="text-sm font-medium text-landing-text-primary dark:text-white">{faq.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-brand-navy-400 transition-transform duration-200 ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              {open === i && (
                <div className="border-t border-landing-border px-5 pb-4 pt-3 dark:border-brand-navy-800">
                  <p className="text-sm leading-relaxed text-landing-text-body dark:text-brand-navy-400">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
