"use client"

import { useScrollAnimation, useStaggeredAnimation } from "@/hooks/use-scroll-animation"
import { Button } from "@/components/ui/button"
import { ArrowRight, Leaf, Sun, Droplets, Wind } from "lucide-react"

const heroCards = [
  { icon: Sun, label: "Solar Energy", color: "bg-amber-500/10 text-amber-600" },
  { icon: Wind, label: "Renewable", color: "bg-sky-500/10 text-sky-600" },
  { icon: Droplets, label: "Water Management", color: "bg-blue-500/10 text-blue-600" },
  { icon: Leaf, label: "Sustainability", color: "bg-emerald-500/10 text-emerald-600" },
]

const stats = [
  { value: "6.27L+", label: "Candidates Trained" },
  { value: "80+", label: "Job Roles" },
  { value: "40+", label: "Countries" },
]

export function Hero() {
  const { ref, isVisible } = useScrollAnimation(0.1)
  const { containerRef: cardsRef, visibleItems: cardsVisible } = useStaggeredAnimation(heroCards.length, 0.1, 150)
  const { containerRef: statsRef, visibleItems: statsVisible } = useStaggeredAnimation(stats.length, 0.2, 200)

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-64 h-64 bg-primary/3 rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div
            className={`space-y-8 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Leaf className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Transforming India's Green Workforce</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-tight text-balance">
              Vocational Education &{" "}
              <span className="text-primary">Green Economy</span>{" "}
              Startups
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              Skill Council for Green Jobs stands ready to deliver transformational vocational education and training, creating pathways to sustainable careers with self-reliance, self-confidence, and self-esteem.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground group">
                Explore Programs
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline" className="border-border hover:bg-muted/50 bg-transparent">
                View Courses
              </Button>
            </div>

            <div ref={statsRef} className="grid grid-cols-3 gap-6 pt-8 border-t border-border/50">
              {stats.map((stat, index) => (
                <div 
                  key={stat.label}
                  className={`text-center transition-all duration-700 ease-out ${
                    statsVisible[index] 
                      ? "opacity-100 translate-y-0 scale-100" 
                      : "opacity-0 translate-y-6 scale-90"
                  }`}
                >
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div
            className={`relative transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="relative">
              {/* Glass card */}
              <div className="relative bg-card/60 backdrop-blur-xl rounded-3xl p-8 border border-border/50 shadow-2xl">
                <div ref={cardsRef} className="grid grid-cols-2 gap-4">
                  {heroCards.map((item, index) => (
                    <div
                      key={item.label}
                      className={`group p-6 rounded-2xl bg-card border border-border/50 transition-all duration-500 ease-out hover:scale-105 hover:shadow-lg hover:border-primary/30 cursor-pointer ${
                        cardsVisible[index] 
                          ? "opacity-100 translate-y-0 scale-100" 
                          : "opacity-0 translate-y-8 scale-90"
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <item.icon className="w-6 h-6" />
                      </div>
                      <p className="font-medium text-foreground group-hover:text-primary transition-colors">{item.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 rounded-xl bg-muted/50 border border-border/50">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">India's Challenge:</span> Only a small percentage of the Indian workforce has received formal vocational education, compared to 52% in USA, 75% in Germany, and 96% in South Korea.
                  </p>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 px-4 py-2 bg-accent rounded-full shadow-lg">
                <p className="text-sm font-bold text-accent-foreground">NCVET Recognized</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
