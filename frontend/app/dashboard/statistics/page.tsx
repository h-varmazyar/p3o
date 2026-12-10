"use client"

import { useEffect, useState } from "react"
import { BarChart3, Eye, Link2, TrendingUp } from "lucide-react"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts"
import { dashboardApi, type DashboardInfo, type VisitChartData } from "@/lib/api-services"

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-brand-navy-100 bg-white px-3 py-2 shadow-card dark:border-brand-navy-800 dark:bg-brand-navy-900">
      <p className="mb-1 text-xs text-brand-navy-400">{label}</p>
      <p className="text-sm font-semibold text-brand-navy-800 dark:text-white">
        {payload[0].value?.toLocaleString("fa-IR")}
      </p>
    </div>
  )
}

export default function StatisticsPage() {
  const [dashboard, setDashboard] = useState<DashboardInfo | null>(null)
  const [chartData, setChartData] = useState<VisitChartData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      dashboardApi.getDashboardInfo(),
      dashboardApi.getVisitChartData(),
    ]).then(([d, c]) => {
      setDashboard(d)
      setChartData(c)
    }).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const lineData = chartData?.visits?.map((v) => ({ name: v.time_label, بازدید: v.count })) || []

  const summaryCards = dashboard ? [
    {
      label: "کل لینک‌ها",
      value: dashboard.total_link.count.toLocaleString("fa-IR"),
      icon: Link2,
      color: "text-brand-blue-600 dark:text-brand-blue-400",
      bg: "bg-brand-blue-50 dark:bg-brand-blue-950/40",
    },
    {
      label: "کل بازدیدها",
      value: dashboard.total_visit.count.toLocaleString("fa-IR"),
      icon: Eye,
      color: "text-violet-600 dark:text-violet-400",
      bg: "bg-violet-50 dark:bg-violet-950/40",
    },
    {
      label: "بازدید امروز",
      value: dashboard.daily_visit.count.toLocaleString("fa-IR"),
      icon: TrendingUp,
      color: "text-emerald-600 dark:text-emerald-400",
      bg: "bg-emerald-50 dark:bg-emerald-950/40",
    },
    {
      label: "بازدیدکنندگان منحصربه‌فرد",
      value: (dashboard.unique_visitor ?? dashboard.unique_visitors ?? { count: 0 }).count?.toLocaleString("fa-IR") ?? "—",
      icon: BarChart3,
      color: "text-amber-600 dark:text-amber-400",
      bg: "bg-amber-50 dark:bg-amber-950/40",
    },
  ] : []

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-xl font-bold text-brand-navy-800 dark:text-white">آمار کلی</h1>
        <p className="mt-0.5 text-sm text-brand-navy-500 dark:text-brand-navy-400">
          تحلیل جامع عملکرد لینک‌های شما
        </p>
      </div>

      {/* KPI cards */}
      {loading ? (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-24 animate-pulse rounded-xl bg-brand-navy-100 dark:bg-brand-navy-800" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {summaryCards.map((c) => (
            <div key={c.label} className="rounded-xl border border-brand-navy-100 bg-white p-4 shadow-card dark:border-brand-navy-800 dark:bg-brand-navy-900 dark:shadow-card-dark">
              <div className="mb-3 flex items-start justify-between">
                <p className="text-xs text-brand-navy-500 dark:text-brand-navy-400">{c.label}</p>
                <div className={`rounded-lg p-2 ${c.bg}`}>
                  <c.icon className={`h-4 w-4 ${c.color}`} strokeWidth={2} />
                </div>
              </div>
              <div className="text-xl font-bold tabular-nums text-brand-navy-800 dark:text-white sm:text-2xl">{c.value}</div>
            </div>
          ))}
        </div>
      )}

      {/* Line chart */}
      <div className="rounded-xl border border-brand-navy-100 bg-white p-4 shadow-card dark:border-brand-navy-800 dark:bg-brand-navy-900 dark:shadow-card-dark">
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-brand-navy-800 dark:text-white">روند بازدیدها</h3>
          <p className="text-xs text-brand-navy-400">۷ روز گذشته</p>
        </div>
        {loading ? (
          <div className="h-64 animate-pulse rounded-lg bg-brand-navy-50 dark:bg-brand-navy-800" />
        ) : lineData.length === 0 ? (
          <div className="flex h-64 items-center justify-center">
            <p className="text-sm text-brand-navy-400">داده‌ای موجود نیست</p>
          </div>
        ) : (
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(82,115,112,0.1)" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#527370" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#527370" }} axisLine={false} tickLine={false} tickFormatter={(v) => v.toLocaleString("fa-IR")} />
                <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#26b0b0", strokeWidth: 1, strokeDasharray: "4 4" }} />
                <Line type="monotone" dataKey="بازدید" stroke="#26b0b0" strokeWidth={2.5} dot={false} activeDot={{ r: 5, fill: "#26b0b0", stroke: "white", strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Bar chart */}
      <div className="rounded-xl border border-brand-navy-100 bg-white p-4 shadow-card dark:border-brand-navy-800 dark:bg-brand-navy-900 dark:shadow-card-dark">
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-brand-navy-800 dark:text-white">نمودار ستونی بازدیدها</h3>
          <p className="text-xs text-brand-navy-400">مقایسه روزانه</p>
        </div>
        {loading ? (
          <div className="h-64 animate-pulse rounded-lg bg-brand-navy-50 dark:bg-brand-navy-800" />
        ) : lineData.length === 0 ? (
          <div className="flex h-64 items-center justify-center">
            <p className="text-sm text-brand-navy-400">داده‌ای موجود نیست</p>
          </div>
        ) : (
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={lineData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(82,115,112,0.1)" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#527370" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#527370" }} axisLine={false} tickLine={false} tickFormatter={(v) => v.toLocaleString("fa-IR")} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(38,176,176,0.05)" }} />
                <Bar dataKey="بازدید" fill="#26b0b0" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  )
}
