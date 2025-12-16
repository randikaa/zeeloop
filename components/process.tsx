"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { Search, Palette, Code, TestTube, Rocket, HeartHandshake } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "Discover",
    description:
      "We dive deep into understanding your business needs, goals, and target audience to create a solid foundation.",
  },
  {
    icon: Palette,
    title: "Design",
    description: "Our designers craft intuitive, beautiful user experiences that align with your brand identity.",
  },
  {
    icon: Code,
    title: "Build",
    description: "We develop robust, scalable solutions using cutting-edge technologies and best practices.",
  },
  {
    icon: TestTube,
    title: "Test",
    description: "Rigorous quality assurance ensures your product is reliable, secure, and performs flawlessly.",
  },
  {
    icon: Rocket,
    title: "Launch",
    description: "We deploy your solution with confidence, ensuring a smooth transition to production.",
  },
  {
    icon: HeartHandshake,
    title: "Support",
    description: "Ongoing maintenance, updates, and support to keep your solution running at its best.",
  },
]

const stats = [
  { value: "150+", label: "Projects Delivered" },
  { value: "50+", label: "Happy Clients" },
  { value: "8+", label: "Years Experience" },
  { value: "99%", label: "Client Satisfaction" },
]

export function Process() {
  const [activeStep, setActiveStep] = useState(0)
  const [lineProgress, setLineProgress] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const stepsContainerRef = useRef<HTMLDivElement>(null)
  const stepRefs = useRef<(HTMLDivElement | null)[]>([])

  // Use Intersection Observer for more reliable scroll detection
  useEffect(() => {
    const observers: IntersectionObserver[] = []

    stepRefs.current.forEach((stepRef, index) => {
      if (stepRef) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setActiveStep(index)
                const progressPerStep = 100 / Math.max(1, steps.length - 1)
                const progress = Math.min(100, index * progressPerStep)
                setLineProgress(progress)

              }
            })
          },
          {
            threshold: 0.5, // Trigger when 50% of the step is visible
            rootMargin: '-20% 0px -20% 0px' // Trigger when step is in the middle 60% of viewport
          }
        )
        
        observer.observe(stepRef)
        observers.push(observer)
      }
    })

    return () => {
      observers.forEach(observer => observer.disconnect())
    }
  }, [])

  // Fallback scroll handler
  const handleScroll = useCallback(() => {
    if (!stepsContainerRef.current || stepRefs.current.length === 0) return

    const windowHeight = window.innerHeight
    const triggerPoint = windowHeight * 0.6

    let newActiveStep = 0
    
    stepRefs.current.forEach((stepRef, index) => {
      if (stepRef) {
        const stepRect = stepRef.getBoundingClientRect()
        const stepTop = stepRect.top
        const stepBottom = stepRect.bottom
        
        if (stepTop < triggerPoint && stepBottom > 0) {
          newActiveStep = index
        }
      }
    })

    newActiveStep = Math.min(newActiveStep, steps.length - 1)
    
    if (newActiveStep !== activeStep) {
      setActiveStep(newActiveStep)
      const progressPerStep = 100 / Math.max(1, steps.length - 1)
      const progress = Math.min(100, newActiveStep * progressPerStep)
      setLineProgress(progress)
    }
  }, [activeStep])

  useEffect(() => {
    const scrollListener = () => {
      requestAnimationFrame(handleScroll)
    }
    
    window.addEventListener("scroll", scrollListener, { passive: true })
    
    return () => {
      window.removeEventListener("scroll", scrollListener)
    }
  }, [handleScroll])

  return (
    <section id="process" ref={sectionRef} className="container mx-auto px-4 py-20 sm:py-28">
      <div className="text-center mb-16">
        <div
          className="mx-auto mb-4 inline-flex items-center rounded-full px-3 py-1 text-xs font-medium text-white"
          style={{ backgroundColor: "rgba(154, 230, 0, 0.3)", border: "1px solid rgba(154, 230, 0, 0.5)" }}
        >
          How We Work
        </div>
        <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl text-balance">
          Building Success Together
        </h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        {/* Left Side - Company Stats */}
        <div className="lg:sticky lg:top-32">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Proven Track Record of <span className="text-[#9ae600]">Excellence</span>
              </h3>
              <p className="text-white/70 text-base leading-relaxed">
                With years of experience delivering exceptional digital solutions, we've helped businesses transform
                their ideas into reality. Our numbers speak for themselves.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#9ae600]/30 transition-all duration-300"
                >
                  <div className="text-3xl sm:text-4xl font-extrabold text-[#9ae600] mb-1">{stat.value}</div>
                  <div className="text-sm text-white/60">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Progress Indicator */}
            <div className="hidden lg:flex items-center gap-2 pt-4">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    index <= activeStep ? "bg-[#9ae600] w-8" : "bg-white/20 w-4"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Side - Process Steps */}
        <div ref={stepsContainerRef} className="relative">
          <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-white/10 hidden sm:block overflow-hidden">
            {/* Animated progress line */}
            <div
              className="absolute left-0 top-0 w-full bg-[#9ae600] transition-all duration-200 ease-out"
              style={{
                height: `${lineProgress}%`,
                boxShadow: "0 0 10px 2px rgba(154, 230, 0, 0.5)",
              }}
            />
          </div>

          <div className="space-y-6">
            {steps.map((step, index) => {
              const isPassed = index < activeStep
              const isCurrent = index === activeStep
              const isActive = index <= activeStep

              return (
                <div
                  key={index}
                  ref={(el) => {
                    stepRefs.current[index] = el
                  }}
                  className={`relative pl-0 sm:pl-16 transition-all duration-500 ease-out ${
                    isActive ? "opacity-100 translate-y-0" : "opacity-40 translate-y-2"
                  }`}
                >
                  <div
                    className={`hidden sm:flex absolute left-0 top-6 h-12 w-12 rounded-full items-center justify-center transition-all duration-300 z-10 ${
                      isCurrent
                        ? "bg-[#9ae600] scale-110"
                        : isPassed
                          ? "bg-[#9ae600]"
                          : "bg-[#1A1F3A] border-2 border-white/20"
                    }`}
                    style={{
                      boxShadow: isCurrent
                        ? "0 0 25px 8px rgba(154, 230, 0, 0.6), 0 0 50px 15px rgba(154, 230, 0, 0.3)"
                        : isPassed
                          ? "0 0 15px 4px rgba(154, 230, 0, 0.4)"
                          : "none",
                    }}
                  >
                    <step.icon
                      className={`h-5 w-5 transition-all duration-300 ${
                        isCurrent || isPassed ? "text-[#1A1F3A]" : "text-white/40"
                      }`}
                    />
                  </div>

                  {/* Content Card */}
                  <div
                    className={`p-6 rounded-2xl transition-all duration-500 transform ${
                      isCurrent
                        ? "bg-[#9ae600]/25 border-2 border-[#9ae600] scale-105"
                        : isPassed
                          ? "bg-[#9ae600]/15 border border-[#9ae600]/50"
                          : "bg-white/[0.03] border border-white/10 scale-95"
                    }`}
                    style={{
                      boxShadow: isCurrent
                        ? "0 0 50px -5px rgba(154, 230, 0, 0.7), inset 0 1px 0 rgba(154, 230, 0, 0.3)"
                        : isPassed
                          ? "0 0 25px -5px rgba(154, 230, 0, 0.3)"
                          : "none",
                    }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      {/* Mobile icon */}
                      <div
                        className={`sm:hidden flex h-10 w-10 rounded-full items-center justify-center transition-all duration-300 ${
                          isCurrent ? "bg-[#9ae600]" : isPassed ? "bg-[#9ae600]" : "bg-white/10 border border-white/20"
                        }`}
                        style={{
                          boxShadow: isCurrent
                            ? "0 0 20px 6px rgba(154, 230, 0, 0.5)"
                            : isPassed
                              ? "0 0 12px 3px rgba(154, 230, 0, 0.3)"
                              : "none",
                        }}
                      >
                        <step.icon
                          className={`h-5 w-5 transition-colors duration-300 ${
                            isCurrent || isPassed ? "text-[#1A1F3A]" : "text-white/40"
                          }`}
                        />
                      </div>
                      <div>
                        <span
                          className={`text-xs font-medium transition-colors duration-300 ${
                            isCurrent ? "text-[#9ae600]" : isPassed ? "text-[#9ae600]/70" : "text-white/40"
                          }`}
                        >
                          Step {index + 1}
                        </span>
                        <h4
                          className={`text-lg font-bold transition-colors duration-300 ${
                            isCurrent ? "text-[#9ae600]" : isPassed ? "text-white" : "text-white/70"
                          }`}
                        >
                          {step.title}
                        </h4>
                      </div>
                    </div>
                    <p
                      className={`text-sm leading-relaxed transition-colors duration-300 ${
                        isCurrent ? "text-white" : isPassed ? "text-white/70" : "text-white/50"
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
