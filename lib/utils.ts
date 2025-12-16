import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

// Enhanced cn function with better performance
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Optimized debounce function
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

// Throttle function for performance-critical operations
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

// Intersection Observer hook for lazy loading
export function createIntersectionObserver(
  callback: IntersectionObserverCallback,
  options?: IntersectionObserverInit
) {
  if (typeof window === "undefined") return null
  
  return new IntersectionObserver(callback, {
    rootMargin: "50px",
    threshold: 0.1,
    ...options,
  })
}

// Format numbers with proper locale
export function formatNumber(num: number, locale = "en-US"): string {
  return new Intl.NumberFormat(locale).format(num)
}

// Generate optimized image URLs
export function getOptimizedImageUrl(
  src: string,
  width?: number,
  height?: number,
  quality = 85
): string {
  if (!src.startsWith("/")) return src
  
  const params = new URLSearchParams()
  if (width) params.set("w", width.toString())
  if (height) params.set("h", height.toString())
  params.set("q", quality.toString())
  
  return `${src}?${params.toString()}`
}

// Validate email with better regex
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Generate structured data for SEO
export function generateStructuredData(data: {
  type: string
  name: string
  description: string
  url?: string
  image?: string
}) {
  return {
    "@context": "https://schema.org",
    "@type": data.type,
    name: data.name,
    description: data.description,
    ...(data.url && { url: data.url }),
    ...(data.image && { image: data.image }),
  }
}

// Performance measurement utilities
export function measurePerformance<T>(
  name: string,
  fn: () => T
): T {
  if (typeof window === "undefined") return fn()
  
  const start = performance.now()
  const result = fn()
  const end = performance.now()
  
  console.log(`${name} took ${end - start} milliseconds`)
  return result
}

// Local storage utilities with error handling
export const storage = {
  get: <T>(key: string, defaultValue?: T): T | null => {
    if (typeof window === "undefined") return defaultValue ?? null
    
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : defaultValue ?? null
    } catch {
      return defaultValue ?? null
    }
  },
  
  set: <T>(key: string, value: T): void => {
    if (typeof window === "undefined") return
    
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.warn("Failed to save to localStorage:", error)
    }
  },
  
  remove: (key: string): void => {
    if (typeof window === "undefined") return
    
    try {
      localStorage.removeItem(key)
    } catch (error) {
      console.warn("Failed to remove from localStorage:", error)
    }
  },
}

// Animation utilities
export const animations = {
  fadeIn: "animate-in fade-in duration-500",
  slideUp: "animate-in slide-in-from-bottom-4 duration-500",
  slideDown: "animate-in slide-in-from-top-4 duration-500",
  scaleIn: "animate-in zoom-in-95 duration-300",
}

// Responsive utilities
export function getResponsiveValue<T>(
  mobile: T,
  tablet?: T,
  desktop?: T
): T {
  if (typeof window === "undefined") return mobile
  
  const width = window.innerWidth
  
  if (width >= 1024 && desktop) return desktop
  if (width >= 768 && tablet) return tablet
  return mobile
}