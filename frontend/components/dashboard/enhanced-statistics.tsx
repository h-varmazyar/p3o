"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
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
import { Calendar, Filter } from "lucide-react"

// Mock data for the enhanced statistics
const mockData = {
  dailyVisits: [
    { name: "۱ فروردین", visits: 120, unique: 80 },
    { name: "۲ فروردین", visits: 145, unique: 95 },
    { name: "۳ فروردین", visits: 180, unique: 110 },
    { name: "۴ فروردین", visits: 210, unique: 130 },
    { name: "۵ فروردین", visits: 160, unique: 100 },
    { name: "۶ فروردین", visits: 190, unique: 120 },
    { name: "۷ فروردین", visits: 240, unique: 150 },
    { name: "۸ فروردین", visits: 220, unique: 140 },
    { name: "۹ فروردین", visits: 250, unique: 160 },
    { name: "۱۰ فروردین", visits: 280, unique: 180 },
    { name: "۱۱ فروردین", visits: 310, unique: 200 },
    { name: "۱۲ فروردین", visits: 290, unique: 190 },
    { name: "۱۳ فروردین", visits: 320, unique: 210 },
    { name: "۱۴ فروردین", visits: 350, unique: 230 },
  ],
  hourlyDistribution: [
    { hour: "۰۰:۰۰", visits: 20 },
    { hour: "۰۲:۰۰", visits: 10 },
    { hour: "۰۴:۰۰", visits: 5 },
    { hour: "۰۶:۰۰", visits: 15 },
    { hour: "۰۸:۰۰", visits: 45 },
    { hour: "۱۰:۰۰", visits: 80 },
    { hour: "۱۲:۰۰", visits: 95 },
    { hour: "۱۴:۰۰", visits: 110 },
    { hour: "۱۶:۰۰", visits: 130 },
    { hour: "۱۸:۰۰", visits: 150 },
    { hour: "۲۰:۰۰", visits: 120 },
    { hour: "۲۲:۰۰", visits: 70 },
  ],
  topReferrers: [
    { name: "گوگل", visits: 450 },
    { name: "مستقیم", visits: 320 },
    { name: "توییتر", visits: 180 },
    { name: "اینستاگرام", visits: 150 },
    { name: "فیسبوک", visits: 120 },
  ],
  deviceTypes: [
    { name: "موبایل", value: 68 },
    { name: "دسکتاپ", value: 28 },
    { name: "تبلت", value: 4 },
  ],
  browsers: [
    { name: "کروم", value: 65 },
    { name: "فایرفاکس", value: 15 },
    { name: "سافاری", value: 10 },
    { name: "اج", value: 8 },
    { name: "سایر", value: 2 },
  ],
  operatingSystems: [
    { name: "اندروید", value: 45 },
    { name: "ویندوز", value: 25 },
    { name: "iOS", value: 20 },
    { name: "مک", value: 8 },
    { name: "لینوکس", value: 2 },
  ],
  countries: [
    { name: "ایران", value: 850 },
    { name: "آمریکا", value: 120 },
    { name: "آلمان", value: 75 },
    { name: "انگلستان", value: 65 },
    { name: "سایر", value: 135 },
  ],
  cities: [
    { name: "تهران", value: 450 },
    { name: "مشهد", value: 120 },
    { name: "اصفهان", value: 95 },
    { name: "شیراز", value: 85 },
    { name: "تبریز", value: 75 },
    { name: "سایر", value: 420 },
  ],
}

const COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
  "hsl(var(--chart-6))",
]

