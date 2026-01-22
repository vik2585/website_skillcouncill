"use client"

import { useState } from "react"
import { useScrollAnimation, useStaggeredAnimation } from "@/hooks/use-scroll-animation"
import { X, Linkedin } from "lucide-react"

const leaders = [
  {
    name: "Kolluru Krishan",
    role: "Founder Chairman, SCGJ & CoE-CVC",
    shortBio: "IIT Kharagpur graduate with 3 decades of leadership in Power, Oil & Gas, and Renewable Energy sectors.",
    fullBio: "Graduate from I.I.T. Kharagpur, with 3 decades of leadership roles in Power, Oil & Gas, Hydrocarbon & Steel sectors. Thereafter, in Renewable Energy, Climate Action & Green Economy. Blending Corporate Management roles with Policy formulation, creating enabling eco-system for low carbon transition. India Chair of BRICS Business Council Working Group on Energy & Green Economy (2019 onwards). Co-Chair & Chair of FICCI Committee on Climate Change (2015-2022). Observer in UNFCC/COP's 21 to 27. Founded pioneering CleanTech companies, eg 4.5 MW Malavalli Power Plant, world's 1st commercial scale bioenergy plant based on low density crop residues.",
    color: "from-blue-500 to-indigo-500",
  },
  {
    name: "Santhosh Jayaram",
    role: "Chair of Advisory Board",
    shortBio: "Three decades at the intersection of sustainability, business strategy, and climate action.",
    fullBio: "Three decades at the intersection of sustainability, business strategy, and climate action, guiding organizations, governments, and institutions to reimagine growth that is both responsible and impactful. Former Global Head of Sustainability at HCL Tech. Partner at KPMG where he built and led one of Asia's largest sustainability consulting practices, working across 20+ countries. Member, ESG Advisory Committee, SEBI. Contributor, Sustainable Finance Taxonomy of India. Member, Global Future Council, World Economic Forum. Case studies featured at Harvard and INSEAD.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    name: "Umamaheswaran Krishnan",
    role: "Head of Carbon Advisory",
    shortBio: "Global expertise in climate change & carbon markets with UNFCCC Regional Collaboration Centre.",
    fullBio: "Global expertise in climate change & carbon markets. Regional Expert on Article 6 and Carbon Pricing at the UNFCCC Regional Collaboration Centre for MENA and South Asia. As Head of GIZ Carbon Processing Unit, acquired extensive experience in GHG mitigation technologies, GHG profiling and carbon financing. Key achievements include developing a carbon market registry for a Middle Eastern Emissions Trading Scheme, launching Article 6 pilot projects in India's fertilizer sector.",
    color: "from-amber-500 to-orange-500",
  },
  {
    name: "Krishnamurthy K",
    role: "CXO - Business Verticals",
    shortBio: "25+ years experience in Automotive, Industrial and Energy segments at BOSCH, GE Energy, Danaher.",
    fullBio: "Bachelor's degree in mechanical engineering and over 25 years of experience in Automotive, Industrial and Energy segments, viz BOSCH (12 years), VST Tiller's Tractors Ltd (3 years), GE Energy (3 Years), Danaher group (2 years) & COO of Kalyani group (2 years). Member of Institute of Directors. Core competences are Turnaround management & Organisation Re-Engineering, Business Expansion & Long-Term Strategic Planning, Risk Mitigation, Governance, Sustainability & Greening the supply chain.",
    color: "from-rose-500 to-pink-500",
  },
]

const domainExperts = [
  { name: "Manohar Shivara", expertise: "Environmental Engineering & Green Buildings" },
  { name: "Ravi Chander", expertise: "Supply Chain & Carbon Footprint Management" },
  { name: "Aklavya Sharan", expertise: "Distributed Renewable Energy & Sustainable Agriculture" },
  { name: "Shekar Chatterjee", expertise: "Water & Wastewater Management" },
  { name: "Dinesh", expertise: "Solar Projects & PPP Models" },
  { name: "Rajshree Shukla", expertise: "Startup Incubation & Innovation Management" },
]

