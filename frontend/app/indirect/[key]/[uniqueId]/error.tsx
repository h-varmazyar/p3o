"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, Home } from "lucide-react"
import Link from "next/link"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-destructive">
            <AlertCircle className="h-5 w-5" />
            خطا در انتقال
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-4">متأسفانه در فرآیند انتقال به سایت مقصد خطایی رخ داده است.</p>
          <p className="text-sm text-muted-foreground">{error.message || "لینک مورد نظر یافت نشد یا منقضی شده است."}</p>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline" onClick={reset}>
            تلاش مجدد
          </Button>
          <Link href="/">
            <Button className="flex items-center gap-2">
              <Home className="h-4 w-4" />
              بازگشت به صفحه اصلی
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </div>
  )
}
