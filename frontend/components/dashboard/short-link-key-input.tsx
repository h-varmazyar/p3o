"use client"

import { AlertCircle, CheckCircle2, Loader2, XCircle } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { ShortLinkKeyStatus } from "@/hooks/use-short-link-key"

interface ShortLinkKeyInputProps {
  id: string
  value: string
  onChange: (value: string) => void
  status: ShortLinkKeyStatus
}

const statusDetails: Record<ShortLinkKeyStatus, { message: string; className: string }> = {
  idle: { message: "در صورت خالی بودن، کلید به‌صورت خودکار انتخاب می‌شود.", className: "text-muted-foreground" },
  checking: { message: "در حال بررسی کلید...", className: "text-sky-600 dark:text-sky-400" },
  available: { message: "این کلید قابل استفاده است.", className: "text-green-600 dark:text-green-400" },
  unavailable: { message: "این کلید قبلاً استفاده شده یا رزرو شده است.", className: "text-destructive" },
  "too-short": { message: "حداقل طول کلید ۳ کاراکتر است.", className: "text-destructive" },
  invalid: {
    message: "فقط حروف انگلیسی، اعداد، خط تیره و زیرخط مجاز است.",
    className: "text-destructive",
  },
  error: { message: "بررسی کلید ممکن نشد. دوباره تلاش کنید.", className: "text-muted-foreground" },
}

export function ShortLinkKeyInput({ id, value, onChange, status }: ShortLinkKeyInputProps) {
  const detail = statusDetails[status]
  const StatusIcon =
    status === "checking"
      ? Loader2
      : status === "available"
        ? CheckCircle2
        : status === "unavailable" || status === "too-short" || status === "invalid"
          ? XCircle
          : AlertCircle

  return (
    <div>
      <Label htmlFor={id}>نام سفارشی (اختیاری)</Label>
      <div className="mt-1 flex items-center" dir="ltr">
        <span className="ml-2 whitespace-nowrap text-muted-foreground">p3o.ir/</span>
        <Input
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="my-link"
          className={`text-left ${
            status === "unavailable" || status === "too-short" || status === "invalid"
              ? "border-destructive focus-visible:ring-destructive"
              : status === "available"
                ? "border-green-600 focus-visible:ring-green-600"
                : ""
          }`}
          dir="ltr"
          autoCapitalize="none"
          spellCheck={false}
          aria-invalid={status === "unavailable" || status === "too-short" || status === "invalid"}
          minLength={3}
        />
      </div>
      <p className={`mt-1 flex items-center gap-1 text-xs ${detail.className}`} aria-live="polite">
        <StatusIcon className={`h-3.5 w-3.5 ${status === "checking" ? "animate-spin" : ""}`} />
        {detail.message}
      </p>
    </div>
  )
}
