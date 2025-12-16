// Centralized icon registry for better tree-shaking and performance
import React from "react"
import {
  Code,
  Brain,
  Cog,
  Shield,
  Rocket,
  Globe,
  Smartphone,
  ShoppingCart,
  Server,
  Bot,
  BarChart3,
  Workflow,
  TestTube,
  Star,
  Zap,
  Users,
  CheckCircle,
  type LucideIcon,
} from "lucide-react"

// Icon registry for type-safe icon usage
export const icons = {
  Code,
  Brain,
  Cog,
  Shield,
  Rocket,
  Globe,
  Smartphone,
  ShoppingCart,
  Server,
  Bot,
  BarChart3,
  Workflow,
  TestTube,
  Star,
  Zap,
  Users,
  CheckCircle,
} as const

export type IconName = keyof typeof icons

// Helper function to get icon component
export function getIcon(name: IconName): LucideIcon {
  return icons[name]
}

// Icon component with consistent sizing and styling
interface IconProps {
  name: IconName
  size?: number
  className?: string
}

export function Icon({ name, size = 24, className = "" }: IconProps): React.ReactElement {
  const IconComponent = getIcon(name)
  return React.createElement(IconComponent, { size, className })
}

// Predefined icon sets for different contexts
export const iconSets = {
  services: ["Code", "Brain", "Cog", "BarChart3", "Server"] as const,
  features: ["Zap", "Shield", "Users", "CheckCircle", "Star"] as const,
  tech: ["Code", "Server", "Smartphone", "Globe", "Brain"] as const,
} as const