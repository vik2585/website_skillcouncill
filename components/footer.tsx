"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { MapPin, Phone, Mail, ExternalLink, Linkedin, Twitter, Youtube, Facebook } from "lucide-react"
import { Button } from "@/components/ui/button"

const quickLinks = [
  { label: "About SCGJ", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Courses", href: "#courses" },
  { label: "Startups", href: "#startups" },
  { label: "Leadership", href: "#leadership" },
]

const resources = [
  { label: "Course Catalog", href: "#courses" },
  { label: "Career Opportunities", href: "#" },
  { label: "News & Events", href: "#" },
  { label: "Publications", href: "#" },
]

const socialLinks = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Facebook, href: "#", label: "Facebook" },
]

export function Footer() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <footer id="contact" ref={ref} className="relative pt-24 pb-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-muted/80 via-muted/40 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 relative">
        {/* CTA Section */}
        <div
          className={`mb-20 p-8 md:p-12 rounded-3xl bg-primary text-primary-foreground text-center transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-2xl md:text-3xl font-serif font-bold mb-4">
            Ready to Start Your Green Career?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Join over 600,000+ trained professionals in India's green economy workforce
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-card text-foreground hover:bg-card/90">
              Explore Programs
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10">
              Contact Us
            </Button>
          </div>
        </div>

        <div
          className={`grid md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-border/50 transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">S</span>
              </div>
              <div>
                <span className="font-bold text-foreground text-lg">SCGJ</span>
                <p className="text-xs text-muted-foreground">Skill Council for Green Jobs</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Creating pathways to sustainable careers with self-reliance, self-confidence, and self-esteem.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-foreground mb-6">Resources</h3>
            <ul className="space-y-3">
              {resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-foreground mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">
                  3rd Floor, CBIP Building, Malcha Marg, Chanakyapuri, New Delhi, Delhi 110021
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href="tel:01141792866" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  011 4179 2866
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:info@sscgj.in" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  info@sscgj.in
                </a>
              </li>
              <li className="flex items-center gap-3">
                <ExternalLink className="w-5 h-5 text-primary shrink-0" />
                <a href="https://www.sscgj.in" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  www.sscgj.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div
          className={`pt-8 flex flex-col md:flex-row items-center justify-between gap-4 transition-all duration-700 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Skill Council for Green Jobs. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
