"use client"

import { useEffect, useState } from "react"
import { Star, Shield, Zap, Users, CheckCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface FeaturesContent {
  title: string
  subtitle: string
}

const defaultContent: FeaturesContent = {
  title: "What makes us the best studio for you.",
  subtitle: "Discover our unique approach to 3D animation",
}

export function Features() {
  const [content, setContent] = useState<FeaturesContent>(defaultContent)

  useEffect(() => {
    // Load content from localStorage
    const savedContent = localStorage.getItem("skitbit-content")
    if (savedContent) {
      try {
        const parsed = JSON.parse(savedContent)
        if (parsed.features) {
          setContent(parsed.features)
        }
      } catch (error) {
        console.error("Error parsing saved content:", error)
      }
    }
  }, [])

  return (
    <section id="features" className="container mx-auto px-4 py-16 sm:py-20">
      <h2 className="mb-8 text-center text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
        Why businesses trust ZEELOOP.
      </h2>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="hidden md:block liquid-glass border border-white/20">
          <CardHeader>
            <p className="text-[11px] tracking-widest text-white/80">EXPERTISE</p>
            <CardTitle className="mt-1 text-xl text-white">Full-stack excellence across all platforms</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-3 p-4 rounded-xl border border-white/10 bg-white/5">
                <Zap className="h-8 w-8 text-[#9ae600]" />
                <div>
                  <h4 className="font-semibold text-white">Fast Delivery</h4>
                  <p className="text-xs text-white/60">Agile development with rapid iterations</p>
                </div>
              </div>
              <div className="flex flex-col gap-3 p-4 rounded-xl border border-white/10 bg-white/5">
                <Shield className="h-8 w-8 text-[#9ae600]" />
                <div>
                  <h4 className="font-semibold text-white">Secure</h4>
                  <p className="text-xs text-white/60">Enterprise-grade security standards</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="liquid-glass border border-white/20">
          <CardHeader>
            <p className="text-[11px] tracking-widest text-white/80">CLIENT TRUST</p>
            <CardTitle className="mt-1 text-xl text-white">
              Their team delivered exactly what we needed — on time, on budget, and beyond expectations.
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-6 flex items-end gap-4">
              <div className="text-5xl font-bold text-[#9ae600]">4.9</div>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-[#9ae600] text-[#9ae600]" />
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 rounded-xl border border-white/10 bg-white/5">
                <Users className="h-6 w-6 text-[#9ae600]" />
                <div>
                  <div className="text-lg font-bold text-white">150+</div>
                  <p className="text-xs text-white/60">Projects Delivered</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl border border-white/10 bg-white/5">
                <CheckCircle className="h-6 w-6 text-[#9ae600]" />
                <div>
                  <div className="text-lg font-bold text-white">98%</div>
                  <p className="text-xs text-white/60">Client Satisfaction</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
