import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { ScannerInterface } from "@/components/scanner-interface"
import { FeatureGrid } from "@/components/feature-grid"
import { StatsSection } from "@/components/stats-section"
import { Testimonials } from "@/components/testimonials"
import { FAQSection } from "@/components/faq-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      <Navbar />
      <main className="flex flex-col items-center justify-center">
        <Hero />
        <ScannerInterface />
        <FeatureGrid />
        <StatsSection />
        <Testimonials />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
