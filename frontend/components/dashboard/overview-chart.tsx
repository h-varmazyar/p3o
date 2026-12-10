"use client"

import { useEffect, useState } from "react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts"
import { dashboardApi, type VisitChartData } from "@/lib/api-services"

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-brand-navy-100 bg-white px-3 py-2 shadow-card dark:border-brand-navy-800 dark:bg-brand-navy-900">
      <p className="mb-1 text-xs text-brand-navy-400">{label}</p>
      <p className="text-sm font-semibold text-brand-navy-800 dark:text-white">
        {payload[0].value?.toLocaleString("fa-IR")} بازدید
      </p>
    </div>
  )
}

export function OverviewChart() {
  const [data, setData] = useState<VisitChartData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    dashboardApi.getVisitChartData()
      .then(setData)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const chartData = data?.visits?.map((v) => ({
    name: v.time_label,
    visits: v.count,
  })) || []

  return (
    <div className="rounded-xl border border-brand-navy-100 bg-white p-4 shadow-card dark:border-brand-navy-800 dark:bg-brand-navy-900 dark:shadow-card-dark">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-brand-navy-800 dark:text-white">روند بازدیدها</h3>
          <p className="text-xs text-brand-navy-400">۷ روز گذشته</p>
        </div>
        <div className="flex items-center gap-1.5 rounded-md bg-brand-navy-50 px-2.5 py-1 text-xs text-brand-navy-600 dark:bg-brand-navy-800 dark:text-brand-navy-300">
          <span className="h-2 w-2 rounded-full bg-brand-blue-500" />
          بازدید
        </div>
      </div>

      {loading ? (
        <div className="h-[220px] animate-pulse rounded-lg bg-brand-navy-50 dark:bg-brand-navy-800" />
      ) : chartData.length === 0 ? (
        <div className="flex h-[220px] items-center justify-center">
          <p className="text-sm text-brand-navy-400">داده‌ای موجود نیست</p>
        </div>
      ) : (
        <div className="h-[220px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border) / 0.5)" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: "#527370" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#527370" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => v.toLocaleString("fa-IR")}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#26b0b0", strokeWidth: 1, strokeDasharray: "4 4" }} />
              <Line
                type="monotone"
                dataKey="visits"
                stroke="#26b0b0"
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 5, fill: "#26b0b0", stroke: "white", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}
