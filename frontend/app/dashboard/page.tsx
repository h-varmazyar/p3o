import { OverviewKpis } from "@/components/dashboard/overview-kpis"
import { OverviewChart } from "@/components/dashboard/overview-chart"
import { OverviewRecentLinks } from "@/components/dashboard/overview-recent-links"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "داشبورد | P3O",
  description: "مدیریت لینک‌های کوتاه شده",
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-xl font-bold text-brand-navy-800 dark:text-white">داشبورد</h1>
        <p className="mt-0.5 text-sm text-brand-navy-500 dark:text-brand-navy-400">
          خلاصه‌ای از عملکرد لینک‌های شما
        </p>
      </div>

      {/* KPIs */}
      <OverviewKpis />

      {/* Chart */}
      <OverviewChart />

      {/* Recent links */}
      <OverviewRecentLinks />
    </div>
  )
}
