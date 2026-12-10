"use client"

import { useState } from "react"
import { X, Link2, AlertCircle, Eye, EyeOff } from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { authApi } from "@/lib/api"

interface LoginDialogProps {
  isOpen: boolean
  onClose: () => void
  pendingLink: string | null
  onSuccess?: () => void
  onSignUpClick?: () => void
}

export function LoginDialog({ isOpen, onClose, pendingLink, onSuccess, onSignUpClick }: LoginDialogProps) {
  const { login } = useAuth()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [resetMode, setResetMode] = useState<"login" | "request" | "confirm" | "complete">("login")
  const [resetIdentifier, setResetIdentifier] = useState("")
  const [resetCode, setResetCode] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [resetLoading, setResetLoading] = useState(false)
  const [resetError, setResetError] = useState("")

  const resetPasswordFlow = () => {
    setResetMode("login")
    setResetIdentifier("")
    setResetCode("")
    setNewPassword("")
    setConfirmPassword("")
    setResetError("")
  }

  const handleClose = () => {
    resetPasswordFlow()
    onClose()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    try {
      if (!username.trim() || !password.trim()) {
        throw new Error("نام کاربری و رمز عبور نمی‌توانند خالی باشند")
      }
      await login(username, password)
      setUsername(""); setPassword("")
      handleClose()
      onSuccess?.()
    } catch (err: any) {
      setError(err.message || "نام کاربری یا رمز عبور اشتباه است")
    } finally {
      setLoading(false)
    }
  }

  const handleRequestReset = async (e: React.FormEvent) => {
    e.preventDefault()
    setResetError("")
    setResetLoading(true)
    try {
      if (!resetIdentifier.trim()) {
        throw new Error("شماره موبایل یا ایمیل را وارد کنید")
      }
      await authApi.requestPasswordReset(resetIdentifier.trim())
      setResetMode("confirm")
    } catch (err) {
      setResetError(err instanceof Error ? err.message : "ارسال کد تایید انجام نشد")
    } finally {
      setResetLoading(false)
    }
  }

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setResetError("")
    if (resetCode.length !== 6) {
      setResetError("کد تایید باید ۶ رقم باشد")
      return
    }
    if (newPassword.length < 8) {
      setResetError("رمز عبور باید حداقل ۸ کاراکتر باشد")
      return
    }
    if (newPassword !== confirmPassword) {
      setResetError("تکرار رمز عبور با رمز جدید مطابقت ندارد")
      return
    }

    setResetLoading(true)
    try {
      await authApi.resetPassword(resetIdentifier.trim(), resetCode, newPassword)
      setResetMode("complete")
    } catch (err) {
      setResetError(err instanceof Error ? err.message : "تغییر رمز عبور انجام نشد")
    } finally {
      setResetLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-brand-navy-950/50 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Card */}
      <div className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-brand-navy-100/80 bg-white/90 shadow-card backdrop-blur-md dark:border-brand-navy-800 dark:bg-brand-navy-900/90 dark:shadow-card-dark">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-brand-navy-100 px-5 py-4 dark:border-brand-navy-800">
          <button
            onClick={handleClose}
            className="rounded-lg p-1.5 text-brand-navy-400 transition-colors hover:bg-brand-navy-100 hover:text-brand-navy-700 dark:hover:bg-brand-navy-800"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-blue-600 text-white dark:bg-brand-blue-500">
              <Link2 className="h-4 w-4" strokeWidth={2.5} />
            </div>
            <span className="text-sm font-bold text-brand-navy-800 dark:text-white">ورود به P3O</span>
          </div>
        </div>

        {/* Body */}
        <div className="p-5">
          {pendingLink && (
            <div className="mb-4 rounded-xl border border-brand-blue-200 bg-brand-blue-50 px-4 py-3 text-xs text-brand-blue-700 dark:border-brand-blue-900 dark:bg-brand-blue-950/40 dark:text-brand-blue-300">
              پس از ورود، لینک شما به‌صورت خودکار کوتاه خواهد شد.
            </div>
          )}

          {resetMode === "login" && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-brand-navy-700 dark:text-brand-navy-200">
                  نام کاربری
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="نام کاربری خود را وارد کنید"
                  required
                  className="input-field"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-brand-navy-700 dark:text-brand-navy-200">
                  رمز عبور
                </label>
                <div className="relative">
                  <input
                    type={showPw ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="رمز عبور خود را وارد کنید"
                    required
                    className="input-field pl-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(!showPw)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-navy-400 hover:text-brand-navy-600 dark:hover:text-brand-navy-200"
                  >
                    {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => { setError(""); setResetMode("request") }}
                  className="text-xs font-medium text-brand-blue-600 hover:text-brand-blue-700 dark:text-brand-blue-400"
                >
                  رمز عبور را فراموش کرده‌اید؟
                </button>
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
                    در حال ورود...
                  </span>
                ) : "ورود"}
              </button>
            </form>
          )}

          {resetMode === "request" && (
            <form onSubmit={handleRequestReset} className="space-y-4">
              <div>
                <h2 className="text-base font-bold text-brand-navy-800 dark:text-white">بازیابی رمز عبور</h2>
                <p className="mt-1 text-xs leading-6 text-brand-navy-500 dark:text-brand-navy-300">
                  شماره موبایل یا ایمیل ثبت‌شده در حساب را وارد کنید تا کد تایید برایتان ارسال شود.
                </p>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-brand-navy-700 dark:text-brand-navy-200">
                  شماره موبایل یا ایمیل
                </label>
                <input
                  type="text"
                  value={resetIdentifier}
                  onChange={(e) => setResetIdentifier(e.target.value)}
                  placeholder="09xx xxx xxxx یا name@example.com"
                  required
                  autoComplete="username"
                  className="input-field"
                  dir="ltr"
                />
              </div>
              {resetError && (
                <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {resetError}
                </div>
              )}
              <button type="submit" disabled={resetLoading} className="btn-primary">
                {resetLoading ? "در حال ارسال..." : "ارسال کد تایید"}
              </button>
              <button
                type="button"
                onClick={() => { setResetError(""); setResetMode("login") }}
                className="w-full text-sm font-medium text-brand-blue-600 hover:text-brand-blue-700 dark:text-brand-blue-400"
              >
                بازگشت به ورود
              </button>
            </form>
          )}

          {resetMode === "confirm" && (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div>
                <h2 className="text-base font-bold text-brand-navy-800 dark:text-white">تعیین رمز عبور جدید</h2>
                <p className="mt-1 text-xs leading-6 text-brand-navy-500 dark:text-brand-navy-300">
                  اگر این حساب وجود داشته باشد، کد تایید برای راه ارتباطی ثبت‌شده ارسال شده است.
                </p>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-brand-navy-700 dark:text-brand-navy-200">کد تایید</label>
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  value={resetCode}
                  onChange={(e) => setResetCode(e.target.value.replace(/\D/g, ""))}
                  placeholder="کد ۶ رقمی"
                  required
                  className="input-field"
                  dir="ltr"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-brand-navy-700 dark:text-brand-navy-200">رمز عبور جدید</label>
                <input
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  maxLength={72}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  className="input-field"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-brand-navy-700 dark:text-brand-navy-200">تکرار رمز عبور جدید</label>
                <input
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  maxLength={72}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="input-field"
                />
              </div>
              {resetError && (
                <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {resetError}
                </div>
              )}
              <button type="submit" disabled={resetLoading} className="btn-primary">
                {resetLoading ? "در حال تغییر رمز..." : "تغییر رمز عبور"}
              </button>
              <button
                type="button"
                onClick={() => { setResetError(""); setResetMode("request") }}
                className="w-full text-sm font-medium text-brand-blue-600 hover:text-brand-blue-700 dark:text-brand-blue-400"
              >
                تغییر شماره موبایل یا ایمیل
              </button>
            </form>
          )}

          {resetMode === "complete" && (
            <div className="space-y-4 text-center">
              <div>
                <h2 className="text-base font-bold text-brand-navy-800 dark:text-white">رمز عبور تغییر کرد</h2>
                <p className="mt-2 text-sm leading-6 text-brand-navy-500 dark:text-brand-navy-300">
                  اکنون می‌توانید با رمز عبور جدید وارد حساب خود شوید.
                </p>
              </div>
              <button
                type="button"
                onClick={() => { resetPasswordFlow(); setResetMode("login") }}
                className="btn-primary"
              >
                بازگشت به ورود
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        {resetMode === "login" && (
          <div className="border-t border-brand-navy-100 px-5 py-4 text-center dark:border-brand-navy-800">
            <p className="text-xs text-brand-navy-400">
              حساب کاربری ندارید؟{" "}
              <button
                onClick={() => { handleClose(); onSignUpClick?.() }}
                className="font-medium text-brand-blue-600 transition-colors hover:text-brand-blue-700 dark:text-brand-blue-400 dark:hover:text-brand-blue-300"
              >
                ثبت نام رایگان
              </button>
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
