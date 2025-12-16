import type { LucideIcon } from "lucide-react"

// Base types for better type safety
export interface BaseComponent {
  className?: string
  children?: React.ReactNode
}

export interface IconComponent extends BaseComponent {
  icon: LucideIcon
  size?: number
}

// Tech stack types
export type TechStackSize = "small" | "medium" | "large"
export type TechStackId = "frontend" | "backend" | "mobile" | "cloud" | "ai"

export interface TechStack {
  id: TechStackId
  title: string
  description: string
  techs: readonly string[]
  category: string
  size: TechStackSize
}

// Service types
export interface ServiceItem {
  name: string
  icon: string
}

export interface Service {
  category: string
  icon: string
  items: readonly ServiceItem[]
}

// Hero service highlight types
export interface ServiceHighlight {
  title: string
  description: string
  icon: string
}

// Animation and UI types
export interface AnimationConfig {
  duration?: number
  delay?: number
  easing?: string
}

export interface GlassEffect {
  opacity?: number
  blur?: number
  border?: boolean
}

// SEO and metadata types
export interface SEOData {
  title: string
  description: string
  keywords?: string[]
  image?: string
  url?: string
}

// Form and interaction types
export interface ContactForm {
  name: string
  email: string
  company?: string
  message: string
  service?: string
}

// Performance monitoring types
export interface PerformanceMetrics {
  loadTime: number
  renderTime: number
  interactionTime: number
}