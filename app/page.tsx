import { PublicHeader } from "@/components/public-header"
import { HeroSection } from "@/components/hero-section"
import { FeaturesGrid } from "@/components/features-grid"
import { StatsSection } from "@/components/stats-section"
import { CtaSection } from "@/components/cta-section"
import { PublicFooter } from "@/components/public-footer"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader />
      <main className="flex-1">
        <HeroSection />
        <FeaturesGrid />
        <StatsSection />
        <CtaSection />
      </main>
      <PublicFooter />
    </div>
  )
}
