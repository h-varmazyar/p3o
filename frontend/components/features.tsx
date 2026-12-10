import { Zap, Shield, BarChart, Globe, Clock, Smartphone } from "lucide-react"

export function Features() {
  const features = [
    {
      icon: <Zap className="h-10 w-10 text-[#16336F]" />,
      title: "سرعت بالا",
      description: "لینک‌های با پاسخ‌گویی سریع و تجربه‌ای روان در هر تعامل",
    },
    {
      icon: <Shield className="h-10 w-10 text-[#16336F]" />,
      title: "امن و قابل اعتماد",
      description: "محافظت بهتر و اطمینان بیشتر در استفاده روزمره کاربران",
    },
    {
      icon: <BarChart className="h-10 w-10 text-[#16336F]" />,
      title: "آمار پیشرفته",
      description: "پیگیری رفتار کاربران و سنجش بهتر عملکرد لینک‌ها",
    },
    {
      icon: <Globe className="h-10 w-10 text-[#16336F]" />,
      title: "جهانی",
      description: "پشتیبانی از استفاده در سراسر جهان و تجربه یکپارچه",
    },
    {
      icon: <Clock className="h-10 w-10 text-[#16336F]" />,
      title: "لینک‌های دائمی",
      description: "دسترسی پایدار و بدون دردسر برای اشتراک‌گذاری بلندمدت",
    },
    {
      icon: <Smartphone className="h-10 w-10 text-[#16336F]" />,
      title: "سازگار با موبایل",
      description: "تجربه روان و تمیز در دسکتاپ، موبایل و تبلت",
    },
  ]

  return (
    <section id="features" className="px-4 py-16 md:py-24">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-12 text-center md:mb-16">
          <p className="mb-3 text-sm font-semibold text-[#16336F]">چرا P3O؟</p>
          <h2 className="text-3xl font-black md:text-4xl">چرا P3O را برای کوتاه کردن لینک انتخاب می‌کنید؟</h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-[#1C1C1A]/70">
            اگر به دنبال یک کوتاه‌کننده لینک رایگان، سریع و قابل اعتماد هستید، P3O راه‌حل حرفه‌ای برای کوتاه کردن لینک‌ها و مدیریت اشتراک‌گذاری آن‌ها است.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group rounded-3xl border border-[#B1BFE2] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#16336F]/30 hover:shadow-[0_20px_40px_rgba(22,51,111,0.08)]"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#16336F]/5 group-hover:bg-[#16336F]/10">
                {feature.icon}
              </div>
              <h3 className="mb-3 text-xl font-bold text-[#1C1C1A]">{feature.title}</h3>
              <p className="leading-8 text-[#1C1C1A]/60">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-4xl rounded-[30px] border border-[#B1BFE2] bg-white p-6 shadow-sm md:p-8">
          <h3 className="mb-4 text-2xl font-black text-[#1C1C1A]">کاربردهای P3O در دنیای واقعی</h3>
          <div className="grid gap-6 leading-8 text-[#1C1C1A]/60 md:grid-cols-2">
            <p>
              در شرایطی که یک لینک طولانی باید در پیام‌رسان، شبکه.social، ایمیل یا فروشگاه آنلاین به اشتراک گذاشته شود، کوتاه کردن لینک ابزاری ضروری است.
            </p>
            <p>
              P3O تلاش می‌کند این فرآیند را ساده‌تر، سریع‌تر و قابل اعتمادتر کند تا کاربران بدون دردستر لینک‌هایی کوتاه و قابل‌اعتماد برای هر هدفی داشته باشند.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
