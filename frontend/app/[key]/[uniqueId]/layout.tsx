import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "در حال انتقال به سایت مقصد | P3O",
  description: "لطفاً تا پایان شمارش معکوس صبر کنید",
}

export default function RedirectLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
