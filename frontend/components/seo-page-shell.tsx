import Link from "next/link"

export function SeoPageShell({ children }: { children: React.ReactNode }) {
  return (
    <div dir="rtl" className="min-h-screen bg-white text-right text-slate-800">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-lg font-black text-white">P</span>
            <span className="text-xl font-black text-slate-900">P3O</span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex">
            <Link href="/" className="transition hover:text-primary">صفحه اصلی</Link>
            <Link href="/short-link" className="transition hover:text-primary">کوتاه کننده لینک</Link>
            <Link href="/features" className="transition hover:text-primary">ویژگی‌ها</Link>
            <Link href="/faq" className="transition hover:text-primary">FAQ</Link>
            <Link href="/about" className="transition hover:text-primary">درباره ما</Link>
            <Link href="/contact" className="transition hover:text-primary">تماس</Link>
          </nav>

          <Link href="/" className="inline-flex items-center rounded-full bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90">
            شروع سریع
          </Link>
        </div>
      </header>

      {children}

      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3 md:px-6">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-sm font-black text-white">P</span>
              <span className="text-xl font-black text-slate-900">P3O</span>
            </div>
            <p className="text-sm leading-7 text-slate-600">کوتاه کننده لینک رایگان و سریع برای اشتراک‌گذاری لینک‌های طولانی.</p>
          </div>

          <div>
            <h3 className="mb-3 text-base font-bold text-slate-900">پیوندها</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><Link href="/short-link">کوتاه کننده لینک</Link></li>
              <li><Link href="/features">ویژگی‌ها</Link></li>
              <li><Link href="/faq">سوالات متداول</Link></li>
              <li><Link href="/about">درباره ما</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-base font-bold text-slate-900">منابع</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><Link href="/seo-article">مقاله SEO</Link></li>
              <li><Link href="/social-content">محتوای شبکه‌های اجتماعی</Link></li>
              <li><Link href="/90-day-content-plan">برنامه ۹۰ روزه</Link></li>
              <li><Link href="/contact">تماس با ما</Link></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  )
}
