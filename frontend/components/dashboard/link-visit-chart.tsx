"use client"

import { useState, useEffect } from "react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { dashboardApi, type VisitChartItem } from "@/lib/api-services"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { ErrorMessage } from "@/components/ui/error-message"

interface LinkVisitChartProps {
  linkKey: string
}

export function LinkVisitChart({ linkKey }: LinkVisitChartProps) {
  const [data, setData] = useState<VisitChartItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchChartData = async () => {
      if (!linkKey) return

      setIsLoading(true)
      setError(null)

      try {
        const chartData = await dashboardApi.getLinkVisitChartData(linkKey)
        console.log("Link visit chart data:", chartData)
        setData(chartData.visits || [])
      } catch (err: any) {
        console.error("Error fetching link visit chart data:", err)
        setError(err.message || "خطا در دریافت اطلاعات نمودار بازدید")
      } finally {
        setIsLoading(false)
      }
    }

    fetchChartData()
  }, [linkKey])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[300px]">
        <LoadingSpinner />
      </div>
    )
  }

  if (error) {
    return <ErrorMessage message={error} />
  }

  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-[300px]">
        <p className="text-muted-foreground">داده‌ای برای نمایش وجود ندارد.</p>
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart
        data={data}
        margin={{
          top: 5,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time_label" />
        <YAxis />
        <Tooltip
          formatter={(value) => [`${value} بازدید`, "تعداد بازدید"]}
          labelFormatter={(label) => `روز: ${label}`}
        />
        <Line type="monotone" dataKey="count" stroke="#8884d8" activeDot={{ r: 8 }} name="تعداد بازدید" />
      </LineChart>
    </ResponsiveContainer>
  )
}
