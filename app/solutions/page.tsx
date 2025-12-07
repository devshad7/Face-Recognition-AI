import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Building2, Stethoscope, Plane, Landmark, ShoppingBag, Gamepad2 } from "lucide-react"

export default function SolutionsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <section className="py-24 px-4 md:px-6">
          <div className="container mx-auto max-w-4xl">
            <span className="text-sm font-mono text-muted-foreground mb-4 block">SOLUTIONS</span>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Solved for every industry</h1>
            <p className="text-xl text-muted-foreground mb-12">
              From fintech to healthcare, FaceID.ai provides the security layer for the world's most demanding sectors.
            </p>
          </div>
        </section>

        <section className="pb-24 px-4 md:px-6">
          <div className="container mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: Landmark,
                  title: "Financial Services",
                  description: "KYC compliance, transaction authorization, and account recovery.",
                  features: ["AML Compliance", "High-value transfers", "Account onboarding"],
                },
                {
                  icon: Stethoscope,
                  title: "Healthcare",
                  description: "Secure patient access and telemedicine verification.",
                  features: ["HIPAA Compliance", "Patient check-in", "Prescription pickup"],
                },
                {
                  icon: Plane,
                  title: "Travel & Transport",
                  description: "Contactless boarding and check-in experiences.",
                  features: ["Digital IDs", "Border control", "Lounge access"],
                },
                {
                  icon: ShoppingBag,
                  title: "E-commerce",
                  description: "Prevent chargebacks and verify high-value purchases.",
                  features: ["Age verification", "Fraud reduction", "Secure checkout"],
                },
                {
                  icon: Building2,
                  title: "Enterprise",
                  description: "Physical access control and employee attendance.",
                  features: ["Office entry", "Time tracking", "Visitor management"],
                },
                {
                  icon: Gamepad2,
                  title: "Gaming",
                  description: "Age verification and player account protection.",
                  features: ["Age assurance", "Multi-accounting prevention", "Account recovery"],
                },
              ].map((solution, i) => (
                <div key={i} className="p-8 rounded-2xl border border-border bg-card">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                      <solution.icon className="h-5 w-5 text-foreground" />
                    </div>
                    <h3 className="text-xl font-bold">{solution.title}</h3>
                  </div>
                  <p className="text-muted-foreground mb-6">{solution.description}</p>
                  <ul className="space-y-2">
                    {solution.features.map((feature, j) => (
                      <li key={j} className="flex items-center text-sm text-muted-foreground">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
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
