"use client"

import { useScrollAnimation, useStaggeredAnimation } from "@/hooks/use-scroll-animation"
import { Award, Users, BookOpen, Trophy, GraduationCap, FileCheck } from "lucide-react"

const stats = [
  { icon: FileCheck, value: "11", label: "Skill Gap Studies", description: "Undertaken by SCGJ" },
  { icon: Users, value: "800+", label: "Assessors", description: "Certified by SCGJ" },
  { icon: BookOpen, value: "58", label: "Qualifications", description: "Developed by SCGJ" },
  { icon: GraduationCap, value: "6.27L+", label: "Candidates", description: "Trained & Certified" },
  { icon: Award, value: "5000+", label: "Trainers", description: "Certified by SCGJ" },
  { icon: Trophy, value: "4", label: "World Skills Medals", description: "Gold, Silver, Bronze & Excellence" },
]

export function Stats() {
  const { ref, isVisible } = useScrollAnimation(0.1)
  const { containerRef, getItemProps } = useStaggeredAnimation(stats.length, 0.1, 120)

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 relative">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            Overall Achievement
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our impact in creating pathways to sustainable careers across India and beyond
          </p>
        </div>

        <div ref={containerRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              {...getItemProps(index)}
            >
              <div className="group p-6 rounded-2xl bg-card/70 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 h-full">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <stat.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <p className="text-3xl font-bold text-foreground mb-1">{stat.value}</p>
                <p className="font-medium text-foreground text-sm">{stat.label}</p>
                <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
