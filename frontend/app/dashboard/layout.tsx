"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { NewDashboardSidebar } from "@/components/dashboard/new-sidebar"
import { NewDashboardHeader } from "@/components/dashboard/new-header"

function LoadingScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-navy-50 dark:bg-brand-navy-950">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-brand-navy-200 border-t-brand-blue-500" />
        <p className="text-xs text-brand-navy-400">در حال بارگذاری...</p>
      </div>
    </div>
  )
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
      if (!isAuthenticated) {
        router.push("/")
      }
    }, 400)
    return () => clearTimeout(timer)
  }, [isAuthenticated, router])

  useEffect(() => {
    if (isAuthenticated && !isLoading) {
      const pendingLink = localStorage.getItem("pendingLink")
      if (pendingLink) {
        localStorage.removeItem("pendingLink")
        const event = new CustomEvent("showShortenDialog", { detail: { url: pendingLink } })
        window.dispatchEvent(event)
      }
    }
  }, [isAuthenticated, isLoading])

  if (isLoading) return <LoadingScreen />
  if (!isAuthenticated) return null

  return (
    <div dir="rtl" className="flex min-h-screen bg-brand-navy-50 dark:bg-brand-navy-950">
      <NewDashboardSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <NewDashboardHeader />
        <main className="flex-1 p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
