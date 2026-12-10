"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, LinkIcon } from "lucide-react"

interface HeaderProps {
  isLoggedIn: boolean
  onLogin: () => void
  onSignUp: () => void
  onLogout: () => void
}

export function Header({ isLoggedIn, onLogin, onSignUp, onLogout }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-[#B1BFE2] transition-all duration-300 ${
        scrolled ? "bg-[#F0EEDF]/90 shadow-[0_4px_20px_rgba(0,0,0,0.06)] backdrop-blur-xl" : "bg-[#F0EEDF]/80 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4 py-3.5">
        <div className="flex items-center justify-between gap-4">
          <Link href="https://p3o.ir" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#16336F] text-white shadow-[0_10px_25px_rgba(22,51,111,0.35)]">
              <LinkIcon className="h-5 w-5" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-lg font-black tracking-tight text-[#1C1C1A]">p3o.ir</span>
              <span className="text-[10px] font-medium text-[#1C1C1A]/60">short link platform</span>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <Link href="/about" className="text-sm font-semibold text-[#1C1C1A]/80 hover:text-[#16336F]">
              درباره ما
            </Link>
            <Link href="/features" className="text-sm font-semibold text-[#1C1C1A]/80 hover:text-[#16336F]">
              ویژگی‌ها
            </Link>
            <Link href="/short-link" className="text-sm font-semibold text-[#1C1C1A]/80 hover:text-[#16336F]">
              کوتاه کننده لینک
            </Link>
            <Link href="/faq" className="text-sm font-semibold text-[#1C1C1A]/80 hover:text-[#16336F]">
              سوالات متداول
            </Link>
            <Link href="/contact" className="text-sm font-semibold text-[#1C1C1A]/80 hover:text-[#16336F]">
              تماس
            </Link>

            {isLoggedIn ? (
              <div className="flex items-center gap-3">
                <Link href="/dashboard" className="text-sm font-semibold text-[#1C1C1A]/80 hover:text-[#16336F]">
                  داشبورد
                </Link>
                <Button variant="outline" size="sm" onClick={onLogout} className="border-[#B1BFE2] text-[#16336F] hover:bg-[#16336F]/5">
                  خروج
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" onClick={onLogin} className="border-[#B1BFE2] text-[#16336F] hover:bg-[#16336F]/5">
                  ورود
                </Button>
                <Button size="sm" onClick={onSignUp} className="bg-[#16336F] hover:bg-[#142d5e]">
                  ثبت نام
                </Button>
              </div>
            )}
          </nav>

          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#B1BFE2] bg-white text-[#1C1C1A] shadow-sm md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="mt-4 flex flex-col gap-3 border-t border-[#B1BFE2] pt-4 md:hidden">
            <Link href="/about" className="text-sm font-semibold text-[#1C1C1A]/80 hover:text-[#16336F]">
              درباره ما
            </Link>
            <Link href="/features" className="text-sm font-semibold text-[#1C1C1A]/80 hover:text-[#16336F]">
              ویژگی‌ها
            </Link>
            <Link href="/short-link" className="text-sm font-semibold text-[#1C1C1A]/80 hover:text-[#16336F]">
              کوتاه کننده لینک
            </Link>
            <Link href="/faq" className="text-sm font-semibold text-[#1C1C1A]/80 hover:text-[#16336F]">
              سوالات متداول
            </Link>
            <Link href="/contact" className="text-sm font-semibold text-[#1C1C1A]/80 hover:text-[#16336F]">
              تماس
            </Link>

            {isLoggedIn ? (
              <>
                <Link href="/dashboard" className="text-sm font-semibold text-[#1C1C1A]/80 hover:text-[#16336F]">
                  داشبورد
                </Link>
                <Button variant="outline" onClick={onLogout} className="w-full border-[#B1BFE2] text-[#16336F] hover:bg-[#16336F]/5">
                  خروج
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" onClick={onLogin} className="w-full border-[#B1BFE2] text-[#16336F] hover:bg-[#16336F]/5">
                  ورود
                </Button>
                <Button onClick={onSignUp} className="w-full bg-[#16336F] hover:bg-[#142d5e]">
                  ثبت نام
                </Button>
              </>
            )}
          </nav>
        )}
      </div>
    </header>
  )
}
