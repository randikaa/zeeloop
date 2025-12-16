// Centralized constants for better maintainability and performance
export const BRAND = {
  name: "ZEELOOP",
  tagline: "Engineering Smart Digital Solutions",
  description: "From startups to enterprises, ZEELOOP delivers software engineering that's fast, reliable, and built to scale your business.",
  url: "https://zeeloop.com",
  whatsapp: "https://wa.link/rc25na",
} as const

export const COLORS = {
  primary: "#9ae600",
  primaryHover: "#b8ff33",
  background: "#1A1F3A",
  glass: "rgba(26, 31, 58, 0.6)",
} as const

export const ANIMATION_DURATIONS = {
  fast: 200,
  normal: 300,
  slow: 500,
} as const

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
} as const

// Tech stack data - centralized for consistency
export const TECH_STACKS = {
  frontend: {
    id: "frontend",
    title: "Frontend",
    description: "Building responsive, performant user interfaces",
    techs: ["React", "Next.js", "Vue.js", "TypeScript", "Tailwind CSS"],
    category: "User Interfaces",
    size: "large",
  },
  backend: {
    id: "backend", 
    title: "Backend",
    description: "Scalable server-side solutions",
    techs: ["Node.js", "Python", "Go", "Java", "GraphQL"],
    category: "Server Solutions",
    size: "medium",
  },
  mobile: {
    id: "mobile",
    title: "Mobile",
    description: "Native & cross-platform apps", 
    techs: ["React Native", "Flutter", "Swift", "Kotlin"],
    category: "Native & Cross-Platform",
    size: "medium",
  },
  cloud: {
    id: "cloud",
    title: "Cloud & DevOps",
    description: "Infrastructure that scales",
    techs: ["AWS", "Azure", "GCP", "Vercel", "Docker"],
    category: "Infrastructure", 
    size: "medium",
  },
  ai: {
    id: "ai",
    title: "AI & Machine Learning",
    description: "Intelligent solutions for complex problems",
    techs: ["TensorFlow", "PyTorch", "OpenAI", "LangChain", "Hugging Face"],
    category: "Intelligent Solutions",
    size: "large",
  },
} as const

// Service highlights for hero section
export const SERVICE_HIGHLIGHTS = [
  {
    title: "Web & Mobile",
    description: "Full-stack development",
    icon: "Code",
  },
  {
    title: "AI Solutions", 
    description: "Intelligent automation",
    icon: "Brain",
  },
  {
    title: "Automation",
    description: "Workflow optimization", 
    icon: "Cog",
  },
  {
    title: "Security",
    description: "Enterprise-grade",
    icon: "Shield",
  },
  {
    title: "Scalability",
    description: "Built to grow",
    icon: "Rocket",
  },
] as const

// Services data structure
export const SERVICES = [
  {
    category: "Web & Mobile Development",
    icon: "Code",
    items: [
      { name: "Responsive Web Development", icon: "Globe" },
      { name: "Progressive Web Apps (PWAs)", icon: "Smartphone" },
      { name: "Mobile App Development", icon: "Smartphone" },
      { name: "UI/UX Design", icon: "Code" },
      { name: "E-commerce Solutions", icon: "ShoppingCart" },
      { name: "API Development & Integration", icon: "Server" },
    ],
  },
  {
    category: "AI & Intelligent Solutions",
    icon: "Brain",
    items: [
      { name: "AI-Powered Customer Support", icon: "Bot" },
      { name: "Chatbots & Virtual Assistants", icon: "Bot" },
      { name: "AI Call Agents / Voice Assistants", icon: "Brain" },
      { name: "Predictive Analytics", icon: "BarChart3" },
      { name: "Recommendation Engines", icon: "Brain" },
    ],
  },
  {
    category: "Automation & Workflow",
    icon: "Cog",
    items: [
      { name: "Custom Automation Tools", icon: "Cog" },
      { name: "Workflow Optimization Systems", icon: "Workflow" },
      { name: "Robotic Process Automation (RPA)", icon: "Bot" },
      { name: "Internal Tool & System Integration", icon: "Server" },
    ],
  },
  {
    category: "Software Consulting & Strategy",
    icon: "BarChart3",
    items: [
      { name: "Software Consulting", icon: "BarChart3" },
      { name: "IT Strategy & Digital Transformation", icon: "Workflow" },
      { name: "Process & System Optimization", icon: "Cog" },
      { name: "Technology Audits & Feasibility Studies", icon: "Shield" },
    ],
  },
  {
    category: "Hosting, Maintenance & QA",
    icon: "Server",
    items: [
      { name: "Web & Cloud Hosting (AWS, Azure, GCP)", icon: "Server" },
      { name: "Software Maintenance & Support", icon: "Shield" },
      { name: "Manual & Automated Testing", icon: "TestTube" },
      { name: "Performance & Security Testing", icon: "Shield" },
    ],
  },
] as const