"use client"

import { useState } from "react"
import { Settings2, Bell, Code2, Copy, Check, Eye, EyeOff, RefreshCw } from "lucide-react"

type Tab = "account" | "notifications" | "api"

export default function SettingsPage() {
  const [tab, setTab] = useState<Tab>("account")
  const [showApiKey, setShowApiKey] = useState(false)
  const [copiedKey, setCopiedKey] = useState(false)

  // Notification states
  const [emailNotif, setEmailNotif] = useState(true)
  const [visitNotif, setVisitNotif] = useState(false)
  const [securityNotif, setSecurityNotif] = useState(true)
  const [marketingNotif, setMarketingNotif] = useState(false)

  const mockApiKey = "sk_live_p3o_51KjLdKXp7..."

  const handleCopyKey = () => {
    navigator.clipboard.writeText(mockApiKey)
    setCopiedKey(true)
    setTimeout(() => setCopiedKey(false), 2000)
  }

  const tabs = [
    { key: "account" as Tab, label: "حساب کاربری", icon: Settings2 },
    { key: "notifications" as Tab, label: "اعلان‌ها", icon: Bell },
    { key: "api" as Tab, label: "API", icon: Code2 },
  ] as const

  function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
    return (
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus:outline-none focus:ring-2 focus:ring-brand-blue-500/40 ${
          checked ? "bg-brand-blue-600 dark:bg-brand-blue-500" : "bg-brand-navy-200 dark:bg-brand-navy-700"
        }`}
      >
        <span
          className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
            checked ? "translate-x-0" : "translate-x-4"
          }`}
        />
      </button>
    )
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-xl font-bold text-brand-navy-800 dark:text-white">تنظیمات</h1>
        <p className="mt-0.5 text-sm text-brand-navy-500 dark:text-brand-navy-400">
          تنظیمات حساب کاربری و اعلان‌های خود را مدیریت کنید
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 rounded-xl border border-brand-navy-100 bg-brand-navy-50 p-1 w-fit dark:border-brand-navy-800 dark:bg-brand-navy-900">
        {tabs.map(({ key, label, icon: Icon }) => (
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

      {/* Account tab */}
      {tab === "account" && (
        <div className="max-w-lg rounded-xl border border-brand-navy-100 bg-white shadow-card dark:border-brand-navy-800 dark:bg-brand-navy-900 dark:shadow-card-dark">
          <div className="border-b border-brand-navy-100 px-5 py-4 dark:border-brand-navy-800">
            <h3 className="text-sm font-semibold text-brand-navy-800 dark:text-white">تنظیمات حساب</h3>
            <p className="text-xs text-brand-navy-400">اطلاعات کاربری پیش‌فرض</p>
          </div>
          <div className="space-y-4 p-5">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-brand-navy-700 dark:text-brand-navy-200">نام کاربری</label>
              <input defaultValue="user123" className="input-field" dir="ltr" />
              <p className="text-xs text-brand-navy-400">نام کاربری در URL پروفایل شما نمایش داده می‌شود.</p>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-brand-navy-700 dark:text-brand-navy-200">دامنه پیش‌فرض</label>
              <input defaultValue="p3o.ir" className="input-field" dir="ltr" />
              <p className="text-xs text-brand-navy-400">دامنه‌ای که به‌صورت پیش‌فرض برای کوتاه کردن لینک‌ها استفاده می‌شود.</p>
            </div>
            <div className="flex justify-start pt-2">
              <button className="btn-action-primary">ذخیره تغییرات</button>
            </div>
          </div>
        </div>
      )}

      {/* Notifications tab */}
      {tab === "notifications" && (
        <div className="max-w-lg rounded-xl border border-brand-navy-100 bg-white shadow-card dark:border-brand-navy-800 dark:bg-brand-navy-900 dark:shadow-card-dark">
          <div className="border-b border-brand-navy-100 px-5 py-4 dark:border-brand-navy-800">
            <h3 className="text-sm font-semibold text-brand-navy-800 dark:text-white">تنظیمات اعلان‌ها</h3>
            <p className="text-xs text-brand-navy-400">نحوه دریافت اعلان‌ها را انتخاب کنید</p>
          </div>
          <div className="divide-y divide-brand-navy-50 dark:divide-brand-navy-800">
            {[
              { label: "اعلان‌های ایمیلی", desc: "دریافت اعلان‌ها از طریق ایمیل", checked: emailNotif, onChange: setEmailNotif },
              { label: "اعلان بازدید لینک‌ها", desc: "دریافت اعلان هنگام بازدید از لینک‌های شما", checked: visitNotif, onChange: setVisitNotif },
              { label: "اعلان‌های امنیتی", desc: "دریافت اعلان‌های مربوط به امنیت حساب کاربری", checked: securityNotif, onChange: setSecurityNotif },
              { label: "ایمیل‌های بازاریابی", desc: "دریافت اخبار و پیشنهادات ویژه از طریق ایمیل", checked: marketingNotif, onChange: setMarketingNotif },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between gap-4 px-5 py-4">
                <Toggle checked={item.checked} onChange={item.onChange} />
                <div className="flex-1 text-right">
                  <p className="text-sm font-medium text-brand-navy-700 dark:text-brand-navy-200">{item.label}</p>
                  <p className="text-xs text-brand-navy-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-brand-navy-100 px-5 py-4 dark:border-brand-navy-800">
            <button className="btn-action-primary w-auto">ذخیره تغییرات</button>
          </div>
        </div>
      )}

      {/* API tab */}
      {tab === "api" && (
        <div className="space-y-4 max-w-lg">
          <div className="rounded-xl border border-brand-navy-100 bg-white shadow-card dark:border-brand-navy-800 dark:bg-brand-navy-900 dark:shadow-card-dark">
            <div className="border-b border-brand-navy-100 px-5 py-4 dark:border-brand-navy-800">
              <h3 className="text-sm font-semibold text-brand-navy-800 dark:text-white">کلید API</h3>
              <p className="text-xs text-brand-navy-400">برای احراز هویت درخواست‌های API از این کلید استفاده کنید</p>
            </div>
            <div className="p-5 space-y-3">
              <div className="flex gap-2">
                <input
                  type={showApiKey ? "text" : "password"}
                  value={mockApiKey}
                  readOnly
                  dir="ltr"
                  className="input-field flex-1 font-mono text-xs"
                />
                <button
                  onClick={() => setShowApiKey(!showApiKey)}
                  className="btn-secondary"
                  title={showApiKey ? "پنهان کردن" : "نمایش"}
                >
                  {showApiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
                <button onClick={handleCopyKey} className="btn-secondary" title="کپی">
                  {copiedKey ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
              <p className="text-xs text-brand-navy-400">
                این کلید را در جای امنی نگهداری کنید و با کسی به اشتراک نگذارید.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-brand-navy-100 bg-white shadow-card dark:border-brand-navy-800 dark:bg-brand-navy-900 dark:shadow-card-dark">
            <div className="border-b border-brand-navy-100 px-5 py-4 dark:border-brand-navy-800">
              <h3 className="text-sm font-semibold text-brand-navy-800 dark:text-white">کلیدهای فعال</h3>
            </div>
            <div className="divide-y divide-brand-navy-50 dark:divide-brand-navy-800">
              {[
                { name: "کلید اصلی", created: "۱۴۰۲/۰۱/۱۵" },
                { name: "کلید توسعه", created: "۱۴۰۲/۰۲/۱۰" },
              ].map((k) => (
                <div key={k.name} className="flex items-center justify-between px-5 py-3.5">
                  <button className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-50 dark:border-red-900/50 dark:text-red-400 dark:hover:bg-red-950/30">
                    لغو
                  </button>
                  <div className="text-right">
                    <p className="text-sm font-medium text-brand-navy-700 dark:text-brand-navy-200">{k.name}</p>
                    <p className="text-xs text-brand-navy-400">ایجاد شده در {k.created}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-brand-navy-100 px-5 py-4 dark:border-brand-navy-800">
              <button className="btn-action-primary w-auto">
                <RefreshCw className="h-4 w-4" />
                ایجاد کلید جدید
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
