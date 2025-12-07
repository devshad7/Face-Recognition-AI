import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PricingToggle } from "@/components/pricing-toggle"
import { FAQSection } from "@/components/faq-section"
import { CTASection } from "@/components/cta-section"

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <section className="py-24 px-4 md:px-6">
          <div className="container mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Simple, transparent pricing</h1>
            <p className="text-xl text-muted-foreground">Start for free, scale as you grow. No hidden fees.</p>
          </div>

          <div className="container mx-auto max-w-6xl">
            <PricingToggle />
          </div>
        </section>

        <div className="flex flex-col items-center">
          <FAQSection />
          <CTASection />
        </div>
      </main>
      <Footer />
    </div>
  )
}
