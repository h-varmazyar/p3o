"use client"

import { Search, Bell } from "lucide-react"
import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { ThemeToggle } from "@/components/theme-toggle"
import Link from "next/link"

export function NewDashboardHeader() {
  const { user, logout } = useAuth()
  const [search, setSearch] = useState("")
  const [profileOpen, setProfileOpen] = useState(false)

  const initials = () => {
    if (!user?.name) return "ک"
    const parts = user.name.trim().split(" ")
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`
    return parts[0].substring(0, 2)
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-brand-navy-100 bg-white/80 px-4 backdrop-blur-md dark:border-brand-navy-800 dark:bg-brand-navy-950/80 md:px-6">
      {/* Search */}
      <div className="hidden flex-1 max-w-xs md:block">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-navy-400" strokeWidth={2} />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="جستجوی لینک..."
            className="w-full rounded-xl border border-brand-navy-200 bg-brand-navy-50 py-2 pr-9 pl-4 text-sm text-brand-navy-800 outline-none transition-all placeholder:text-brand-navy-300 focus:border-brand-blue-500 focus:bg-white focus:ring-2 focus:ring-brand-blue-500/20 dark:border-brand-navy-700 dark:bg-brand-navy-900 dark:text-brand-navy-50 dark:placeholder:text-brand-navy-500 dark:focus:border-brand-blue-400 dark:focus:bg-brand-navy-900"
          />
        </div>
      </div>

      <div className="flex flex-1 items-center justify-end gap-2">
        {/* Notifications */}
        <div className="relative">
          <button className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-brand-navy-200 bg-white text-brand-navy-600 transition-colors hover:border-brand-blue-400 hover:text-brand-blue-600 dark:border-brand-navy-700 dark:bg-brand-navy-900/80 dark:text-brand-navy-200">
            <Bell className="h-4 w-4" strokeWidth={2} />
            <span className="absolute -left-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-brand-blue-600 text-[9px] font-bold text-white dark:bg-brand-blue-500">
              3
            </span>
          </button>
        </div>

        {/* Theme toggle */}
        <ThemeToggle />

        {/* Avatar/Profile */}
        <div className="relative">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-blue-100 text-sm font-semibold text-brand-blue-700 transition-colors hover:bg-brand-blue-200 dark:bg-brand-blue-950/50 dark:text-brand-blue-300 dark:hover:bg-brand-blue-950"
          >
            {initials()}
          </button>

          {profileOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
              <div className="absolute left-0 top-11 z-50 w-48 overflow-hidden rounded-xl border border-brand-navy-100 bg-white shadow-card dark:border-brand-navy-800 dark:bg-brand-navy-900 dark:shadow-card-dark">
                <div className="border-b border-brand-navy-100 px-4 py-3 dark:border-brand-navy-800">
                  <p className="text-sm font-medium text-brand-navy-800 dark:text-white">{user?.name || "کاربر"}</p>
                  {user?.email && (
                    <p dir="ltr" className="truncate text-xs text-brand-navy-400">{user.email}</p>
                  )}
                </div>
                <div className="p-1">
                  <Link
                    href="/dashboard/profile"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center rounded-lg px-3 py-2 text-sm text-brand-navy-700 hover:bg-brand-navy-50 dark:text-brand-navy-200 dark:hover:bg-brand-navy-800"
                  >
                    پروفایل
                  </Link>
                  <Link
                    href="/dashboard/settings"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center rounded-lg px-3 py-2 text-sm text-brand-navy-700 hover:bg-brand-navy-50 dark:text-brand-navy-200 dark:hover:bg-brand-navy-800"
                  >
                    تنظیمات
                  </Link>
                  <div className="my-1 border-t border-brand-navy-100 dark:border-brand-navy-800" />
                  <button
                    onClick={() => { setProfileOpen(false); logout() }}
                    className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"
                  >
                    خروج
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