export function Leadership() {
  const { ref, isVisible } = useScrollAnimation(0.1)
  const [selectedLeader, setSelectedLeader] = useState<number | null>(null)
  const { containerRef: leadersRef, visibleItems: leadersVisible } = useStaggeredAnimation(leaders.length, 0.1, 150)
  const { containerRef: expertsRef, visibleItems: expertsVisible } = useStaggeredAnimation(domainExperts.length, 0.15, 100)

  return (
    <section id="leadership" ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-medium text-primary">Leadership</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            300+ Person Years of Domain Expertise
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Led by globally acclaimed thought leaders, supported by an experienced management team
          </p>
        </div>

        <div ref={leadersRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {leaders.map((leader, index) => (
            <div
              key={leader.name}
              className={`group transition-all duration-700 ease-out ${
                leadersVisible[index] 
                  ? "opacity-100 translate-y-0 scale-100" 
                  : "opacity-0 translate-y-12 scale-95"
              }`}
            >
              <div
                onClick={() => setSelectedLeader(index)}
                className="h-full p-6 rounded-2xl bg-card/70 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer relative overflow-hidden"
              >
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${leader.color}`} />
                
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${leader.color} flex items-center justify-center mb-4 text-white text-xl font-bold group-hover:scale-110 transition-transform duration-300`}>
                  {leader.name.split(' ').map(n => n[0]).join('')}
                </div>
                
                <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">{leader.name}</h3>
                <p className="text-sm text-primary mb-3">{leader.role}</p>
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">{leader.shortBio}</p>
                
                <div className="mt-4 flex items-center gap-2 text-xs text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-0 group-hover:translate-x-1">
                  <span>Read full bio</span>
                  <span>&rarr;</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Domain Experts */}
        <div
          className={`transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h3 className="text-xl font-semibold text-foreground mb-6 text-center">Domain Experts</h3>
          <div ref={expertsRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {domainExperts.map((expert, index) => (
              <div
                key={expert.name}
                className={`p-4 rounded-xl bg-card/50 border border-border/50 hover:border-primary/20 transition-all duration-500 ease-out hover:shadow-md hover:-translate-y-1 text-center group cursor-pointer ${
                  expertsVisible[index] 
                    ? "opacity-100 translate-y-0 scale-100" 
                    : "opacity-0 translate-y-8 scale-90"
                }`}
              >
                <div className="w-10 h-10 mx-auto rounded-full bg-muted flex items-center justify-center mb-3 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <span className="text-sm font-medium text-muted-foreground group-hover:text-primary-foreground transition-colors">
                    {expert.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <p className="text-sm font-medium text-foreground mb-1 group-hover:text-primary transition-colors">{expert.name}</p>
                <p className="text-xs text-muted-foreground">{expert.expertise}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedLeader !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/20 backdrop-blur-sm"
          onClick={() => setSelectedLeader(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[80vh] overflow-y-auto p-8 rounded-3xl bg-card border border-border shadow-2xl animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedLeader(null)}
              className="absolute top-4 right-4 p-2 rounded-lg hover:bg-muted/50 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="flex items-start gap-6 mb-6">
              <div className={`w-20 h-20 shrink-0 rounded-full bg-gradient-to-br ${leaders[selectedLeader].color} flex items-center justify-center text-white text-2xl font-bold`}>
                {leaders[selectedLeader].name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold text-foreground mb-1">
                  {leaders[selectedLeader].name}
                </h3>
                <p className="text-primary">{leaders[selectedLeader].role}</p>
              </div>
            </div>
            
            <p className="text-muted-foreground leading-relaxed">{leaders[selectedLeader].fullBio}</p>
            
            <div className="mt-8 pt-6 border-t border-border flex items-center gap-4">
              <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm hover:bg-primary/20 transition-colors">
                <Linkedin className="w-4 h-4" />
                Connect on LinkedIn
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
