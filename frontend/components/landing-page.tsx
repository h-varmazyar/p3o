"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { Footer } from "@/components/footer"
import { LoginDialog } from "@/components/login-dialog"
import { StructuredData } from "@/components/structured-data"
import { useAuth } from "@/lib/auth-context"
import { ShortenLinkDialog } from "@/components/dashboard/shorten-link-dialog"
import { useToast } from "@/components/ui/use-toast"
import { useRouter } from "next/navigation"
import { SignUpDialog } from "@/components/signup-dialog"

export function LandingPage() {
  const { isAuthenticated, logout } = useAuth()
  const [recentLinks, setRecentLinks] = useState<{ original: string; shortened: string; date: string }[]>([])
  const [pendingLink, setPendingLink] = useState<string | null>(null)
  const [isLoginDialogOpen, setIsLoginDialogOpen] = useState(false)
  const [isShortenDialogOpen, setIsShortenDialogOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { toast } = useToast()
  const router = useRouter()
  const [isSignUpDialogOpen, setIsSignUpDialogOpen] = useState(false)
  const faqItems = [
    {
      question: "کوتاه کننده لینک چیست؟",
      answer:
        "کوتاه کننده لینک ابزاری است که لینک‌های طولانی را به آدرس کوتاه‌تر و قابل اشتراک‌گذاری تبدیل می‌کند تا ارسال و مدیریت آن‌ها آسان‌تر شود.",
    },
    {
      question: "آیا P3O برای کوتاه کردن لینک رایگان است؟",
      answer:
        "بله، P3O امکان کوتاه کردن لینک‌ها را به‌صورت رایگان و سریع برای کاربران فراهم می‌کند و برای اشتراک‌گذاری در شبکه‌های اجتماعی و پیام‌رسان‌ها مناسب است.",
    },
    {
      question: "آیا لینک کوتاه شده امن است؟",
      answer:
        "بله، P3O تلاش می‌کند تا لینک‌های کوتاه شده را به‌صورت امن ارائه کند و تجربه‌ای روان و قابل اعتماد برای کاربران فراهم آورد.",
    },
    {
      question: "چطور می‌توانم از لینک کوتاه برای اشتراک‌گذاری استفاده کنم؟",
      answer:
        "پس از وارد کردن لینک اصلی، سرویس آن را کوتاه می‌کند و شما می‌توانید لینک کوتاه شده را در پیام‌رسان‌ها، شبکه‌های اجتماعی، ایمیل یا تبلیغات استفاده کنید.",
    },
  ]

  const handleLinkShorten = async (originalLink: string) => {
    if (!originalLink) return null

    setPendingLink(originalLink)

    if (!isAuthenticated) {
      setIsLoginDialogOpen(true)
      return null
    }

    setIsShortenDialogOpen(true)
    return null
  }

  const handleLoginSuccess = () => {
    if (pendingLink) {
      setIsShortenDialogOpen(true)
      localStorage.setItem("pendingLink", pendingLink)
      router.push("/dashboard")
    }
  }

  const handleShortenSuccess = (data: any) => {
    const newLink = {
      original: data.url,
      shortened: `p3o.ir/${data.key}`,
      date: new Date().toLocaleDateString("fa-IR"),
    }

    setRecentLinks([newLink, ...recentLinks.slice(0, 4)])
    setPendingLink(null)

    toast({
      title: "لینک با موفقیت کوتاه شد",
      description: `لینک کوتاه شما: ${newLink.shortened}`,
    })
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#F0EEDF] text-right text-[#1C1C1A]">
      <StructuredData
        faqItems={faqItems}
        breadcrumb={[
          { name: "صفحه اصلی", url: "https://p3o.ir" },
          { name: "کوتاه کننده لینک", url: "https://p3o.ir" },
        ]}
      />
      <Header
        isLoggedIn={isAuthenticated}
        onLogin={() => setIsLoginDialogOpen(true)}
        onSignUp={() => setIsSignUpDialogOpen(true)}
        onLogout={logout}
      />

      <main className="flex-grow">
        <Hero
          onLinkShorten={handleLinkShorten}
          recentLinks={recentLinks}
          isLoggedIn={isAuthenticated}
          isLoading={isLoading}
          error={error}
        />

        <Features />

        <section className="px-4 py-16 md:py-20">
          <div className="container mx-auto max-w-6xl">
            <div className="mb-10 text-center">
              <p className="mb-3 text-sm font-semibold text-[#16336F]">چرا P3O؟</p>
              <h2 className="text-3xl font-black md:text-4xl">کوتاه کردن لینک برای اشتراک‌گذاری سریع‌تر و حرفه‌ای‌تر</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  title: "برای شبکه‌های اجتماعی",
                  text: "لینک‌های کوتاه P3O برای پیام‌رسان‌ها و شبکه‌های اجتماعی مناسب‌اند و فضای کمتری اشغال می‌کنند و جذاب‌تر به نظر می‌رسند.",
                },
                {
                  title: "برای تبلیغات و کمپین‌ها",
                  text: "هنگام ارسال لینک در کمپین‌ها، تبلیغات و پیام‌های جمعی، لینک کوتاه باعث افزایش خوانایی و نرخ کلیک بهتر می‌شود.",
                },
                {
                  title: "برای تجربه کاربری بهتر",
                  text: "کاربران بدون نیاز به دیدن لینک‌های بلند و پیچیده، سریع‌تر به مقصد می‌رسند و تجربه مرور روان‌تری دارند.",
                },
              ].map((item) => (
                <div key={item.title} className="rounded-3xl border border-[#B1BFE2] bg-white p-6 shadow-sm transition-all duration-200 hover:shadow-md">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#16336F]/10 text-lg font-bold text-[#16336F]">
                    •
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-[#1C1C1A]">{item.title}</h3>
                  <p className="leading-8 text-[#1C1C1A]/70">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#1C1C1A] px-4 py-16 text-white md:py-20">
          <div className="container mx-auto max-w-5xl">
            <div className="mb-8 text-center">
              <p className="mb-3 text-sm font-semibold text-[#B1BFE2]">محتوای سئو</p>
              <h2 className="text-3xl font-black md:text-4xl">P3O یک کوتاه کننده لینک برای نیازهای واقعی کاربران است</h2>
            </div>

            <div className="space-y-5 text-lg leading-8 text-[#F0EEDF]">
              <p>
                اگر به دنبال سرویس کوتاه کننده لینک هستید، P3O یک گزینه ساده و کاربردی برای تبدیل URLهای طولانی به لینک‌های کوتاه، خوانا و آسان برای اشتراک‌گذاری است.
              </p>
              <p>
                بسیاری از کاربران ایرانی در جستجوی عبارت‌های مثل کوتاه کننده لینک، کوتاه کردن لینک، لینک کوتاه رایگان یا url shortener هستند. این نیاز زمانی شکل می‌گیرد که یک لینک طولانی باید برای ارسال در پیام‌رسان‌ها، شبکه‌های اجتماعی، ایمیل‌ها یا کمپین‌های تبلیغاتی کوتاه شود.
              </p>
              <p>
                P3O با تمرکز بر سرعت، سادگی و تجربه کاربری، تلاش می‌کند نتیجه‌ای حرفه‌ای برای این نیاز ارائه کند و به همین دلیل می‌تواند به‌ع��وان یک سرویس کوتاه‌کننده لینک معتبر در فضای آنلاین شناخته شود.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <LoginDialog
        isOpen={isLoginDialogOpen}
        onClose={() => setIsLoginDialogOpen(false)}
        pendingLink={pendingLink}
        onSuccess={handleLoginSuccess}
        onSignUpClick={() => setIsSignUpDialogOpen(true)}
      />
      <ShortenLinkDialog
        isOpen={isShortenDialogOpen}
        onClose={() => setIsShortenDialogOpen(false)}
        onSuccess={handleShortenSuccess}
        initialUrl={pendingLink || ""}
      />
      <SignUpDialog
        isOpen={isSignUpDialogOpen}
        onClose={() => setIsSignUpDialogOpen(false)}
        onLoginClick={() => setIsLoginDialogOpen(true)}
      />
    </div>
  )
}
