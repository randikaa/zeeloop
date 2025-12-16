"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { useState } from "react"
import { Building2, Briefcase, Rocket, Store, Factory } from "lucide-react"

export function LogoMarquee() {
  const [pausedRow, setPausedRow] = useState<string | null>(null)

  const audiences = [
    { name: "Startups", icon: Rocket },
    { name: "SMBs", icon: Store },
    { name: "Enterprises", icon: Building2 },
    { name: "Founders", icon: Briefcase },
    { name: "Product Owners", icon: Factory },
    { name: "Tech Companies", icon: Building2 },
    { name: "E-commerce", icon: Store },
    { name: "SaaS", icon: Rocket },
  ]

  const secondRowAudiences = [
    { name: "Healthcare", icon: Building2 },
    { name: "Finance", icon: Briefcase },
    { name: "Education", icon: Factory },
    { name: "Logistics", icon: Store },
    { name: "Real Estate", icon: Building2 },
    { name: "Manufacturing", icon: Factory },
    { name: "Retail", icon: Store },
    { name: "Media", icon: Rocket },
  ]

  const AudienceCard = ({ item, rowId }: { item: { name: string; icon: React.ElementType }; rowId: string }) => (
    <div
      className="flex-shrink-0 mx-3"
      onMouseEnter={() => setPausedRow(rowId)}
      onMouseLeave={() => setPausedRow(null)}
    >
      <div className="w-28 h-20 sm:w-32 sm:h-24 lg:w-36 lg:h-28 rounded-2xl bg-[#1A1F3A]/60 border border-white/20 backdrop-blur-xl flex flex-col items-center justify-center gap-2 overflow-hidden transition-all hover:bg-[#1A1F3A]/80 hover:border-[#9ae600]/50">
        <item.icon className="h-6 w-6 text-[#9ae600]" />
        <span className="text-xs font-medium text-white/80">{item.name}</span>
      </div>
    </div>
  )

  return (
    <section className="text-white py-16 sm:py-20 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-between mb-12 sm:flex-row sm:items-center">
          <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl text-center sm:text-left">
            Serving <span className="text-[#9ae600]">diverse</span>
            <br />
            industries
          </h2>
          <Button
            variant="outline"
            className="mt-4 sm:mt-0 liquid-glass hover:liquid-glass-enhanced text-white border-white/20 bg-transparent"
          >
            Learn More
          </Button>
        </div>

        {/* Marquee */}
        <div className="relative">
          {/* First Row - Scrolling Right */}
          <div className="flex overflow-hidden mb-6 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div
              className="flex animate-scroll-right whitespace-nowrap"
              style={{
                animationPlayState: pausedRow === "first" ? "paused" : "running",
                width: "max-content",
              }}
            >
              {[...audiences, ...audiences, ...audiences].map((item, index) => (
                <AudienceCard key={`first-${index}`} item={item} rowId="first" />
              ))}
            </div>
          </div>

          {/* Second Row - Scrolling Left */}
          <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div
              className="flex animate-scroll-left whitespace-nowrap"
              style={{
                animationPlayState: pausedRow === "second" ? "paused" : "running",
                width: "max-content",
              }}
            >
              {[...secondRowAudiences, ...secondRowAudiences, ...secondRowAudiences].map((item, index) => (
                <AudienceCard key={`second-${index}`} item={item} rowId="second" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
