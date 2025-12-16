"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Linkedin, Twitter, Github, Mail } from "lucide-react"

export function AppverseFooter() {
  return (
    <section className="text-white">
      {/* Contact CTA */}
      <div id="contact" className="container mx-auto px-4 pt-12 sm:pt-16">
        <div className="flex justify-center">
          <Button
            asChild
            className="rounded-full bg-[#9ae600] px-6 py-2 text-sm font-medium text-black shadow-[0_0_20px_rgba(154,230,0,0.35)] hover:bg-[#b8ff33]"
          >
            <a href="mailto:contact@zeeloop.com">Contact Us</a>
          </Button>
        </div>
      </div>

      {/* CTA Card */}
      <div className="container mx-auto px-4 py-12 sm:py-16">
        <Card className="relative overflow-hidden rounded-3xl liquid-glass p-6 sm:p-10">
          <div className="relative text-center">
            <p className="mb-2 text-[11px] tracking-widest text-[#9ae600]">READY TO START?</p>
            <h3 className="text-2xl font-bold leading-tight text-white sm:text-3xl">
              Let&apos;s build something great together
            </h3>
            <p className="mt-4 max-w-2xl mx-auto text-sm text-neutral-400">
              Whether you&apos;re a startup with a bold idea or an enterprise seeking digital transformation, we&apos;re
              here to turn your vision into reality.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <Button asChild className="rounded-full bg-[#9ae600] px-6 text-black hover:bg-[#b8ff33]">
                <a href="mailto:contact@zeeloop.com">Get a Quote</a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full border-white/20 px-6 text-white hover:bg-white/10 bg-transparent"
              >
                <a href="mailto:contact@zeeloop.com">Book a Consultation</a>
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 pb-20 md:pb-10">
        <div className="container mx-auto px-4 py-10">
          <div className="grid gap-8 md:grid-cols-[1.2fr_1fr_1fr]">
            {/* Brand */}
            <div className="space-y-3">
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-bold text-white">ZEELOOP</span>
              </div>
              <p className="max-w-sm text-sm text-neutral-400">
                Engineering smart digital solutions. We build software that transforms businesses and empowers growth.
              </p>
            </div>

            {/* Navigation */}
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-2">
              <div>
                <h5 className="mb-2 text-xs font-semibold uppercase tracking-widest text-neutral-400">Navigation</h5>
                <ul className="space-y-2 text-sm text-neutral-300">
                  {["Home", "Services", "Process", "Tech Stack", "About", "Contact"].map((item) => (
                    <li key={item}>
                      <Link href={`#${item.toLowerCase().replace(" ", "-")}`} className="hover:text-[#9ae600]">
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h5 className="mb-2 text-xs font-semibold uppercase tracking-widest text-neutral-400">Connect</h5>
                <ul className="space-y-2 text-sm text-neutral-300">
                  <li className="flex items-center gap-2">
                    <Linkedin className="h-4 w-4 text-neutral-400" />
                    <a
                      href="https://linkedin.com/company/zeeloop"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#9ae600]"
                      aria-label="Follow ZEELOOP on LinkedIn"
                    >
                      LinkedIn
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Twitter className="h-4 w-4 text-neutral-400" />
                    <a
                      href="https://twitter.com/zeeloop"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#9ae600]"
                      aria-label="Follow ZEELOOP on Twitter"
                    >
                      X/Twitter
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Github className="h-4 w-4 text-neutral-400" />
                    <a
                      href="https://github.com/zeeloop"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#9ae600]"
                      aria-label="ZEELOOP on GitHub"
                    >
                      GitHub
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-neutral-400" />
                    <a href="mailto:contact@zeeloop.com" className="hover:text-[#9ae600]" aria-label="Email ZEELOOP">
                      Email
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-neutral-500 sm:flex-row">
            <p>© 2025 ZEELOOP. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link href="/privacy" className="hover:text-[#9ae600]">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-[#9ae600]">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </section>
  )
}
