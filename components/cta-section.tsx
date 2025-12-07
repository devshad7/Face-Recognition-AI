import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

export function CTASection() {
  return (
    <section className="w-full px-4 py-20">
      <div className="container mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-primary via-primary to-primary/80 p-12 md:p-16 text-center shadow-2xl">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px]"></div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm text-primary-foreground text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4" />
              Start building today
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-6 text-balance">
              Ready to upgrade your authentication?
            </h2>

            <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto text-pretty">
              Join thousands of developers building secure, seamless identity verification experiences with FaceID.ai.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/signup">
                <Button
                  size="lg"
                  variant="secondary"
                  className="rounded-full px-8 text-base font-medium group w-full sm:w-auto"
                >
                  Get Started Free
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/developers">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-8 text-base font-medium border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 w-full sm:w-auto bg-transparent"
                >
                  View Documentation
                </Button>
              </Link>
            </div>

            <p className="text-primary-foreground/60 text-sm mt-6">
              No credit card required • 1,000 free verifications/month
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
