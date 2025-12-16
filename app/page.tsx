import { Suspense } from "react"
import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { LogoMarquee } from "@/components/logo-marquee"
import { Services } from "@/components/services"
import { WhyChooseUs } from "@/components/why-choose-us"
import { Process } from "@/components/process"
import { TechStack } from "@/components/tech-stack"
import { AppverseFooter } from "@/components/appverse-footer"
import { ErrorBoundary } from "@/components/error-boundary"
import { HeroSkeleton, ServicesSkeleton } from "@/components/ui/loading"
import Script from "next/script"
import { BRAND } from "@/lib/constants"
import { generateStructuredData } from "@/lib/utils"

// ✅ Force static generation for optimal performance
export const dynamic = "force-static"
export const revalidate = 3600 // Revalidate every hour

export default function Page() {
  // Generate structured data using utility function
  const organizationData = generateStructuredData({
    type: "Organization",
    name: BRAND.name,
    description: "Software engineering company specializing in web, mobile, AI, and automation solutions.",
    url: BRAND.url,
    image: `${BRAND.url}/og-image.jpg`,
  })

  const websiteData = generateStructuredData({
    type: "WebSite",
    name: BRAND.tagline,
    description: BRAND.description,
    url: BRAND.url,
  })

  return (
    <>
      <main className="min-h-[100dvh] text-white">
        <ErrorBoundary>
          <SiteHeader />
        </ErrorBoundary>
        
        <ErrorBoundary>
          <Suspense fallback={<HeroSkeleton />}>
            <Hero />
          </Suspense>
        </ErrorBoundary>
        
        <ErrorBoundary>
          <Features />
        </ErrorBoundary>
        
        <ErrorBoundary>
          <LogoMarquee />
        </ErrorBoundary>
        
        <ErrorBoundary>
          <Suspense fallback={<ServicesSkeleton />}>
            <Services />
          </Suspense>
        </ErrorBoundary>
        
        <ErrorBoundary>
          <WhyChooseUs />
        </ErrorBoundary>
        
        <ErrorBoundary>
          <Process />
        </ErrorBoundary>
        
        <ErrorBoundary>
          <TechStack />
        </ErrorBoundary>
        
        <ErrorBoundary>
          <AppverseFooter />
        </ErrorBoundary>
      </main>

      {/* Structured Data */}
      <Script
        id="organization-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationData),
        }}
      />
      
      <Script
        id="website-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteData),
        }}
      />
    </>
  )
}
