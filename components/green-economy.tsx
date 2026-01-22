"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Search, Zap, Network } from "lucide-react"

const transitions = [
  {
    icon: Search,
    number: "01",
    title: "Decarbonization Pathways",
    description: "Needs detailed study of organizations, the sectorial business dynamics, evaluation of technology options & calibrated implementation, minimizing disruption.",
  },
  {
    icon: Zap,
    number: "02",
    title: "Stimulating Green Business",
    description: "Low Carbon Transition stimulates growth in many green businesses & potential to create millions of new green jobs as well as avoid redundancies amongst existing workforce.",
  },
  {
    icon: Network,
    number: "03",
    title: "Symbiotic Digital Economy",
    description: "Green Economy efficacy is best with decentralized architecture for production and consumption of goods & services, enabled by digitization. Digital Economy is major consumer of low carbon energy.",
  },
]

export function GreenEconomy() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-muted/30 via-transparent to-muted/30" />
      
      <div className="max-w-7xl mx-auto px-6 relative">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-medium text-primary">Net Zero Transition</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4 text-balance">
            Importance of Transition to Green Economy
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Decarbonization pathways towards Net Zero through institutionalized approaches
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {transitions.map((item, index) => (
            <div
              key={item.title}
              className={`group transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="h-full p-8 rounded-3xl bg-card/70 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-2xl relative overflow-hidden">
                <div className="absolute -right-4 -top-4 text-8xl font-bold text-primary/5 group-hover:text-primary/10 transition-colors">
                  {item.number}
                </div>
                
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <item.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-4">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Carbon Credits Section */}
        <div
          className={`mt-16 p-8 rounded-3xl bg-card/70 backdrop-blur-sm border border-border/50 transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-serif font-bold text-foreground mb-4">
                Carbon Credits & Trading
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Complying with methodologies & procedures as per Carbon Credit Trading Scheme (CCTS), on India's carbon registry, part of the Indian Carbon Market (ICM).
              </p>
              <ul className="space-y-3">
                {[
                  "Certified with high permanence and traceability (Verra, GS, Puro, EBC protocols)",
                  "Digital MRV with real-time dashboard & blockchain traceability",
                  "Sequestration of Biochar validated for permanent storage",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Source & Type Tracking", desc: "Agri-residues collection" },
                { label: "Transport Monitoring", desc: "Vehicle & weight data" },
                { label: "Production Tracking", desc: "Batch verification" },
                { label: "Soil Application", desc: "Field-level deployment" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-muted/50 border border-border/50 hover:border-primary/20 transition-all duration-300 cursor-pointer group"
                >
                  <p className="font-medium text-foreground text-sm mb-1 group-hover:text-primary transition-colors">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