export function EnhancedStatistics() {
  const [dateRange, setDateRange] = useState<{ from: Date; to: Date } | undefined>()
  const [timeFrame, setTimeFrame] = useState("14days")
  const [isFiltersVisible, setIsFiltersVisible] = useState(false)

  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index, name }: any) => {
    const RADIAN = Math.PI / 180
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5
    const x = cx + radius * Math.cos(-midAngle * RADIAN)
    const y = cy + radius * Math.sin(-midAngle * RADIAN)

    return (
      <text x={x} y={y} fill="white" textAnchor={x > cx ? "start" : "end"} dominantBaseline="central">
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>آمار پیشرفته</CardTitle>
            <CardDescription>تحلیل دقیق بازدیدها و رفتار کاربران</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsFiltersVisible(!isFiltersVisible)}
              className="flex items-center gap-2"
            >
              <Filter className="h-4 w-4" />
              <span>فیلترها</span>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {isFiltersVisible && (
            <div className="mb-6 p-4 border rounded-md bg-muted/20">
              <div className="flex flex-col md:flex-row gap-4 items-end">
                <div className="w-full md:w-auto">
                  <label className="block text-sm font-medium mb-2">بازه زمانی</label>
                  <Select value={timeFrame} onValueChange={setTimeFrame}>
                    <SelectTrigger className="w-full md:w-[200px]">
                      <SelectValue placeholder="انتخاب بازه زمانی" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7days">۷ روز گذشته</SelectItem>
                      <SelectItem value="14days">۱۴ روز گذشته</SelectItem>
                      <SelectItem value="30days">۳۰ روز گذشته</SelectItem>
                      <SelectItem value="90days">۹۰ روز گذشته</SelectItem>
                      <SelectItem value="custom">بازه دلخواه</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {timeFrame === "custom" && (
                  <div className="w-full md:w-auto">
                    <label className="block text-sm font-medium mb-2">انتخاب تاریخ</label>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>انتخاب تاریخ</span>
                      </Button>
                    </div>
                  </div>
                )}

                <Button size="sm" className="mt-4 md:mt-0">
                  اعمال فیلتر
                </Button>
              </div>
            </div>
          )}

          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="overview">نمای کلی</TabsTrigger>
              <TabsTrigger value="traffic">منابع ترافیک</TabsTrigger>
              <TabsTrigger value="devices">دستگاه‌ها</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-6 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>روند بازدید</CardTitle>
                  <CardDescription>مقایسه بازدیدهای کل و بازدیدکنندگان منحصر به فرد</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[350px] w-full">
                    <ChartContainer
                      config={{
                        visits: {
                          label: "بازدید",
                          color: "hsl(var(--chart-1))",
                        },
                        unique: {
                          label: "بازدیدکنندگان منحصر به فرد",
                          color: "hsl(var(--chart-2))",
                        },
                      }}
                      className="h-full w-full"
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={mockData.dailyVisits} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <ChartTooltip content={<ChartTooltipContent />} />
                          <Legend />
                          <Line
                            type="monotone"
                            dataKey="visits"
                            name="بازدید"
                            stroke="var(--color-visits)"
                            strokeWidth={3}
                            dot={false}
                            activeDot={{ r: 6 }}
                            curve={curveMonotoneX}
                          />
                          <Line
                            type="monotone"
                            dataKey="unique"
                            name="بازدیدکنندگان منحصر به فرد"
                            stroke="var(--color-unique)"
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

              <Card>
                <CardHeader>
                  <CardTitle>توزیع ساعتی بازدیدها</CardTitle>
                  <CardDescription>ساعات پربازدید در طول روز</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={mockData.hourlyDistribution} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="hour" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="visits" name="تعداد بازدید" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="traffic" className="mt-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>منابع ارجاع برتر</CardTitle>
                    <CardDescription>وب‌سایت‌هایی که بیشترین ترافیک را ارسال کرده‌اند</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[300px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={mockData.topReferrers}
                          layout="vertical"
                          margin={{ top: 5, right: 20, left: 20, bottom: 5 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis type="number" />
                          <YAxis dataKey="name" type="category" width={80} />
                          <Tooltip />
                          <Bar dataKey="visits" name="تعداد بازدید" fill="hsl(var(--chart-1))" radius={[0, 4, 4, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>توزیع جغرافیایی</CardTitle>
                    <CardDescription>کشورهای بازدیدکننده</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[300px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={mockData.countries}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={renderCustomizedLabel}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {mockData.countries.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value) => [`${value} بازدید`, "تعداد"]} />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>شهرهای برتر</CardTitle>
                  <CardDescription>شهرهایی که بیشترین بازدید را داشته‌اند</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={mockData.cities} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="value" name="تعداد بازدید" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="devices" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>نوع دستگاه</CardTitle>
                    <CardDescription>توزیع بازدیدها بر اساس نوع دستگاه</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[300px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={mockData.deviceTypes}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={renderCustomizedLabel}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {mockData.deviceTypes.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value) => [`${value}%`, "درصد"]} />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>مرورگرها</CardTitle>
                    <CardDescription>توزیع بازدیدها بر اساس مرورگر</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[300px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={mockData.browsers}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={renderCustomizedLabel}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {mockData.browsers.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value) => [`${value}%`, "درصد"]} />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>سیستم عامل</CardTitle>
                    <CardDescription>توزیع بازدیدها بر اساس سیستم عامل</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[300px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={mockData.operatingSystems}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={renderCustomizedLabel}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {mockData.operatingSystems.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value) => [`${value}%`, "درصد"]} />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
