"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { ErrorMessage } from "@/components/ui/error-message"
import { dashboardApi, type VisitChartData } from "@/lib/api-services"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { curveMonotoneX } from "d3-shape"

export function VisitChart() {
  const [data, setData] = useState<VisitChartData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const chartData = await dashboardApi.getVisitChartData()
      setData(chartData)
    } catch (err: any) {
      setError(err.message || "خطا در دریافت اطلاعات نمودار")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>آمار بازدید</CardTitle>
          <CardDescription>روند بازدید در هفته اخیر</CardDescription>
        </CardHeader>
        <CardContent className="h-[300px] flex items-center justify-center">
          <LoadingSpinner />
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>آمار بازدید</CardTitle>
          <CardDescription>روند بازدید در هفته اخیر</CardDescription>
        </CardHeader>
        <CardContent>
          <ErrorMessage message={error} onRetry={fetchData} />
        </CardContent>
      </Card>
    )
  }

  if (!data || !data.visits || data.visits.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>آمار بازدید</CardTitle>
          <CardDescription>روند بازدید در هفته اخیر</CardDescription>
        </CardHeader>
        <CardContent className="h-[300px] flex items-center justify-center">
          <p className="text-muted-foreground">داده‌ای برای نمایش وجود ندارد</p>
        </CardContent>
      </Card>
    )
  }

  // Format data for the chart
  const chartData = data.visits.map((item) => ({
    name: item.time_label,
    visits: item.count,
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>آمار بازدید</CardTitle>
        <CardDescription>روند بازدید در هفته اخیر</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ChartContainer
            config={{
              visits: {
                label: "بازدید",
                color: "hsl(var(--chart-1))",
              },
            }}
            className="h-full w-full"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  type="monotone"
                  dataKey="visits"
                  name="تعداد بازدید"
                  stroke="var(--color-visits)"
                  strokeWidth={3}
                  dot={false}
                  activeDot={{ r: 6 }}
                  curve={curveMonotoneX}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  )
}
