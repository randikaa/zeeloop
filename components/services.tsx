"use client"

import { memo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SERVICES } from "@/lib/constants"
import { getIcon } from "@/lib/icons"
import type { Service, ServiceItem } from "@/lib/types"

// Memoized service item component
const ServiceItemComponent = memo(({ item }: { item: ServiceItem }) => {
  const IconComponent = getIcon(item.icon as any)
  
  return (
    <li className="flex items-center gap-2 text-sm text-white/70">
      <IconComponent className="h-4 w-4 text-[#9ae600]/60 flex-shrink-0" />
      <span>{item.name}</span>
    </li>
  )
})

ServiceItemComponent.displayName = "ServiceItem"

// Memoized service card component
const ServiceCard = memo(({ service }: { service: Service }) => {
  const IconComponent = getIcon(service.icon as any)
  
  return (
    <Card className="liquid-glass border border-white/20 hover:border-[#9ae600]/50 transition-all">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-[#9ae600]/20 flex items-center justify-center">
            <IconComponent className="h-5 w-5 text-[#9ae600]" />
          </div>
          <CardTitle className="text-lg text-white">{service.category}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {service.items.map((item, i) => (
            <ServiceItemComponent key={`${item.name}-${i}`} item={item} />
          ))}
        </ul>
      </CardContent>
    </Card>
  )
})

ServiceCard.displayName = "ServiceCard"

export function Services() {
  return (
    <section id="services" className="container mx-auto px-4 py-16 sm:py-20">
      <div className="text-center mb-12">
        <div className="mx-auto mb-4 inline-flex items-center rounded-full px-3 py-1 text-xs font-medium text-white bg-[#9ae600]/30 border border-[#9ae600]/50">
          Our Services
        </div>
        <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          What We Build
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-white/60">
          End-to-end software solutions tailored to your business needs
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service, index) => (
          <ServiceCard key={`${service.category}-${index}`} service={service} />
        ))}
      </div>
    </section>
  )
}
