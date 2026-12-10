import Link from "next/link"
import { LinkIcon } from "lucide-react"

export function Footer() {
  return (
    <footer className="mt-8 border-t border-[#B1BFE2] bg-white text-[#1C1C1A]/80">
      <div className="container mx-auto max-w-6xl px-4 py-12 md:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#16336F] text-white shadow-lg shadow-[#16336F]/25">
                <LinkIcon className="h-5 w-5" />
              </div>
              <span className="text-xl font-black text-[#1C1C1A]">p3o.ir</span>
            </Link>
            <p className="max-w-xs text-sm leading-7 text-[#1C1C1A]/60">
              پلتفرم کوتاه‌کننده لینک سریع، امن و حرفه‌ای برای اشتراک‌گذاری در شبکه‌های اجتماعی و پیام‌رسان‌ها.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold text-[#1C1C1A]">محصول</h3>
            <ul className="space-y-2.5 text-sm text-[#1C1C1A]/60">
              <li><Link href="/features" className="hover:text-[#16336F]">ویژگی‌ها</Link></li>
              <li><Link href="/short-link" className="hover:text-[#16336F]">کوتاه کننده لینک</Link></li>
              <li><Link href="/faq" className="hover:text-[#16336F]">سوالات متداول</Link></li>
              <li><Link href="/contact" className="hover:text-[#16336F]">تماس با ما</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold text-[#1C1C1A]">شرکت</h3>
            <ul className="space-y-2.5 text-sm text-[#1C1C1A]/60">
              <li><Link href="/about" className="hover:text-[#16336F]">درباره ما</Link></li>
              <li><Link href="/strategy" className="hover:text-[#16336F]">استراتژی SEO</Link></li>
              <li><Link href="/seo-article" className="hover:text-[#16336F]">مقاله SEO</Link></li>
              <li><Link href="/social-content" className="hover:text-[#16336F]">محتوای شبکه‌های اجتماعی</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold text-[#1C1C1A]">قانونی</h3>
            <ul className="space-y-2.5 text-sm text-[#1C1C1A]/60">
              <li><Link href="/faq" className="hover:text-[#16336F]">شرایط استفاده</Link></li>
              <li><Link href="/contact" className="hover:text-[#16336F]">حریم خصوصی</Link></li>
              <li><Link href="/contact" className="hover:text-[#16336F]">سیاست کوکی‌ها</Link></li>
              <li><Link href="/contact" className="hover:text-[#16336F]">پشتیبانی</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#B1BFE2] pt-6 text-center text-sm text-[#1C1C1A]/50 md:text-right">
          &copy; {new Date().getFullYear()} p3o.ir. تمامی حقوق محفوظ است.
        </div>
      </div>
    </footer>
  )
}
