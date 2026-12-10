"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted) {
    return (
      <div className="h-9 w-9 rounded-lg border border-brand-navy-200 bg-white/80 dark:border-brand-navy-700 dark:bg-brand-navy-900/80" />
    )
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label="تغییر تم"
      className="h-9 w-9 rounded-lg border border-brand-navy-200 bg-white/80 backdrop-blur-sm text-brand-navy-600
        hover:border-brand-blue-400 hover:text-brand-blue-600
        dark:border-brand-navy-700 dark:bg-brand-navy-900/80 dark:text-brand-navy-200
        dark:hover:border-brand-blue-500 dark:hover:text-brand-blue-400
        transition-all flex items-center justify-center"
    >
      {theme === "dark" ? (
        <Sun className="h-4 w-4" strokeWidth={2} />
      ) : (
        <Moon className="h-4 w-4" strokeWidth={2} />
      )}
    </button>
  )
}
