"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Link2, BarChart3, Settings, User, LogOut, Menu, X, Plus, LinkIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { ShortenLinkDialog } from "./shorten-link-dialog"

export function DashboardSidebar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const { logout } = useAuth()

  // Listen for the custom event to show the shorten dialog
  useEffect(() => {
    const handleShowShortenDialog = (event: CustomEvent) => {
      console.log("Received showShortenDialog event:", event.detail)
      setIsDialogOpen(true)
      // If there's a URL in the event detail, we can pass it to the dialog
      if (event.detail?.url) {
        // We need to store this URL to pass it to the dialog
        localStorage.setItem("shortenDialogInitialUrl", event.detail.url)
      }
    }

    // Add event listener
    window.addEventListener("showShortenDialog", handleShowShortenDialog as EventListener)

    // Clean up
    return () => {
      window.removeEventListener("showShortenDialog", handleShowShortenDialog as EventListener)
    }
  }, [])

  const isActive = (path: string) => {
    if (path === "/dashboard") {
      return pathname === "/dashboard"
    }
    return pathname === path || pathname.startsWith(`${path}/`)
  }

  const navItems = [
    {
      name: "داشبورد",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "لینک‌های من",
      href: "/dashboard/links",
      icon: Link2,
    },
    {
      name: "آمار",
      href: "/dashboard/statistics",
      icon: BarChart3,
    },
    {
      name: "پروفایل",
      href: "/dashboard/profile",
      icon: User,
    },
    {
      name: "تنظیمات",
      href: "/dashboard/settings",
      icon: Settings,
    },
  ]

  return (
    <>
      <div className="md:hidden fixed top-0 right-0 z-50 w-full bg-background p-4 flex items-center justify-between border-b">
        <Link href="https://p3o.ir" className="flex items-center space-x-2 space-x-reverse">
          <div className="flex items-center justify-center bg-primary text-primary-foreground p-2 rounded-md h-10 w-10">
            <LinkIcon className="h-6 w-6" />
          </div>
          <span className="text-xl font-bold">p3o.ir</span>
        </Link>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "بستن منو" : "باز کردن منو"}
        >
          {mobileOpen ? <X /> : <Menu />}
        </Button>
      </div>

      <aside
        className={`
        fixed md:sticky top-0 right-0 z-40 h-screen 
        w-64 border-l bg-background transition-transform 
        md:translate-x-0 ${mobileOpen ? "translate-x-0" : "translate-x-full"}
        md:top-0 md:pt-0 pt-16
      `}
      >
        <div className="flex flex-col h-full p-4">
          <Link href="https://p3o.ir" className="hidden md:flex items-center mb-8 space-x-2 space-x-reverse">
            <div className="flex items-center justify-center bg-primary text-primary-foreground p-2 rounded-md h-12 w-12">
              <LinkIcon className="h-8 w-8" />
            </div>
            <span className="text-2xl font-bold">p3o.ir</span>
          </Link>

          <Button onClick={() => setIsDialogOpen(true)} className="mb-4 flex items-center gap-2">
            <Plus className="h-4 w-4" />
            <span>لینک جدید</span>
          </Button>

          <nav className="space-y-1 flex-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  flex items-center px-3 py-2 rounded-md text-sm font-medium
                  ${isActive(item.href) ? "bg-primary text-primary-foreground" : "hover:bg-muted"}
                `}
              >
                <item.icon className="h-5 w-5 ml-2" />
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="pt-4 border-t">
            <Button
              variant="ghost"
              className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50"
              onClick={logout}
            >
              <LogOut className="h-5 w-5 ml-2" />
              خروج
            </Button>
          </div>
        </div>
      </aside>

      <ShortenLinkDialog
        isOpen={isDialogOpen}
        onClose={() => {
          setIsDialogOpen(false)
          // Clear the stored URL when closing the dialog
          localStorage.removeItem("shortenDialogInitialUrl")
        }}
        initialUrl={localStorage.getItem("shortenDialogInitialUrl") || ""}
      />
    </>
  )
}
