"use client"

import { useEffect } from "react"

// Extend Window interface for gtag
declare global {
  interface Window {
    gtag?: (...args: any[]) => void
  }
}

// Performance monitoring component for production
export function PerformanceMonitor() {
  useEffect(() => {
    if (typeof window === "undefined" || process.env.NODE_ENV !== "production") {
      return
    }

    // Monitor Core Web Vitals
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const metricName = entry.name
        const value = Math.round((entry as any).value || entry.duration || 0)
        
        // Report to analytics
        if (window.gtag) {
          window.gtag("event", "web_vitals", {
            event_category: "Performance",
            event_label: metricName,
            value: value,
            non_interaction: true,
          })
        }
        
        // Log for debugging
        console.log(`${metricName}: ${value}ms`)
      }
    })

    // Observe different performance metrics
    try {
      observer.observe({ entryTypes: ["measure", "navigation", "paint"] })
    } catch (error) {
      console.warn("Performance Observer not supported:", error)
    }

    // Monitor resource loading
    const resourceObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.duration > 1000) { // Log slow resources
          console.warn(`Slow resource: ${entry.name} took ${entry.duration}ms`)
        }
      }
    })

    try {
      resourceObserver.observe({ entryTypes: ["resource"] })
    } catch (error) {
      console.warn("Resource Observer not supported:", error)
    }

    return () => {
      observer.disconnect()
      resourceObserver.disconnect()
    }
  }, [])

  return null // This component doesn't render anything
}

// Web Vitals reporting function
export function reportWebVitals(metric: any) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", metric.name, {
      event_category: "Web Vitals",
      event_label: metric.id,
      value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
      non_interaction: true,
    })
  }
}