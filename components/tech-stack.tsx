"use client"

import Image from "next/image"
import { memo } from "react"
import { TECH_STACKS } from "@/lib/constants"
import { cn } from "@/lib/utils"
import type { TechStack } from "@/lib/types"

// Image mapping for tech stacks
const TECH_IMAGES = {
  ai: "/artificial-intelligence-machine-learning-neural-ne.jpg",
  backend: "/backend-server-api-development-node-js-python-dark.jpg", 
  mobile: "/mobile-app-development-flutter-react-native-smartp.jpg",
  frontend: "/modern-frontend-development-react-next-js-code-edi.jpg",
  cloud: "/cloud-computing-aws-azure-infrastructure-dark-them.jpg",
} as const

// Memoized tech card component for better performance
const TechCard = memo(({ tech, image }: { tech: TechStack; image: string }) => {
  const isLarge = tech.size === "large"
  
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-3xl glass-border bg-[#1A1F3A]/60 transition-all duration-300 hover:border-[#9ae600]/50",
        isLarge && "md:col-span-2",
        isLarge && "lg:row-span-2"
      )}
    >
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={`${tech.title} Development`}
          fill
          sizes={isLarge ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 25vw"}
          className="object-cover opacity-30 group-hover:opacity-40 transition-opacity duration-300"
          priority={tech.id === "ai"} // Prioritize first visible image
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1F3A] via-[#1A1F3A]/70 to-transparent" />
      </div>
      <div className={cn(
        "relative h-full flex flex-col justify-end min-h-[200px]",
        isLarge ? "p-6" : "p-5"
      )}>
        <span className={cn(
          "text-[#9ae600] font-semibold uppercase tracking-wider mb-2",
          isLarge ? "text-sm mb-2" : "text-xs mb-1"
        )}>
          {tech.title}
        </span>
        <h3 className={cn(
          "font-bold text-white mb-2",
          isLarge ? "text-2xl" : "text-lg"
        )}>
          {tech.category}
        </h3>
        {isLarge && (
          <p className="text-white/60 text-sm mb-4">{tech.description}</p>
        )}
        <div className="flex flex-wrap gap-1.5">
          {tech.techs.slice(0, isLarge ? 5 : 3).map((techName) => (
            <span
              key={techName}
              className={cn(
                "font-medium text-white bg-white/10 border border-white/20 rounded-full backdrop-blur-sm",
                isLarge 
                  ? "px-3 py-1.5 text-xs" 
                  : "px-2 py-1 text-[10px] text-white/80"
              )}
            >
              {techName}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
})

TechCard.displayName = "TechCard"

export function TechStack() {
  // Optimized order for better visual balance
  const orderedTechs = [
    TECH_STACKS.ai,
    TECH_STACKS.backend, 
    TECH_STACKS.mobile,
    TECH_STACKS.frontend,
    TECH_STACKS.cloud,
  ]

  return (
    <section id="tech" className="container mx-auto px-4 py-16 sm:py-20">
      <div className="text-center mb-12">
        <div className="mx-auto mb-4 inline-flex items-center rounded-full px-3 py-1 text-xs font-medium text-white bg-[#9ae600]/30 border border-[#9ae600]/50">
          Technology Stack
        </div>
        <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          Built with Modern Tech
        </h2>
        <p className="mt-4 text-lg text-white/60 max-w-2xl mx-auto">
          We leverage cutting-edge technologies to deliver exceptional digital experiences
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[minmax(200px,auto)]">
        {orderedTechs.map((tech) => (
          <TechCard 
            key={tech.id} 
            tech={tech} 
            image={TECH_IMAGES[tech.id]} 
          />
        ))}
      </div>
    </section>
  )
}
