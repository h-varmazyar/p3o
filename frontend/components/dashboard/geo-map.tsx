"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface GeoMapProps {
  data: { name: string; value: number }[]
}

export function GeoMap({ data }: GeoMapProps) {
  const [mapLoaded, setMapLoaded] = useState(false)

  useEffect(() => {
    // In a real app, you would load a map library like Leaflet or Google Maps
    // For this example, we'll just simulate loading a map
    const timer = setTimeout(() => {
      setMapLoaded(true)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>نقشه توزیع جغرافیایی</CardTitle>
        </CardHeader>
        <CardContent>
          {mapLoaded ? (
            <div className="h-[300px] bg-muted rounded-md flex items-center justify-center">
              <p className="text-muted-foreground">
                نقشه تعاملی در اینجا نمایش داده می‌شود
                <br />
                (در نسخه واقعی از کتابخانه نقشه استفاده می‌شود)
              </p>
            </div>
          ) : (
            <div className="h-[300px] bg-muted rounded-md flex items-center justify-center">
              <p className="text-muted-foreground">در حال بارگذاری نقشه...</p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>توزیع بازدید بر اساس کشور</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={80} />
                <Tooltip />
                <Bar dataKey="value" name="تعداد بازدید" fill="hsl(var(--chart-1))" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
