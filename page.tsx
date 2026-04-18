import { Navbar } from '@/components/layout/Navbar'
import { Hero } from '@/components/sections/Hero'
import { Stats } from '@/components/sections/Stats'
import { Services } from '@/components/sections/Services'
import { Marquee } from '@/components/ui/Marquee'
import { Projects } from '@/components/sections/Projects'
import { Values } from '@/components/sections/Values'
import { AIChat } from '@/components/sections/AIChat'
import { VideoSection } from '@/components/sections/VideoSection'
import { BlogSection } from '@/components/sections/BlogSection'
import { CTABanner } from '@/components/sections/CTABanner'
import { Footer } from '@/components/layout/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Marquee />
      <Projects />
      <Values />
      <AIChat />
      <VideoSection />
      <BlogSection />
      <CTABanner />
      <Footer />
    </main>
  )
}
