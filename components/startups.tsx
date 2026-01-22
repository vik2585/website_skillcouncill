"use client"

import { useState } from "react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Sun, Leaf, Factory, X } from "lucide-react"

const startupCategories = [
  {
    icon: Sun,
    title: "Distributed Renewable Energy",
    description: "Solar PV systems, irrigation pumps, and EV charging infrastructure",
    color: "bg-amber-500",
    items: [
      "Solar PV off-grid, 50 to 500 KWp with 2 to 4 hours BESS",
      "Solar PV Rooftop, 3 to 9 KWp with 1 to 2 hours BESS",
      "Agri PV, grid connected, 2.0 to 2.5 MW + BESS",
      "Solar Irrigation Pump Sets",
      "Community Biogas Plant (< 1000 cum/day)",
      "Bio-CNG Plant (modular 24,000 cum biogas/day)",
      "Fodder Pellets & Biomass Pellets",
      "Agri Residues Bales for Cattle Feed + Bio Energy",
      "Briquettes Manufacturing Units",
    ],
  },
  {
    icon: Leaf,
    title: "Sustainable Value-Added Farming",
    description: "Eco-friendly agriculture and food processing",
    color: "bg-emerald-500",
    items: [
      "RE based Cold Storage cum Pack House",
      "Vermicompost Production Units",
      "3-tier Mushroom Huts",
      "2,000 sqm Poly Houses for vegetables",
      "AgriPV: Chemical-free, high nutrition vegetables",
      "Tunnel Dryers",
      "Compost Units",
      "Grow Bags Cultivation",
      "Drip Irrigation Systems for Open Farms & Poly Houses",
    ],
  },
  {
    icon: Factory,
    title: "CO2 Direct Removal (CDR)",
    description: "Biochar production and nature-based solutions",
    color: "bg-sky-500",
    items: [
      "Collection of Cane trash, Grain straw, Cotton & Pulses stalks",
      "Chipper cum Pulveriser Units",
      "Pyrolysis units producing Biochar",
      "Biochar sequestration in fields for permanent CO2 storage",
      "NBS for CO2 capture in Bheema bamboo plantation",
      "Periodic harvesting in 4 years cycle",
      "Digital MRV with blockchain traceability",
      "Carbon lifecycle monitoring",
    ],
  },
]

export function Startups() {
  const { ref, isVisible } = useScrollAnimation(0.1)
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null)

  return (
    <section id="startups" ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-muted/30 via-transparent to-muted/50" />
      
      <div className="max-w-7xl mx-auto px-6 relative">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-medium text-primary">Green Economy Startups</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4 text-balance">
            Incubating & Mentoring Startups
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Focus on Green Businesses aligned with Digital Economy, market demand, and technology
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {startupCategories.map((category, index) => (
            <div
              key={category.title}
              className={`group transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div
                onClick={() => setSelectedCategory(index)}
                className="h-full p-8 rounded-3xl bg-card/70 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-2xl cursor-pointer relative overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 ${category.color}/10 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500`} />
                
                <div className={`relative w-14 h-14 rounded-2xl ${category.color}/10 flex items-center justify-center mb-6`}>
                  <category.icon className={`w-7 h-7 ${category.color.replace('bg-', 'text-').replace('500', '600')}`} />
                </div>
                
                <h3 className="relative text-xl font-semibold text-foreground mb-3">{category.title}</h3>
                <p className="relative text-muted-foreground text-sm leading-relaxed mb-6">{category.description}</p>
                
                <div className="relative flex items-center gap-2 text-sm text-primary font-medium">
                  <span>View {category.items.length} opportunities</span>
                  <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Supply & Demand Side */}
        <div
          className={`mt-20 grid md:grid-cols-2 gap-8 transition-all duration-700 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="p-8 rounded-3xl bg-card/70 backdrop-blur-sm border border-border/50">
            <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-primary" />
              Supply Side
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary/50 mt-2 shrink-0" />
                Skilling & Entrepreneurship Development courses
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary/50 mt-2 shrink-0" />
                Projects development: Distributed Solar + BESS, Agri PV, EV Charging Stations
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary/50 mt-2 shrink-0" />
                Agreements between Project Developers & Startups
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary/50 mt-2 shrink-0" />
                Support Startups access Project Finance & Subsidies
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-3xl bg-card/70 backdrop-blur-sm border border-border/50">
            <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-accent" />
              Demand Side
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent/50 mt-2 shrink-0" />
                Awareness creation through evocative videos
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent/50 mt-2 shrink-0" />
                Generate demand through in-person concept selling & CRM
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent/50 mt-2 shrink-0" />
                Marketing & Sales: DRE systems, Carbon free Energy, Bio-Char & Compost
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent/50 mt-2 shrink-0" />
                Advocacy & Policy enablers
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedCategory !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/20 backdrop-blur-sm"
          onClick={() => setSelectedCategory(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[80vh] overflow-y-auto p-8 rounded-3xl bg-card border border-border shadow-2xl animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedCategory(null)}
              className="absolute top-4 right-4 p-2 rounded-lg hover:bg-muted/50 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className={`w-14 h-14 rounded-2xl ${startupCategories[selectedCategory].color}/10 flex items-center justify-center mb-6`}>
              {(() => {
                const Icon = startupCategories[selectedCategory].icon
                const colorClass = startupCategories[selectedCategory].color.replace('bg-', 'text-').replace('500', '600')
                return <Icon className={`w-7 h-7 ${colorClass}`} />
              })()}
            </div>
            
            <h3 className="text-2xl font-serif font-bold text-foreground mb-3">
              {startupCategories[selectedCategory].title}
            </h3>
            <p className="text-muted-foreground mb-8">{startupCategories[selectedCategory].description}</p>
            
            <div className="space-y-3">
              <p className="font-medium text-foreground mb-4">Business Opportunities:</p>
              {startupCategories[selectedCategory].items.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <span className={`w-2 h-2 rounded-full ${startupCategories[selectedCategory].color} mt-2 shrink-0`} />
                  <span className="text-sm text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
