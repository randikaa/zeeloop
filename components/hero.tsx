import { memo } from "react"
import { Button } from "@/components/ui/button"
import { SERVICE_HIGHLIGHTS, BRAND } from "@/lib/constants"
import { getIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"
import type { ServiceHighlight } from "@/lib/types"

// Memoized service card for better performance
const ServiceCard = memo(({ title, description, icon }: ServiceHighlight) => {
  const IconComponent = getIcon(icon as any)
  
  return (
    <div className="relative rounded-[20px] glass-border bg-[#1A1F3A]/60 p-4 transition-all hover:bg-[#1A1F3A]/80">
      <div className="flex flex-col items-center text-center gap-3">
        <div className="h-12 w-12 rounded-xl bg-[#9ae600]/20 flex items-center justify-center">
          <IconComponent className="h-6 w-6 text-[#9ae600]" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">{title}</h3>
          <p className="mt-1 text-xs text-white/60">{description}</p>
        </div>
      </div>
    </div>
  )
})

ServiceCard.displayName = "ServiceCard"

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center py-14 sm:py-20">
          <h1 className="text-center text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            <span className="block">ENGINEERING</span>
            <span className="block text-[#9ae600] drop-shadow-[0_0_20px_rgba(154,230,0,0.35)]">
              SMART DIGITAL
            </span>
            <span className="block">SOLUTIONS</span>
          </h1>
          <p className="mt-6 max-w-2xl text-center text-lg text-white/70">
            {BRAND.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button asChild className="rounded-full bg-[#9ae600] px-6 text-black hover:bg-[#b8ff33]">
              <a href="#contact">Get a Quote</a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="rounded-full border-white/20 px-6 text-white hover:bg-white/10 bg-transparent"
            >
              <a href="#contact">Book a Consultation</a>
            </Button>
          </div>

          <div className="mt-10 grid w-full gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {SERVICE_HIGHLIGHTS.map((service, i) => (
              <ServiceCard key={`${service.title}-${i}`} {...service} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}


