"use client"

import { Shield, Zap, Users, HeartHandshake } from "lucide-react"

const reasons = [
  {
    icon: Users,
    title: "Expertise",
    description: "Skilled developers with deep knowledge across modern technologies and frameworks.",
  },
  {
    icon: Zap,
    title: "Scalability",
    description: "Solutions built to grow with your business, from MVP to enterprise scale.",
  },
  {
    icon: Shield,
    title: "Security",
    description: "Enterprise-grade security practices baked into every line of code.",
  },
  {
    icon: HeartHandshake,
    title: "Long-term Support",
    description: "Ongoing maintenance, updates, and support to keep your systems running smoothly.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="container mx-auto px-4 py-16 sm:py-20">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          Why Choose <span className="text-[#9ae600]">ZEELOOP</span>
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {reasons.map((reason, index) => (
          <div
            key={index}
            className="relative p-6 rounded-2xl glass-border bg-[#1A1F3A]/60 text-center transition-all hover:bg-[#1A1F3A]/80"
          >
            <div className="mx-auto mb-4 h-14 w-14 rounded-2xl bg-[#9ae600]/20 flex items-center justify-center">
              <reason.icon className="h-7 w-7 text-[#9ae600]" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">{reason.title}</h3>
            <p className="text-sm text-white/60">{reason.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
