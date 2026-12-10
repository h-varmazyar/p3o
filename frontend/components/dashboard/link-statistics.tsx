"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { curveMonotoneX } from "d3-shape"

// Mock data for the link statistics
const linkData = {
  id: "1",
  original: "https://example.com/very/long/url/that/needs/to/be/shortened/for/better/sharing",
  shortened: "p3o.ir/abc123",
  visits: 1245,
  createdAt: "۱۴۰۲/۰۱/۰۱",
  dailyVisits: [
    { name: "۱ فروردین", visits: 120 },
    { name: "۲ فروردین", visits: 145 },
    { name: "۳ فروردین", visits: 180 },
    { name: "۴ فروردین", visits: 210 },
    { name: "۵ فروردین", visits: 160 },
    { name: "۶ فروردین", visits: 190 },
    { name: "۷ فروردین", visits: 240 },
  ],
  browsers: [
    { name: "کروم", value: 65 },
    { name: "فایرفاکس", value: 15 },
    { name: "سافاری", value: 10 },
    { name: "اج", value: 8 },
    { name: "سایر", value: 2 },
  ],
  devices: [
    { name: "موبایل", value: 68 },
    { name: "دسکتاپ", value: 28 },
    { name: "تبلت", value: 4 },
  ],
  countries: [
    { name: "ایران", value: 850 },
    { name: "آمریکا", value: 120 },
    { name: "آلمان", value: 75 },
    { name: "انگلستان", value: 65 },
    { name: "سایر", value: 135 },
  ],
  referrers: [
    { name: "مستقیم", value: 450 },
    { name: "گوگل", value: 320 },
    { name: "توییتر", value: 180 },
    { name: "فیسبوک", value: 150 },
    { name: "سایر", value: 145 },
  ],
}

const COLORS = ["#8884d8", "#83a6ed", "#8dd1e1", "#82ca9d", "#a4de6c", "#d0ed57", "#ffc658"]

export function LinkStatistics({ id }: { id: string }) {
  // In a real app, you would fetch the data based on the ID
  const data = linkData

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>اطلاعات لینک</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">لینک اصلی:</p>
                <p className="text-sm break-all">{data.original}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">لینک کوتاه:</p>
                <p className="text-sm">{data.shortened}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">تعداد بازدید:</p>
                <p className="text-sm">{data.visits.toLocaleString("fa-IR")}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">تاریخ ایجاد:</p>
                <p className="text-sm">{data.createdAt}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="daily" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="daily">آمار روزانه</TabsTrigger>
          <TabsTrigger value="devices">دستگاه‌ها</TabsTrigger>
          <TabsTrigger value="sources">منابع</TabsTrigger>
        </TabsList>

        <TabsContent value="daily">
          <Card>
            <CardHeader>
              <CardTitle>بازدید روزانه</CardTitle>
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
                    <LineChart data={data.dailyVisits} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Legend />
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
        </TabsContent>

        <TabsContent value="devices">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>مرورگرها</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                      <Pie
                        data={data.browsers}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {data.browsers.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>دستگاه‌ها</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                      <Pie
                        data={data.devices}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {data.devices.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="sources">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>کشورها</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.countries} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="value" name="تعداد بازدید" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>منابع ارجاع</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.referrers} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="value" name="تعداد بازدید" fill="#82ca9d" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
