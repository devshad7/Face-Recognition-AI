import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ScanFace, ShieldCheck, UserCheck, Zap, Lock, Smartphone } from "lucide-react"

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="py-24 px-4 md:px-6 border-b border-border">
          <div className="container mx-auto max-w-5xl text-center">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Identity infrastructure for the internet
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              A complete suite of biometric tools designed to help you verify users, prevent fraud, and streamline
              authentication.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button className="rounded-full px-8 h-12 text-base">Start Building</Button>
              <Button
                variant="outline"
                className="border-border hover:bg-muted text-foreground rounded-full px-8 h-12 text-base bg-transparent"
              >
                Contact Sales
              </Button>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-24 px-4 md:px-6">
          <div className="container mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: ScanFace,
                  title: "Face Verification",
                  description: "Match a user's selfie to their government ID with 99.9% accuracy.",
                },
                {
                  icon: ShieldCheck,
                  title: "Liveness Detection",
                  description: "Prevent spoofing attacks with ISO 30107-3 compliant active and passive liveness.",
                },
                {
                  icon: UserCheck,
                  title: "Identity Proofing",
                  description: "Verify identities globally with support for 12,000+ document types.",
                },
                {
                  icon: Zap,
                  title: "Fast Auth",
                  description: "Sub-second authentication for high-traffic applications.",
                },
                {
                  icon: Lock,
                  title: "Fraud Prevention",
                  description: "Detect synthetic identities and deepfakes in real-time.",
                },
                {
                  icon: Smartphone,
                  title: "Mobile SDKs",
                  description: "Native iOS and Android SDKs for seamless integration.",
                },
              ].map((product, i) => (
                <div
                  key={i}
                  className="group p-8 rounded-2xl border border-border bg-card hover:bg-muted/50 transition-colors"
                >
                  <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                    <product.icon className="h-6 w-6 text-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{product.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
