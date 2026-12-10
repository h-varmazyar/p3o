"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Link2 } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

interface LandingHeaderProps {
  isLoggedIn: boolean
  onLogin: () => void
  onSignUp: () => void
  onLogout: () => void
}

export function LandingHeader({ isLoggedIn, onLogin, onSignUp, onLogout }: LandingHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const navLinks = [
    { label: "ویژگی‌ها", href: "#features" },
    { label: "قیمت‌گذاری", href: "#pricing" },
    { label: "درباره ما", href: "/about" },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-brand-navy-100/60 bg-landing-bg-dark/95 backdrop-blur-md dark:border-brand-navy-800/60">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-blue-600 text-white">
            <Link2 className="h-5 w-5" strokeWidth={2.5} />
          </div>
          <span className="text-lg font-bold tracking-tight text-white">P3O</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm text-white/70 transition-colors hover:bg-white/8 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          {isLoggedIn ? (
            <>
              <Link
                href="/dashboard"
                className="rounded-xl bg-brand-blue-600 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-brand-blue-700 active:scale-[0.98] dark:bg-brand-blue-500 dark:shadow-glow dark:hover:bg-brand-blue-400"
              >
                داشبورد
              </Link>
              <button
                onClick={onLogout}
                className="rounded-xl border border-white/20 px-4 py-2 text-sm font-medium text-white/80 transition-all hover:border-white/40 hover:text-white"
              >
                خروج
              </button>
            </>
          ) : (
            <>
              <button
                onClick={onLogin}
                className="rounded-xl border border-white/20 px-4 py-2 text-sm font-medium text-white/80 transition-all hover:border-white/40 hover:text-white"
              >
                ورود
              </button>
              <button
                onClick={onSignUp}
                className="rounded-xl bg-brand-blue-600 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-brand-blue-700 active:scale-[0.98]"
              >
                ثبت نام رایگان
              </button>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg border border-white/20 p-2 text-white/80"
            aria-label="منو"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-landing-bg-dark px-4 pb-4 pt-3 md:hidden">
          <nav className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex rounded-lg px-3 py-2.5 text-sm text-white/70 hover:bg-white/8 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-3">
            {isLoggedIn ? (
              <>
                <Link
                  href="/dashboard"
                  className="rounded-xl bg-brand-blue-600 px-4 py-2.5 text-center text-sm font-medium text-white"
                >
                  داشبورد
                </Link>
                <button
                  onClick={onLogout}
                  className="rounded-xl border border-white/20 px-4 py-2.5 text-center text-sm font-medium text-white/80"
                >
                  خروج
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => { onLogin(); setMobileOpen(false) }}
                  className="rounded-xl border border-white/20 px-4 py-2.5 text-center text-sm font-medium text-white/80"
                >
                  ورود
                </button>
                <button
                  onClick={() => { onSignUp(); setMobileOpen(false) }}
                  className="rounded-xl bg-brand-blue-600 px-4 py-2.5 text-center text-sm font-medium text-white"
                >
                  ثبت نام رایگان
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
