"use client"

import { useState } from "react"
import { useScrollAnimation, useStaggeredAnimation } from "@/hooks/use-scroll-animation"
import { GraduationCap, Briefcase, Users, ArrowUpRight, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const programs = [
  {
    icon: GraduationCap,
    title: "Job Skills",
    description: "Specific Green Jobs as per NSQF approved certifications and access to pan-India job opportunities.",
    details: [
      "NSQF Level 2-6 certifications",
      "Hands-on practical training",
      "Industry-recognized credentials",
      "Placement assistance",
    ],
  },
  {
    icon: Briefcase,
    title: "Entrepreneurship Development",
    description: "Advanced courses for entrepreneurial opportunities in Green Businesses, within Supply Chain of BRSR mandated corporates.",
    details: [
      "Business planning workshops",
      "Financial literacy training",
      "Market analysis skills",
      "Supply chain integration",
    ],
  },
  {
    icon: Users,
    title: "Business Mentoring",
    description: "Support Cleantech Startups develop, build & operate Green Businesses, including DPR preparation, project financing, and marketing/sales.",
    details: [
      "DPR preparation assistance",
      "Project financing support",
      "Marketing & sales guidance",
      "O&M support services",
    ],
  },
]

export function Programs() {
  const { ref, isVisible } = useScrollAnimation(0.1)
  const [selectedProgram, setSelectedProgram] = useState<number | null>(null)

  return (
    <section id="programs" ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-muted/50 via-transparent to-muted/30" />
      
      <div className="max-w-7xl mx-auto px-6 relative">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-medium text-primary">Our Programs</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4 text-balance">
            Entrepreneurship Development & Mentoring
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Beyond imparting skilling on specific job roles, our program includes entrepreneurship development recognizing that most jobs & livelihood opportunities are created in MSMEs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div
              key={program.title}
              className={`group relative transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="h-full p-8 rounded-3xl bg-card/70 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-2xl">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <program.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                
                <h3 className="text-xl font-semibold text-foreground mb-3">{program.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">{program.description}</p>
                
                <Button
                  variant="ghost"
                  className="group/btn p-0 h-auto hover:bg-transparent text-primary"
                  onClick={() => setSelectedProgram(index)}
                >
                  Learn more
                  <ArrowUpRight className="ml-1 w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProgram !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/20 backdrop-blur-sm"
          onClick={() => setSelectedProgram(null)}
        >
          <div
            className="relative w-full max-w-lg p-8 rounded-3xl bg-card border border-border shadow-2xl animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProgram(null)}
              className="absolute top-4 right-4 p-2 rounded-lg hover:bg-muted/50 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
              {(() => {
                const Icon = programs[selectedProgram].icon
                return <Icon className="w-7 h-7 text-primary" />
              })()}
            </div>
            
            <h3 className="text-2xl font-serif font-bold text-foreground mb-3">
              {programs[selectedProgram].title}
            </h3>
            <p className="text-muted-foreground mb-6">{programs[selectedProgram].description}</p>
            
            <div className="space-y-3">
              <p className="font-medium text-foreground">What you will learn:</p>
              {programs[selectedProgram].details.map((detail, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {detail}
                </div>
              ))}
            </div>
            
            <Button className="w-full mt-8 bg-primary hover:bg-primary/90 text-primary-foreground">
              Apply Now
            </Button>
          </div>
        </div>
      )}
    </section>
  )
}
