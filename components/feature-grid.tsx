import { ShieldCheck, Globe, Code2, Fingerprint } from "lucide-react"

const features = [
  {
    title: "Enterprise Security",
    description: "SOC2 Type II certified infrastructure with end-to-end encryption for all biometric data.",
    icon: ShieldCheck,
    colSpan: "lg:col-span-2",
  },
  {
    title: "Global Latency",
    description: "< 100ms response time worldwide via our edge network.",
    icon: Globe,
    colSpan: "lg:col-span-1",
  },
  {
    title: "Liveness Detection",
    description: "Advanced anti-spoofing technology prevents presentation attacks using 3D depth analysis.",
    icon: Fingerprint,
    colSpan: "lg:col-span-1",
  },
  {
    title: "Developer First",
    description: "Simple REST APIs and SDKs for React, Python, and iOS. Integrate in minutes, not weeks.",
    icon: Code2,
    colSpan: "lg:col-span-2",
  },
]

export function FeatureGrid() {
  return (
    <section className="w-full max-w-6xl px-4 py-20">
      <div className="mb-12">
        <h2 className="text-3xl font-bold tracking-tight text-foreground mb-4">Built for scale</h2>
        <p className="text-muted-foreground max-w-2xl">
          Our infrastructure handles millions of verifications daily for the world's fastest growing companies.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((feature, i) => (
          <div
            key={i}
            className={`group relative overflow-hidden rounded-xl border border-border bg-card p-8 hover:bg-muted/50 transition-colors ${feature.colSpan}`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 border border-primary/20 text-primary group-hover:scale-110 transition-all duration-300">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
