"use client"

import { useScrollAnimation, useStaggeredAnimation } from "@/hooks/use-scroll-animation"
import { Building2, Globe, Factory, ChevronRight } from "lucide-react"

const features = [
  {
    icon: Building2,
    title: "Training Impact",
    description: "80 job roles covered, over 600,000 trained through 400 Training Partners and E-Learning Systems. Recognized as an 'Awarding Body' by NCVET.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Training conducted in 40 African countries as per ISA mandate, partnerships with World Bank, GIZ, FCDO, UNDP. Agreement with German Solar Industry Association.",
  },
  {
    icon: Factory,
    title: "Industry Integration",
    description: "Industry-led organization with leaders in various green business segments represented in SCGJ's Governing Council and hundreds more as members.",
  },
]

const bulletPoints = [
  "Decarbonization pathways towards Net Zero", 
  "ESG strategies aligned with Corporate objectives", 
  "Capacity building for compliance with BRSR and GRI"
]

export function About() {
  const { ref, isVisible } = useScrollAnimation(0.1)
  const { containerRef: featuresRef, visibleItems: featuresVisible } = useStaggeredAnimation(features.length, 0.1, 200)
  const { containerRef: bulletsRef, visibleItems: bulletsVisible } = useStaggeredAnimation(bulletPoints.length, 0.2, 150)

  return (
    <section id="about" ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <span className="text-sm font-medium text-primary">About SCGJ</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6 text-balance">
              Skills Council of Green Jobs
            </h2>
            
            <p className="text-muted-foreground leading-relaxed mb-6">
              SCGJ was incorporated by MNRE and CII under aegis of MSDE's, with mandate for skilling and entrepreneurship development across the entire spectrum of green businesses & green jobs.
            </p>
            
            <p className="text-muted-foreground leading-relaxed mb-8">
              SCGJ's initial focus was on Renewable Energy & Circular Economy (waste & water management), then extended to Biofuels and E-Fuels (Green Hydrogen & its derivatives). In October 2018, SCGJ's "Center of Excellence (CoE) for Green Economy & Sustainability" was incorporated.
            </p>

            <div ref={bulletsRef} className="space-y-4">
              {bulletPoints.map((item, index) => (
                <div 
                  key={index} 
                  className={`flex items-center gap-3 group cursor-pointer transition-all duration-500 ease-out ${
                    bulletsVisible[index] 
                      ? "opacity-100 translate-x-0" 
                      : "opacity-0 -translate-x-6"
                  }`}
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <ChevronRight className="w-4 h-4 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <span className="text-foreground group-hover:text-primary transition-colors">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div ref={featuresRef} className="space-y-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={`group p-6 rounded-2xl bg-card/70 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-all duration-700 ease-out hover:shadow-xl cursor-pointer ${
                  featuresVisible[index] 
                    ? "opacity-100 translate-x-0 rotate-0" 
                    : "opacity-0 translate-x-12 rotate-1"
                }`}
              >
                <div className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <feature.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
