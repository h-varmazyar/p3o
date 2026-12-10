"use client"

import { useState } from "react"
import { X, Link2, AlertCircle, CheckCircle2, ChevronRight, Eye, EyeOff } from "lucide-react"
import { API_BASE_URL } from "@/lib/api-config"

interface SignUpDialogProps {
  isOpen: boolean
  onClose: () => void
  onLoginClick?: () => void
}

export function SignUpDialog({ isOpen, onClose, onLoginClick }: SignUpDialogProps) {
  const [step, setStep] = useState(1)
  const [mobile, setMobile] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPw, setShowPw] = useState(false)
  const [otp, setOtp] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [resendTimer, setResendTimer] = useState(0)

  const handleClose = () => {
    setStep(1); setMobile(""); setPassword(""); setConfirmPassword("")
    setOtp(""); setError(""); setSuccess(""); setResendTimer(0)
    onClose()
  }

  const startTimer = (duration = 120) => {
    setResendTimer(duration)
    const t = setInterval(() => {
      setResendTimer((p) => { if (p <= 1) { clearInterval(t); return 0 } return p - 1 })
    }, 1000)
  }

  const formatTimer = (s: number) => `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`

  const handleStep1 = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    if (!/^09\d{9}$/.test(mobile)) { setError("شماره موبایل باید با ۰۹ شروع شود و ۱۱ رقم باشد"); return }
    if (password.length < 8) { setError("رمز عبور باید حداقل ۸ کاراکتر باشد"); return }
    if (password !== confirmPassword) { setError("رمز عبور و تکرار آن مطابقت ندارند"); return }
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE_URL}/v1/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile, password }),
      })
      const data = await res.json()
      if (!data.Success) throw new Error(data.Error?.Message || "خطا در ثبت نام")
      startTimer(data.Message.expiration_duration || 120)
      setStep(2)
    } catch (e: any) { setError(e.message) }
    finally { setLoading(false) }
  }

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    if (otp.length !== 6) { setError("کد تایید باید ۶ رقم باشد"); return }
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE_URL}/v1/auth/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile, code: otp }),
      })
      const data = await res.json()
      if (!data.Success) throw new Error(data.Error?.Message || "کد تایید نامعتبر است")
      localStorage.setItem("token", data.Message.token)
      localStorage.setItem("tokenExpiry", data.Message.expire_at)
      setSuccess("ثبت نام با موفقیت انجام شد. در حال ورود...")
      setTimeout(() => { handleClose(); window.location.href = "/dashboard" }, 1800)
    } catch (e: any) { setError(e.message) }
    finally { setLoading(false) }
  }

  const handleResend = async () => {
    if (resendTimer > 0) return
    setLoading(true); setError("")
    try {
      const res = await fetch(`${API_BASE_URL}/v1/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile, password }),
      })
      const data = await res.json()
      if (!data.Success) throw new Error(data.Error?.Message || "خطا در ارسال مجدد")
      startTimer(data.Message.expiration_duration || 120)
    } catch (e: any) { setError(e.message) }
    finally { setLoading(false) }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-brand-navy-950/50 backdrop-blur-sm" onClick={handleClose} />

      <div className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-brand-navy-100/80 bg-white/90 shadow-card backdrop-blur-md dark:border-brand-navy-800 dark:bg-brand-navy-900/90 dark:shadow-card-dark">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-brand-navy-100 px-5 py-4 dark:border-brand-navy-800">
          <button onClick={handleClose} className="rounded-lg p-1.5 text-brand-navy-400 transition-colors hover:bg-brand-navy-100 hover:text-brand-navy-700 dark:hover:bg-brand-navy-800">
            <X className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-blue-600 text-white dark:bg-brand-blue-500">
              <Link2 className="h-4 w-4" strokeWidth={2.5} />
            </div>
            <span className="text-sm font-bold text-brand-navy-800 dark:text-white">
              {step === 1 ? "ثبت نام در P3O" : "تایید شماره موبایل"}
            </span>
          </div>
        </div>

        {/* Progress */}
        <div className="flex gap-1 px-5 pt-4">
          <div className="h-1 flex-1 rounded-full bg-brand-blue-600 dark:bg-brand-blue-500" />
          <div className={`h-1 flex-1 rounded-full transition-colors ${step === 2 ? "bg-brand-blue-600 dark:bg-brand-blue-500" : "bg-brand-navy-100 dark:bg-brand-navy-800"}`} />
        </div>

        {/* Body */}
        <div className="p-5">
          {step === 1 ? (
            <form onSubmit={handleStep1} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-brand-navy-700 dark:text-brand-navy-200">شماره موبایل</label>
                <input
                  type="tel"
                  dir="ltr"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="09123456789"
                  required
                  className="input-field text-left"
                />
                <p className="text-xs text-brand-navy-400">کد OTP به این شماره ارسال خواهد شد</p>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-brand-navy-700 dark:text-brand-navy-200">رمز عبور</label>
                <div className="relative">
                  <input
                    type={showPw ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="حداقل ۸ کاراکتر"
                    required
                    className="input-field pl-10"
                  />
                  <button type="button" onClick={() => setShowPw(!showPw)} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-navy-400 hover:text-brand-navy-600 dark:hover:text-brand-navy-200">
                    {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-brand-navy-700 dark:text-brand-navy-200">تکرار رمز عبور</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="رمز عبور را مجدداً وارد کنید"
                  required
                  className={`input-field ${confirmPassword && password !== confirmPassword ? "border-red-400 focus:border-red-500 focus:ring-red-500/25" : ""}`}
                />
                {confirmPassword && password !== confirmPassword && (
                  <p className="text-xs text-red-500">رمز عبور و تکرار آن مطابقت ندارند</p>
                )}
              </div>

              {error && (
                <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {error}
                </div>
              )}

              <button type="submit" disabled={loading} className="btn-primary">
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    در حال پردازش...
                  </span>
                ) : "دریافت کد تایید"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerify} className="space-y-4">
              <div className="rounded-xl border border-brand-blue-200 bg-brand-blue-50 px-4 py-3 text-center text-xs text-brand-blue-700 dark:border-brand-blue-900 dark:bg-brand-blue-950/40 dark:text-brand-blue-300">
                کد ۶ رقمی به شماره <span dir="ltr" className="font-mono font-medium">{mobile}</span> ارسال شد
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-brand-navy-700 dark:text-brand-navy-200">کد تایید</label>
                <input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={6}
                  dir="ltr"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  placeholder="• • • • • •"
                  required
                  className="input-field text-center font-mono text-xl tracking-[0.5em]"
                />
              </div>

              <div className="text-center text-xs text-brand-navy-400">
                {resendTimer > 0 ? (
                  <span>ارسال مجدد کد تا <span dir="ltr" className="font-mono font-medium text-brand-navy-600 dark:text-brand-navy-300">{formatTimer(resendTimer)}</span></span>
                ) : (
                  <button type="button" onClick={handleResend} disabled={loading} className="font-medium text-brand-blue-600 hover:text-brand-blue-700 dark:text-brand-blue-400">
                    ارسال مجدد کد تایید
                  </button>
                )}
              </div>

              {error && (
                <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {error}
                </div>
              )}

              {success && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  {success}
                </div>
              )}

              <div className="flex gap-2">
                <button type="button" onClick={() => setStep(1)} className="btn-secondary flex-1 flex items-center justify-center gap-1">
                  <ChevronRight className="h-4 w-4" />
                  بازگشت
                </button>
                <button type="submit" disabled={loading || !!success} className="btn-action-primary flex-1">
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      در حال تایید...
                    </span>
                  ) : "تایید و ورود"}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-brand-navy-100 px-5 py-4 text-center dark:border-brand-navy-800">
          <p className="text-xs text-brand-navy-400">
            حساب کاربری دارید؟{" "}
            <button
              onClick={() => { handleClose(); onLoginClick?.() }}
              className="font-medium text-brand-blue-600 transition-colors hover:text-brand-blue-700 dark:text-brand-blue-400"
            >
              وارد شوید
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}
