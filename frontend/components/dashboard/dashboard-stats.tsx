"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Link, Eye, TrendingUp, Users } from "lucide-react"
import { ErrorMessage } from "@/components/ui/error-message"
import { dashboardApi, type DashboardInfo } from "@/lib/api-services"

export function DashboardStats() {
  const [data, setData] = useState<DashboardInfo | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const info = await dashboardApi.getDashboardInfo()
      setData(info)
    } catch (err: any) {
      setError(err.message || "خطا در دریافت اطلاعات داشبورد")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="min-h-[120px] animate-pulse">
            <CardContent className="p-6">
              <div className="h-12 bg-muted rounded-md"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={fetchData} />
  }

  if (!data) {
    return null
  }

  // Define the stats cards with their respective icons and data
  const stats = [
    {
      title: "کل لینک‌ها",
      value: data.total_link.count.toLocaleString("fa-IR"),
      icon: Link,
      change: data.total_link.growth,
      trend: data.total_link.growth_trend,
    },
    {
      title: "کل بازدیدها",
      value: data.total_visit.count.toLocaleString("fa-IR"),
      icon: Eye,
      change: data.total_visit.growth,
      trend: data.total_visit.growth_trend,
    },
    {
      title: "بازدید امروز",
      value: data.daily_visit.count.toLocaleString("fa-IR"),
      icon: TrendingUp,
      change: data.daily_visit.growth,
      trend: data.daily_visit.growth_trend,
    },
    {
      title: "کاربران منحصر به فرد",
      value: data.unique_visitors.count.toLocaleString("fa-IR"),
      icon: Users,
      change: data.unique_visitors.growth,
      trend: data.unique_visitors.growth_trend,
    },
  ]

  // Helper function to determine the color based on trend
  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "+":
        return "text-green-500"
      case "-":
        return "text-red-500"
      default:
        return "text-gray-500"
    }
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            {stat.change && (
              <p className={`text-xs ${getTrendColor(stat.trend)}`}>
                {stat.trend} {stat.change} نسبت به دوره قبل
              </p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
