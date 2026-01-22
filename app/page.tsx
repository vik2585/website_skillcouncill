import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Stats } from "@/components/stats"
import { About } from "@/components/about"
import { Sectors } from "@/components/sectors"
import { Programs } from "@/components/programs"
import { Courses } from "@/components/courses"
import { Startups } from "@/components/startups"
import { GreenEconomy } from "@/components/green-economy"
import { Leadership } from "@/components/leadership"
import { Community } from "@/components/community"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Stats />
      <About />
      <Sectors />
      <Programs />
      <Courses />
      <GreenEconomy />
      <Startups />
      <Leadership />
      <Community />
      <Footer />
    </main>
  )
}
