"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Megaphone, Users, Palette } from "lucide-react"

const initiatives = [
  {
    icon: Megaphone,
    title: "Awareness Campaigns",
    description: "Multi-channel communications including videos on social media, articles in print media, posters, and leaflets distribution to raise awareness of green practices, solutions, jobs & business opportunities.",
  },
  {
    icon: Users,
    title: "Job Fairs",
    description: "Organisation of workshops, seminars, career fairs, and stakeholder engagement sessions in diverse communities to promote environmental education accessibility.",
  },
  {
    icon: Palette,
    title: "Event Materials",
    description: "Investment in professional exhibition stands, banners, brochures, branded merchandise, and interactive displays for maximum impact at public events.",
  },
]

export function Community() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <section ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-medium text-primary">Community Outreach</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            Community Outreach & Engagement
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Building awareness and creating pathways for communities to participate in the green economy
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {initiatives.map((item, index) => (
            <div
              key={item.title}
              className={`group transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="h-full p-8 rounded-3xl bg-gradient-to-br from-card/90 to-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <item.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                
                <h3 className="text-xl font-semibold text-foreground mb-4">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
