import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative w-full pt-24 pb-12 md:pt-32 md:pb-20 px-4 flex flex-col items-center text-center overflow-hidden">
      <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20"></div>

      <div className="inline-flex items-center rounded-full border border-border bg-secondary/50 px-3 py-1 text-sm text-muted-foreground backdrop-blur-sm mb-8 hover:bg-secondary transition-colors cursor-pointer">
        <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
        New: Emotion Detection API v2.0
        <ChevronRight className="ml-1 h-4 w-4" />
      </div>

      <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight max-w-4xl bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/50 mb-6">
        Identity verification <br /> for the modern web.
      </h1>

      <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed">
        Secure, fast, and privacy-focused face recognition infrastructure. Deploy enterprise-grade biometrics with a
        single line of code.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <Button size="lg" className="rounded-full px-8 text-base font-medium w-full sm:w-auto">
          Start Building
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="rounded-full px-8 text-base font-medium w-full sm:w-auto bg-transparent"
        >
          View Documentation
        </Button>
      </div>
    </section>
  )
}
