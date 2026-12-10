"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { LandingHeader } from "./landing-header"
import { LandingHero } from "./landing-hero"
import { LandingFeatures } from "./landing-features"
import { LandingPricing } from "./landing-pricing"
import { LandingFaq } from "./landing-faq"
import { LandingFooter } from "./landing-footer"
import { LoginDialog } from "@/components/login-dialog"
import { SignUpDialog } from "@/components/signup-dialog"
import { ShortenLinkDialog } from "@/components/dashboard/shorten-link-dialog"
import { StructuredData } from "@/components/structured-data"

const faqItems = [
  {
    question: "کوتاه کننده لینک چیست؟",
    answer: "کوتاه‌کننده لینک ابزاری است که URLهای طولانی را به آدرس‌های کوتاه‌تر تبدیل می‌کند.",
  },
  {
    question: "آیا P3O رایگان است؟",
    answer: "بله، طرح رایگان P3O امکان کوتاه‌سازی تا ۵۰ لینک در ماه را بدون هیچ هزینه‌ای فراهم می‌کند.",
  },
  {
    question: "آیا لینک کوتاه شده امن است؟",
    answer: "بله، P3O از پروتکل HTTPS استفاده می‌کند و لینک‌های شما در سرورهای امن نگهداری می‌شوند.",
  },
  {
    question: "چطور می‌توانم از لینک کوتاه استفاده کنم؟",
    answer: "لینک اصلی را در کادر بالای صفحه وارد کنید، P3O آن را کوتاه کرده و کد QR اختصاصی نیز تولید می‌کند.",
  },
]

export function NewLandingPage() {
  const { isAuthenticated, logout } = useAuth()
  const router = useRouter()
  const [recentLinks, setRecentLinks] = useState<{ original: string; shortened: string; date: string }[]>([])
  const [pendingLink, setPendingLink] = useState<string | null>(null)
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [isSignUpOpen, setIsSignUpOpen] = useState(false)
  const [isShortenOpen, setIsShortenOpen] = useState(false)
  const [isLoading] = useState(false)
  const [error] = useState<string | null>(null)

  const handleLinkShorten = (url: string) => {
    setPendingLink(url)
    if (!isAuthenticated) {
      setIsLoginOpen(true)
    } else {
      setIsShortenOpen(true)
    }
  }

  const handleLoginSuccess = () => {
    if (pendingLink) {
      localStorage.setItem("pendingLink", pendingLink)
      router.push("/dashboard")
    }
  }

  const handleShortenSuccess = (data: any) => {
    setRecentLinks((prev) => [
      {
        original: data.url,
        shortened: `p3o.ir/${data.key}`,
        date: new Date().toLocaleDateString("fa-IR"),
      },
      ...prev.slice(0, 4),
    ])
    setPendingLink(null)
  }

  return (
    <div dir="rtl" className="min-h-screen text-right">
      <StructuredData
        faqItems={faqItems}
        breadcrumb={[{ name: "صفحه اصلی", url: "https://p3o.ir" }]}
      />
      <LandingHeader
        isLoggedIn={isAuthenticated}
        onLogin={() => setIsLoginOpen(true)}
        onSignUp={() => setIsSignUpOpen(true)}
        onLogout={logout}
      />
      <main>
        <LandingHero
          onLinkShorten={handleLinkShorten}
          recentLinks={recentLinks}
          isLoggedIn={isAuthenticated}
          isLoading={isLoading}
          error={error}
        />
        <LandingFeatures />
        <LandingPricing />
        <LandingFaq />
      </main>
      <LandingFooter />

      <LoginDialog
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        pendingLink={pendingLink}
        onSuccess={handleLoginSuccess}
        onSignUpClick={() => { setIsLoginOpen(false); setIsSignUpOpen(true) }}
      />
      <SignUpDialog
        isOpen={isSignUpOpen}
        onClose={() => setIsSignUpOpen(false)}
        onLoginClick={() => { setIsSignUpOpen(false); setIsLoginOpen(true) }}
      />
      <ShortenLinkDialog
        isOpen={isShortenOpen}
        onClose={() => setIsShortenOpen(false)}
        onSuccess={handleShortenSuccess}
        initialUrl={pendingLink || ""}
      />
    </div>
  )
}
