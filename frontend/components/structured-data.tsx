type FaqItem = {
  question: string
  answer: string
}

type BreadcrumbItem = {
  name: string
  url: string
}

export function StructuredData({
  faqItems = [],
  breadcrumb = [],
}: {
  faqItems?: FaqItem[]
  breadcrumb?: BreadcrumbItem[]
}) {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "P3O",
    url: "https://p3o.ir",
    description:
      "P3O سرویس کوتاه کننده لینک رایگان و سریع است؛ لینک‌های طولانی را به لینک‌های کوتاه، امن و قابل اشتراک‌گذاری تبدیل می‌کند.",
    inLanguage: "fa-IR",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://p3o.ir/?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  }

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "P3O",
    url: "https://p3o.ir",
    logo: "https://p3o.ir/logo.png",
    sameAs: ["https://p3o.ir", "https://x.com/p3o"],
    description:
      "P3O یک سرویس کوتاه‌کننده لینک برای تبدیل لینک‌های طولانی به لینک‌های کوتاه، امن و ساده برای اشتراک‌گذاری.",
    areaServed: "IR",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "support@p3o.ir",
      availableLanguage: ["Persian", "English"],
    },
  }

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "کوتاه کننده لینک P3O",
    serviceType: "کوتاه کردن لینک و مدیریت URL",
    provider: {
      "@type": "Organization",
      name: "P3O",
      url: "https://p3o.ir",
    },
    areaServed: "IR",
    url: "https://p3o.ir",
    description:
      "سرویس کوتاه کننده لینک رایگان و سریع برای تبدیل لینک‌های طولانی به URL کوتاه و قابل اشتراک‌گذاری.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "IRR",
      availability: "https://schema.org/InStock",
      category: "کوتاه کننده لینک",
    },
  }

  const breadcrumbJsonLd = breadcrumb.length
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: breadcrumb.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: item.url,
        })),
      }
    : null

  const faqJsonLd = faqItems.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      }
    : null

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      {breadcrumbJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      )}
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}
    </>
  )
}
