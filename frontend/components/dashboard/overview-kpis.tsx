"use client"

import { useEffect, useState } from "react"
import { Link2, Eye, TrendingUp, Users, ArrowUp, ArrowDown } from "lucide-react"
import { dashboardApi, type DashboardInfo } from "@/lib/api-services"

function KpiCard({
  title,
  value,
  icon: Icon,
  iconColor,
  iconBg,
  change,
  trend,
  loading,
}: {
  title: string
  value: string
  icon: React.ElementType
  iconColor: string
  iconBg: string
  change?: string
  trend?: string
  loading?: boolean
}) {
  if (loading) {
    return (
      <div className="rounded-xl border border-brand-navy-100 bg-white p-4 dark:border-brand-navy-800 dark:bg-brand-navy-900">
        <div className="mb-3 flex items-center justify-between">
          <div className="h-4 w-20 animate-pulse rounded-md bg-brand-navy-100 dark:bg-brand-navy-800" />
          <div className="h-9 w-9 animate-pulse rounded-lg bg-brand-navy-100 dark:bg-brand-navy-800" />
        </div>
        <div className="h-7 w-24 animate-pulse rounded-md bg-brand-navy-100 dark:bg-brand-navy-800" />
      </div>
    )
  }

  const isPositive = trend === "+"
  const isNegative = trend === "-"

  return (
    <div className="rounded-xl border border-brand-navy-100 bg-white p-4 shadow-card dark:border-brand-navy-800 dark:bg-brand-navy-900 dark:shadow-card-dark">
      <div className="mb-3 flex items-start justify-between">
        <p className="text-xs font-medium text-brand-navy-500 dark:text-brand-navy-400">{title}</p>
        <div className={`rounded-lg p-2 ${iconBg}`}>
          <Icon className={`h-4 w-4 ${iconColor}`} strokeWidth={2} />
        </div>
      </div>
      <div className="text-xl font-bold tabular-nums text-brand-navy-800 dark:text-white sm:text-2xl">
        {value}
      </div>
      {change && (
        <div className={`mt-1.5 flex items-center gap-1 text-xs ${isPositive ? "text-emerald-600 dark:text-emerald-400" : isNegative ? "text-red-600 dark:text-red-400" : "text-brand-navy-400"}`}>
          {isPositive && <ArrowUp className="h-3 w-3" />}
          {isNegative && <ArrowDown className="h-3 w-3" />}
          <span>{change}</span>
        </div>
      )}
    </div>
  )
}

export function OverviewKpis() {
  const [data, setData] = useState<DashboardInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    dashboardApi.getDashboardInfo()
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
        خطا در دریافت اطلاعات: {error}
      </div>
    )
  }

  const kpis = [
    {
      title: "کل لینک‌ها",
      value: data ? data.total_link.count.toLocaleString("fa-IR") : "—",
      icon: Link2,
      iconColor: "text-brand-blue-600 dark:text-brand-blue-400",
      iconBg: "bg-brand-blue-50 dark:bg-brand-blue-950/40",
      change: data?.total_link.growth,
      trend: data?.total_link.growth_trend,
    },
    {
      title: "کل بازدیدها",
      value: data ? data.total_visit.count.toLocaleString("fa-IR") : "—",
      icon: Eye,
      iconColor: "text-violet-600 dark:text-violet-400",
      iconBg: "bg-violet-50 dark:bg-violet-950/40",
      change: data?.total_visit.growth,
      trend: data?.total_visit.growth_trend,
    },
    {
      title: "بازدید امروز",
      value: data ? data.daily_visit.count.toLocaleString("fa-IR") : "—",
      icon: TrendingUp,
      iconColor: "text-emerald-600 dark:text-emerald-400",
      iconBg: "bg-emerald-50 dark:bg-emerald-950/40",
      change: data?.daily_visit.growth,
      trend: data?.daily_visit.growth_trend,
    },
    {
      title: "بازدیدکنندگان منحصربه‌فرد",
      value: data ? (data.unique_visitor ?? data.unique_visitors ?? { count: 0 }).count.toLocaleString("fa-IR") : "—",
      icon: Users,
      iconColor: "text-amber-600 dark:text-amber-400",
      iconBg: "bg-amber-50 dark:bg-amber-950/40",
      change: (data?.unique_visitor ?? data?.unique_visitors)?.growth,
      trend: (data?.unique_visitor ?? data?.unique_visitors)?.growth_trend,
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {kpis.map((kpi) => (
        <KpiCard key={kpi.title} {...kpi} loading={loading} />
      ))}
    </div>
  )
}
