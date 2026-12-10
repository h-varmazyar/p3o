"use client"

import { useState, useEffect } from "react"
import { AlertCircle, CheckCircle2, User, Lock } from "lucide-react"
import { apiRequest } from "@/lib/api-helpers"

interface UserInfo {
  first_name: string
  last_name: string
  email: string
  mobile: string
  is_verified: boolean
}

type Tab = "profile" | "password"

function Alert({ type, message }: { type: "success" | "error"; message: string }) {
  return (
    <div className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm ${
      type === "success"
        ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-300"
        : "border-red-200 bg-red-50 text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300"
    }`}>
      {type === "success" ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <AlertCircle className="h-4 w-4 shrink-0" />}
      {message}
    </div>
  )
}

export default function ProfilePage() {
  const [tab, setTab] = useState<Tab>("profile")
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState<{ type: "success" | "error"; text: string } | null>(null)

  // Form
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")

  // Password
  const [oldPw, setOldPw] = useState("")
  const [newPw, setNewPw] = useState("")
  const [confirmPw, setConfirmPw] = useState("")
  const [pwMsg, setPwMsg] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const [savingPw, setSavingPw] = useState(false)

  useEffect(() => {
    apiRequest<UserInfo>("/v1/users/info")
      .then((data) => {
        setUserInfo(data)
        setFirstName(data.first_name || "")
        setLastName(data.last_name || "")
        setEmail(data.email || "")
      })
      .catch((e) => setMsg({ type: "error", text: e.message }))
      .finally(() => setLoading(false))
  }, [])

  const getInitials = () => {
    if (!userInfo) return "ک"
    const f = userInfo.first_name || ""
    const l = userInfo.last_name || ""
    if (f && l) return `${f[0]}${l[0]}`
    if (f) return f.substring(0, 2)
    if (userInfo.email) return userInfo.email.substring(0, 2).toUpperCase()
    return "ک"
  }

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setMsg(null)
    setSaving(true)
    try {
      await apiRequest("/v1/users/edit", {
        method: "PATCH",
        body: JSON.stringify({ first_name: firstName, last_name: lastName, email }),
      })
      setMsg({ type: "success", text: "اطلاعات با موفقیت به‌روزرسانی شد" })
    } catch (e: any) {
      setMsg({ type: "error", text: e.message })
    } finally {
      setSaving(false)
    }
  }

  const handlePasswordSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setPwMsg(null)
    if (newPw !== confirmPw) {
      setPwMsg({ type: "error", text: "رمز عبور جدید و تکرار آن مطابقت ندارند" })
      return
    }
    setSavingPw(true)
    try {
      await apiRequest("/v1/users/change-password", {
        method: "PATCH",
        body: JSON.stringify({ old_password: oldPw, new_password: newPw }),
      })
      setOldPw(""); setNewPw(""); setConfirmPw("")
      setPwMsg({ type: "success", text: "رمز عبور با موفقیت تغییر کرد" })
    } catch (e: any) {
      setPwMsg({ type: "error", text: e.message })
    } finally {
      setSavingPw(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-xl font-bold text-brand-navy-800 dark:text-white">پروفایل</h1>
        <p className="mt-0.5 text-sm text-brand-navy-500 dark:text-brand-navy-400">
          اطلاعات حساب کاربری خود را مدیریت کنید
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 rounded-xl border border-brand-navy-100 bg-brand-navy-50 p-1 w-fit dark:border-brand-navy-800 dark:bg-brand-navy-900">
        {([
          { key: "profile" as Tab, label: "اطلاعات شخصی", icon: User },
          { key: "password" as Tab, label: "تغییر رمز عبور", icon: Lock },
        ] as const).map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
              tab === key
                ? "bg-brand-blue-600 text-white dark:bg-brand-blue-500"
                : "text-brand-navy-600 hover:bg-brand-navy-100 dark:text-brand-navy-300 dark:hover:bg-brand-navy-800"
            }`}
          >
            <Icon className="h-4 w-4" strokeWidth={2} />
            {label}
          </button>
        ))}
      </div>

      {/* Profile tab */}
      {tab === "profile" && (
        <div className="rounded-xl border border-brand-navy-100 bg-white shadow-card dark:border-brand-navy-800 dark:bg-brand-navy-900 dark:shadow-card-dark">
          <div className="border-b border-brand-navy-100 px-5 py-4 dark:border-brand-navy-800">
            <h3 className="text-sm font-semibold text-brand-navy-800 dark:text-white">اطلاعات شخصی</h3>
            <p className="text-xs text-brand-navy-400">پروفایل عمومی خود را ویرایش کنید</p>
          </div>
          <div className="p-5">
            {loading ? (
              <div className="flex h-40 items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-navy-200 border-t-brand-blue-500" />
              </div>
            ) : (
              <form onSubmit={handleProfileSave} className="space-y-5">
                {/* Avatar */}
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-blue-100 text-xl font-semibold text-brand-blue-700 dark:bg-brand-blue-950/50 dark:text-brand-blue-300">
                    {getInitials()}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-brand-navy-800 dark:text-white">
                      {firstName || lastName ? `${firstName} ${lastName}`.trim() : "بدون نام"}
                    </p>
                    <p dir="ltr" className="text-xs text-brand-navy-400">{userInfo?.email}</p>
                  </div>
                </div>

                {/* Fields */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-brand-navy-700 dark:text-brand-navy-200">نام</label>
                    <input
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="input-field"
                      placeholder="نام خود را وارد کنید"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-brand-navy-700 dark:text-brand-navy-200">نام خانوادگی</label>
                    <input
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="input-field"
                      placeholder="نام خانوادگی خود را وارد کنید"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-brand-navy-700 dark:text-brand-navy-200">ایمیل</label>
                  <input
                    type="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-field text-left"
                    placeholder="email@example.com"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-brand-navy-700 dark:text-brand-navy-200">شماره موبایل</label>
                  <div className="relative">
                    <input
                      dir="ltr"
                      value={userInfo?.mobile || ""}
                      disabled
                      className="input-field cursor-not-allowed text-left opacity-60"
                    />
                    {userInfo?.is_verified && (
                      <div className="absolute left-3 top-1/2 -translate-y-1/2">
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" />
                          تایید شده
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {msg && <Alert type={msg.type} message={msg.text} />}

                <div className="flex justify-start">
                  <button type="submit" disabled={saving} className="btn-action-primary">
                    {saving ? "در حال ذخیره..." : "ذخیره تغییرات"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Password tab */}
      {tab === "password" && (
        <div className="rounded-xl border border-brand-navy-100 bg-white shadow-card dark:border-brand-navy-800 dark:bg-brand-navy-900 dark:shadow-card-dark">
          <div className="border-b border-brand-navy-100 px-5 py-4 dark:border-brand-navy-800">
            <h3 className="text-sm font-semibold text-brand-navy-800 dark:text-white">تغییر رمز عبور</h3>
            <p className="text-xs text-brand-navy-400">رمز عبور خود را به‌روز کنید</p>
          </div>
          <div className="p-5">
            <form onSubmit={handlePasswordSave} className="max-w-md space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-brand-navy-700 dark:text-brand-navy-200">رمز عبور فعلی</label>
                <input
                  type="password"
                  value={oldPw}
                  onChange={(e) => setOldPw(e.target.value)}
                  required
                  className="input-field"
                  placeholder="••••••••"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-brand-navy-700 dark:text-brand-navy-200">رمز عبور جدید</label>
                <input
                  type="password"
                  value={newPw}
                  onChange={(e) => setNewPw(e.target.value)}
                  required
                  className="input-field"
                  placeholder="••••••••"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-brand-navy-700 dark:text-brand-navy-200">تکرار رمز عبور جدید</label>
                <input
                  type="password"
                  value={confirmPw}
                  onChange={(e) => setConfirmPw(e.target.value)}
                  required
                  className={`input-field ${confirmPw && newPw !== confirmPw ? "border-red-400 focus:border-red-500 focus:ring-red-500/25" : ""}`}
                  placeholder="••••••••"
                />
                {confirmPw && newPw !== confirmPw && (
                  <p className="text-xs text-red-500">رمز عبور جدید و تکرار آن مطابقت ندارند</p>
                )}
              </div>

              {pwMsg && <Alert type={pwMsg.type} message={pwMsg.text} />}

              <button type="submit" disabled={savingPw} className="btn-action-primary">
                {savingPw ? "در حال ذخیره..." : "تغییر رمز عبور"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
