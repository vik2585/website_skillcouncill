"use client"

import { useScrollAnimation, useStaggeredAnimation } from "@/hooks/use-scroll-animation"
import { Sun, Droplets, Leaf, Recycle, Battery, TreePine, Zap } from "lucide-react"

const sectors = [
  { icon: Sun, name: "Solar Energy", description: "PV Installation, Manufacturing, Cold Storage, EV Charging" },
  { icon: Droplets, name: "Water Management", description: "Rainwater Harvesting, Desludging, Sewer Systems" },
  { icon: Recycle, name: "Waste Management", description: "Plastic Recycling, Material Recovery, Agri Residues" },
  { icon: Leaf, name: "Biomass", description: "Pellet Manufacturing, Bio-CNG, Biochar Sequestration" },
  { icon: Battery, name: "Energy Storage", description: "Battery Systems, Grid Integration, EV Infrastructure" },
  { icon: TreePine, name: "Forestry", description: "Non-Timber Forest Products, Apiculture, Conservation" },
  { icon: Zap, name: "Sustainability", description: "Carbon Accounting, ESG Compliance, GHG Reporting" },
]

export function Sectors() {
  const { ref, isVisible } = useScrollAnimation(0.1)
  const { containerRef, visibleItems } = useStaggeredAnimation(sectors.length, 0.1, 100)

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-muted/50 via-transparent to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 relative">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-medium text-primary">Key Sectors</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            Green Jobs Propelling Green Growth
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Key sectors covered under SCGJ's mandate for a sustainable future
          </p>
        </div>

        <div ref={containerRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {sectors.map((sector, index) => (
            <div
              key={sector.name}
              className={`group transition-all duration-700 ease-out ${
                visibleItems[index] 
                  ? "opacity-100 translate-y-0 scale-100 rotate-0" 
                  : "opacity-0 translate-y-12 scale-90 rotate-2"
              }`}
            >
              <div className="h-full p-6 rounded-2xl bg-card/70 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer text-center">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <sector.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{sector.name}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{sector.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
