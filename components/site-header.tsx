"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Tag, HelpCircle, FileText, Info, ChevronDown, Code, Brain, Cog, Users, Server } from "lucide-react"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { useState } from "react"

export function SiteHeader() {
  const [servicesOpen, setServicesOpen] = useState(false)

  const services = [
    {
      href: "#services",
      label: "Web & Mobile Development",
      icon: Code,
      description: "Responsive web apps, PWAs & mobile solutions",
    },
    {
      href: "#services",
      label: "AI & Intelligent Solutions",
      icon: Brain,
      description: "AI chatbots, voice assistants & analytics",
    },
    {
      href: "#services",
      label: "Automation & Workflow",
      icon: Cog,
      description: "RPA, workflow optimization & integrations",
    },
    {
      href: "#services",
      label: "Software Consulting",
      icon: Users,
      description: "IT strategy & digital transformation",
    },
    {
      href: "#services",
      label: "Hosting & Maintenance",
      icon: Server,
      description: "Cloud hosting, QA & ongoing support",
    },
  ]

  const links = [
    { href: "#services", label: "Services", icon: Tag },
    { href: "#process", label: "Process", icon: HelpCircle },
    { href: "#tech", label: "Tech Stack", icon: FileText },
    { href: "#about", label: "About", icon: Info },
  ]

  return (
    <header className="sticky top-0 z-50 p-4">
      <div className="container mx-auto max-w-4xl">
        <div className="flex h-14 items-center justify-between px-6 liquid-glass-header rounded-full">
          <Link href="/" className="flex items-center gap-1.5">
            <span className="text-xl font-bold tracking-wide text-white">ZEELOOP</span>
          </Link>

          {/* Desktop Nav with Services Dropdown */}
          <nav className="hidden items-center gap-6 text-sm text-white/90 md:flex">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger
                    className="bg-transparent text-white/90 hover:text-[#9ae600] data-[state=open]:text-[#9ae600]
                               hover:bg-transparent focus:bg-transparent
                               data-[state=open]:bg-transparent data-[state=open]:hover:bg-transparent
                               data-[active=true]:bg-transparent"
                  >
                    Services
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[300px] gap-2 p-3 bg-[#1A1F3A]/95 backdrop-blur-xl border border-white/10 rounded-lg">
                      {services.map((service) => (
                        <li key={service.label}>
                          <NavigationMenuLink asChild>
                            <Link
                              href={service.href}
                              className="group relative flex items-start gap-3 rounded-xl p-3 transition-all
                                         hover:bg-white/5 hover:ring-1 hover:ring-[#9ae600]/60
                                         hover:shadow-[0_0_0_1px_rgba(154,230,0,0.25),0_0_20px_rgba(154,230,0,0.15)]
                                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9ae600]/70"
                            >
                              <service.icon className="h-5 w-5 text-[#9ae600] mt-0.5 shrink-0 group-hover:text-[#b8ff33]" />
                              <div>
                                <div className="text-sm font-medium text-white group-hover:text-[#9ae600]">
                                  {service.label}
                                </div>
                                <p className="text-xs text-gray-400 mt-0.5">{service.description}</p>
                              </div>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-[#9ae600] transition-colors">
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex">
            <Button
              asChild
              className="bg-[#9ae600] text-black font-medium rounded-lg px-6 py-2.5
                         hover:bg-[#b8ff33] hover:shadow-md hover:scale-[1.02]
                         transition-all"
            >
              <Link href="#contact">Get a Quote</Link>
            </Button>
          </div>

          {/* Mobile Nav */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="border-white/20 bg-[#1A1F3A]/80 text-gray-200 hover:bg-[#1A1F3A]"
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="liquid-glass border-white/10 p-0 w-64 flex flex-col bg-[#1A1F3A]">
                {/* Brand Header */}
                <div className="flex items-center gap-1.5 px-4 py-4 border-b border-white/10">
                  <span className="font-bold tracking-wide text-white text-lg">ZEELOOP</span>
                </div>

                {/* Nav Links */}
                <nav className="flex flex-col gap-1 mt-2 text-gray-200">
                  <Collapsible open={servicesOpen} onOpenChange={setServicesOpen}>
                    <CollapsibleTrigger className="flex items-center justify-between w-full px-4 py-3 hover:bg-white/5 hover:text-[#9ae600] transition-colors">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center justify-center w-5 h-5 text-gray-400">
                          <Code className="h-4 w-4" />
                        </span>
                        <span className="text-sm">Services</span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 text-gray-400 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                      />
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <div className="flex flex-col bg-white/5 border-l-2 border-[#9ae600]/30 ml-4">
                        {services.map((service) => (
                          <Link
                            key={service.label}
                            href={service.href}
                            className="flex items-center gap-3 pl-8 pr-4 py-2.5 hover:bg-white/5 hover:text-[#9ae600] transition-colors"
                          >
                            <service.icon className="h-4 w-4 text-[#9ae600]/70" />
                            <span className="text-sm">{service.label}</span>
                          </Link>
                        ))}
                      </div>
                    </CollapsibleContent>
                  </Collapsible>

                  {links.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 hover:text-[#9ae600] transition-colors"
                    >
                      <span className="inline-flex items-center justify-center w-5 h-5 text-gray-400">
                        <l.icon className="h-4 w-4" />
                      </span>
                      <span className="text-sm">{l.label}</span>
                    </Link>
                  ))}
                </nav>

                {/* CTA Button at Bottom */}
                <div className="mt-auto border-t border-white/10 p-4">
                  <Button
                    asChild
                    className="w-full bg-[#9ae600] text-black font-medium rounded-lg px-6 py-2.5
                               hover:bg-[#b8ff33] hover:shadow-md hover:scale-[1.02]
                               transition-all"
                  >
                    <Link href="#contact">Get a Quote</Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
