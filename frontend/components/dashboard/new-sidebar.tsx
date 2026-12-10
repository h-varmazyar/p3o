"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Link2,
  BarChart3,
  Settings,
  User,
  LogOut,
  Plus,
  Menu,
  X,
} from "lucide-react"
import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { ShortenLinkDialog } from "./shorten-link-dialog"

const navItems = [
  { label: "داشبورد", href: "/dashboard", icon: LayoutDashboard },
  { label: "لینک‌های من", href: "/dashboard/links", icon: Link2 },
  { label: "آمار", href: "/dashboard/statistics", icon: BarChart3 },
  { label: "پروفایل", href: "/dashboard/profile", icon: User },
  { label: "تنظیمات", href: "/dashboard/settings", icon: Settings },
]

export function NewDashboardSidebar() {
  const pathname = usePathname()
  const { logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [dialogInitialUrl, setDialogInitialUrl] = useState("")

  useEffect(() => {
    const handler = (e: CustomEvent) => {
      setDialogInitialUrl(e.detail?.url || "")
      setIsDialogOpen(true)
    }
    window.addEventListener("showShortenDialog", handler as EventListener)
    return () => window.removeEventListener("showShortenDialog", handler as EventListener)
  }, [])

  const isActive = (href: string) =>
    href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(href)

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-brand-navy-100 px-5 dark:border-brand-navy-800">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-blue-600 text-white dark:bg-brand-blue-500">
          <Link2 className="h-4 w-4" strokeWidth={2.5} />
        </div>
        <span className="text-base font-bold text-brand-navy-800 dark:text-white">P3O</span>
      </div>

      {/* New link button */}
      <div className="p-4">
        <button
          onClick={() => { setDialogInitialUrl(""); setIsDialogOpen(true) }}
          className="btn-action-primary w-full"
        >
          <Plus className="h-4 w-4" />
          لینک جدید
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-0.5 px-3">
        {navItems.map((item) => {
          const active = isActive(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-brand-blue-50 text-brand-blue-700 dark:bg-brand-blue-950/50 dark:text-brand-blue-300"
                  : "text-brand-navy-600 hover:bg-brand-navy-50 hover:text-brand-navy-900 dark:text-brand-navy-300 dark:hover:bg-brand-navy-800 dark:hover:text-white"
              }`}
            >
              <item.icon className={`h-4 w-4 ${active ? "" : "opacity-70"}`} strokeWidth={2} />
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-brand-navy-100 p-3 dark:border-brand-navy-800">
        <button
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"
        >
          <LogOut className="h-4 w-4" strokeWidth={2} />
          خروج از حساب
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile header bar */}
      <div className="flex h-14 items-center justify-between border-b border-brand-navy-100 bg-white px-4 dark:border-brand-navy-800 dark:bg-brand-navy-900 md:hidden">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-blue-600 text-white">
            <Link2 className="h-3.5 w-3.5" strokeWidth={2.5} />
          </div>
          <span className="text-sm font-bold text-brand-navy-800 dark:text-white">P3O</span>
        </Link>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg border border-brand-navy-200 p-2 text-brand-navy-600 dark:border-brand-navy-700 dark:text-brand-navy-300"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-l border-brand-navy-100 bg-white dark:border-brand-navy-800 dark:bg-brand-navy-900 md:flex">
        <SidebarContent />
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden" onClick={() => setMobileOpen(false)}>
          <div className="absolute inset-0 bg-brand-navy-950/50 backdrop-blur-sm" />
          <aside
            className="absolute right-0 top-0 h-full w-64 border-l border-brand-navy-100 bg-white dark:border-brand-navy-800 dark:bg-brand-navy-900"
            onClick={(e) => e.stopPropagation()}
          >
            <SidebarContent />
          </aside>
        </div>
      )}

      <ShortenLinkDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        initialUrl={dialogInitialUrl}
      />
    </>
  )
}
