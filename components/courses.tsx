"use client"

import { useState } from "react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { ChevronDown } from "lucide-react"

const courseCategories = [
  {
    title: "Post Class X Courses",
    courses: [
      { name: "Solar PV Installation Helper", sector: "Solar", hours: "270", level: "2" },
      { name: "Solar Domestic Product Assembler", sector: "Solar", hours: "270", level: "2.5" },
      { name: "Junior Technician - Solar EV Charging Station", sector: "Solar", hours: "330", level: "3" },
      { name: "Junior Technician - Solar Cold Storage", sector: "Solar", hours: "330", level: "3" },
      { name: "Solar Manufacturing Junior Technician", sector: "Solar", hours: "300", level: "3" },
      { name: "Apiculturist NTFP", sector: "Forestry", hours: "240", level: "2" },
      { name: "Biomass Pellet Manufacturing Junior Technician", sector: "Biomass", hours: "300", level: "3" },
      { name: "Plastic Recycling Operator", sector: "Waste Management", hours: "360", level: "3" },
      { name: "Junior Technician - Rooftop Rainwater Harvesting", sector: "Water", hours: "330", level: "3" },
      { name: "Desludging Operator", sector: "Water", hours: "360", level: "3" },
    ],
  },
  {
    title: "Post Class XII Courses",
    courses: [
      { name: "Solar Cold Storage Entrepreneur", sector: "Solar", hours: "390", level: "4" },
      { name: "Solar EV Charging Entrepreneur", sector: "Solar", hours: "390", level: "4" },
      { name: "Solar PV Cell Manufacturing Technician", sector: "Solar", hours: "420", level: "4" },
      { name: "Solar Photovoltaic Technician", sector: "Solar", hours: "420", level: "4" },
      { name: "Agrivoltaics Installer Electrical", sector: "Solar", hours: "510", level: "4" },
      { name: "Solar PV Installer (Suryamitra)", sector: "Solar", hours: "420", level: "4" },
      { name: "Bio-Energy Micro Entrepreneur", sector: "Biomass", hours: "450", level: "4" },
      { name: "Plastic Recycling Micro Entrepreneur", sector: "Waste", hours: "450", level: "4" },
      { name: "Rooftop Rainwater Harvesting Entrepreneur", sector: "Water", hours: "420", level: "4" },
      { name: "Nature Conservator cum Ecotourism Guide", sector: "Eco-Tourism", hours: "420", level: "4" },
    ],
  },
  {
    title: "Sustainability & Advanced Courses",
    courses: [
      { name: "Green Logistics Practices", sector: "Sustainability", hours: "30", level: "4" },
      { name: "Approaches to Carbon Accounting", sector: "Sustainability", hours: "30", level: "4.5" },
      { name: "Fundamentals of ESG Compliance", sector: "Sustainability", hours: "30", level: "4.5" },
      { name: "Junior Parataxonomist", sector: "Sustainability", hours: "480", level: "4.5" },
      { name: "EV Charging Installation Technician", sector: "Solar", hours: "450", level: "4.5" },
      { name: "Environmental Impact Assessor", sector: "Sustainability", hours: "450", level: "5" },
      { name: "Soil Pollution Monitoring Specialist", sector: "Sustainability", hours: "600", level: "5.5" },
      { name: "GHG Accounting and Sustainability Reporting", sector: "Sustainability", hours: "30", level: "6" },
    ],
  },
]

const sectorColors: Record<string, string> = {
  Solar: "bg-amber-500/10 text-amber-700",
  Forestry: "bg-emerald-500/10 text-emerald-700",
  Biomass: "bg-lime-500/10 text-lime-700",
  "Waste Management": "bg-orange-500/10 text-orange-700",
  Waste: "bg-orange-500/10 text-orange-700",
  Water: "bg-sky-500/10 text-sky-700",
  "Eco-Tourism": "bg-teal-500/10 text-teal-700",
  Sustainability: "bg-indigo-500/10 text-indigo-700",
}

export function Courses() {
  const { ref, isVisible } = useScrollAnimation(0.1)
  const [openCategory, setOpenCategory] = useState<number | null>(0)

  return (
    <section id="courses" ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-medium text-primary">Vocational Training</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4 text-balance">
            NSQF Approved Courses
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Aligned with National Missions including Swachh Bharat, PM Surya Ghar, PM Kusum, NEMMP, SATAT, and SAMARTH
          </p>
        </div>

        <div className="space-y-4">
          {courseCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className={`transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${categoryIndex * 150}ms` }}
            >
              <button
                onClick={() => setOpenCategory(openCategory === categoryIndex ? null : categoryIndex)}
                className="w-full p-6 rounded-2xl bg-card/70 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <span className="text-xl font-bold text-primary">{category.courses.length}</span>
                    </div>
                    <div className="text-left">
                      <h3 className="font-semibold text-foreground text-lg">{category.title}</h3>
                      <p className="text-sm text-muted-foreground">{category.courses.length} courses available</p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-6 h-6 text-muted-foreground transition-transform duration-300 ${
                      openCategory === categoryIndex ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-500 ease-out ${
                  openCategory === categoryIndex ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="pt-4 grid gap-3">
                  {category.courses.map((course, courseIndex) => (
                    <div
                      key={course.name}
                      className="group p-4 rounded-xl bg-card border border-border/50 hover:border-primary/20 hover:shadow-md transition-all duration-300 cursor-pointer"
                      style={{ transitionDelay: `${courseIndex * 50}ms` }}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex-1">
                          <h4 className="font-medium text-foreground group-hover:text-primary transition-colors">
                            {course.name}
                          </h4>
                          <div className="flex flex-wrap items-center gap-2 mt-2">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${sectorColors[course.sector]}`}>
                              {course.sector}
                            </span>
                            <span className="text-xs text-muted-foreground">{course.hours} Hours</span>
                            <span className="text-xs text-muted-foreground">NSQF Level {course.level}</span>
                          </div>
                        </div>
                        <div className="shrink-0">
                          <span className="text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                            View Details &rarr;
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
