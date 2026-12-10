"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Link, Eye, TrendingUp, Users } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { linkApi } from "@/lib/api"
import { curveMonotoneX } from "d3-shape"

// Mock data for the chart
const chartData = [
  { name: "۱ فروردین", visits: 400 },
  { name: "۲ فروردین", visits: 300 },
  { name: "۳ فروردین", visits: 500 },
  { name: "۴ فروردین", visits: 280 },
  { name: "۵ فروردین", visits: 590 },
  { name: "۶ فروردین", visits: 390 },
  { name: "۷ فروردین", visits: 490 },
]

export function DashboardOverview() {
  const [totalLinks, setTotalLinks] = useState<number | null>(null)
  const [linkGrowth, setLinkGrowth] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchLinkCounts = async () => {
      try {
        const data = await linkApi.getLinkCounts()
        setTotalLinks(data.total_links)
        setLinkGrowth(data.growth || null)
      } catch (err: any) {
        setError(err.message || "خطا در دریافت اطلاعات")
        console.error("Error fetching link counts:", err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchLinkCounts()
  }, [])

  // Convert number to Persian format
  const toPersianNumber = (num: number): string => {
    return num.toLocaleString("fa-IR")
  }

  // Stats data with dynamic total links
  const stats = [
    {
      title: "کل لینک‌ها",
      value: totalLinks !== null ? toPersianNumber(totalLinks) : "...",
      icon: Link,
      change: linkGrowth !== null ? `+${linkGrowth}%` : "",
      trend: "up",
    },
    {
      title: "کل بازدیدها",
      value: "۴,۵۶۷",
      icon: Eye,
      change: "+۲۳%",
      trend: "up",
    },
    {
      title: "بازدید امروز",
      value: "۱۵۶",
      icon: TrendingUp,
      change: "+۵%",
      trend: "up",
    },
    {
      title: "کاربران منحصر به فرد",
      value: "۸۹۲",
      icon: Users,
      change: "+۱۸%",
      trend: "up",
    },
  ]

  return (
    <div className="space-y-6">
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
                <p className={`text-xs ${stat.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                  {stat.change} نسبت به ماه گذشته
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="w-full">
        <CardHeader>
          <CardTitle>آمار بازدید ۷ روز اخیر</CardTitle>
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
    </div>
  )
}
