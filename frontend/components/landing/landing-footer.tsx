import Link from "next/link"
import { Link2 } from "lucide-react"

export function LandingFooter() {
  return (
    <footer className="border-t border-white/8 bg-landing-bg-darker px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="mb-3 flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-blue-600 text-white">
                <Link2 className="h-4 w-4" strokeWidth={2.5} />
              </div>
              <span className="text-base font-bold text-white">P3O</span>
            </Link>
            <p className="text-xs leading-relaxed text-white/40">
              سرویس کوتاه‌کننده لینک رایگان و حرفه‌ای برای کاربران ایرانی.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-white/40">سرویس</h4>
            <ul className="space-y-2">
              {[
                { label: "ویژگی‌ها", href: "#features" },
                { label: "قیمت‌گذاری", href: "#pricing" },
                { label: "API", href: "/api-docs" },
              ].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-white/50 transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-white/40">شرکت</h4>
            <ul className="space-y-2">
              {[
                { label: "درباره ما", href: "/about" },
                { label: "تماس با ما", href: "/contact" },
                { label: "وبلاگ", href: "/blog" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/50 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-white/40">قانونی</h4>
            <ul className="space-y-2">
              {[
                { label: "حریم خصوصی", href: "/privacy" },
                { label: "شرایط استفاده", href: "/terms" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/50 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-6 sm:flex-row">
          <p className="text-xs text-white/30">© ۱۴۰۴ P3O — همه حقوق محفوظ است.</p>
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            <span className="text-xs text-white/30">تمام سرویس‌ها فعال هستند</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
