import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Book, Code2, Box } from "lucide-react"

export default function DevelopersPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <section className="py-24 px-4 md:px-6 border-b border-border">
          <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center rounded-full border border-border bg-muted/50 px-3 py-1 text-sm text-muted-foreground mb-6">
                <span className="flex h-2 w-2 rounded-full bg-green-500 mr-2"></span>
                v2.0 API is now live
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
                Built for developers, by developers
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Integrate world-class biometrics with just a few lines of code. Comprehensive SDKs, clear documentation,
                and 99.99% uptime.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button className="rounded-full px-6">Read the Docs</Button>
                <Button
                  variant="outline"
                  className="border-border hover:bg-muted text-foreground rounded-full px-6 bg-transparent"
                >
                  Get API Keys
                </Button>
              </div>
            </div>
            <div className="relative rounded-xl border border-border bg-[#0A0A0A] p-4 shadow-2xl dark:bg-black">
              {/* Note: Kept code block dark intentionally for contrast, or could be themed */}
              <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-4">
                <div className="h-3 w-3 rounded-full bg-red-500/20 border border-red-500/50" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                <div className="h-3 w-3 rounded-full bg-green-500/20 border border-green-500/50" />
                <span className="ml-2 text-xs text-zinc-500 font-mono">verify-user.ts</span>
              </div>
              <pre className="font-mono text-sm overflow-x-auto">
                <code className="text-zinc-300">
                  <span className="text-purple-400">import</span> {"{ FaceID }"}{" "}
                  <span className="text-purple-400">from</span> <span className="text-green-400">'@faceid/sdk'</span>;
                  {"\n\n"}
                  <span className="text-purple-400">const</span> client = <span className="text-purple-400">new</span>{" "}
                  FaceID(process.env.API_KEY);{"\n\n"}
                  <span className="text-purple-400">const</span> verification ={" "}
                  <span className="text-purple-400">await</span> client.verify({"{"}
                  {"\n"}
                  {"  "}image: <span className="text-green-400">base64Image</span>,{"\n"}
                  {"  "}threshold: <span className="text-orange-400">0.95</span>,{"\n"}
                  {"  "}liveness: <span className="text-blue-400">true</span>
                  {"\n"}
                  {"}"});{"\n\n"}
                  console.log(verification.isMatch); <span className="text-zinc-500">// true</span>
                </code>
              </pre>
            </div>
          </div>
        </section>

        <section className="py-24 px-4 md:px-6">
          <div className="container mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-6 rounded-2xl border border-border bg-card">
                <Book className="h-8 w-8 mb-4 text-primary" />
                <h3 className="text-lg font-bold mb-2">Documentation</h3>
                <p className="text-muted-foreground mb-4">Detailed guides and API references for all our products.</p>
                <a href="#" className="text-sm font-medium hover:underline text-primary">
                  Explore docs →
                </a>
              </div>
              <div className="p-6 rounded-2xl border border-border bg-card">
                <Box className="h-8 w-8 mb-4 text-primary" />
                <h3 className="text-lg font-bold mb-2">SDKs & Libraries</h3>
                <p className="text-muted-foreground mb-4">
                  Official libraries for Node.js, Python, Go, iOS, and Android.
                </p>
                <a href="#" className="text-sm font-medium hover:underline text-primary">
                  View libraries →
                </a>
              </div>
              <div className="p-6 rounded-2xl border border-border bg-card">
                <Code2 className="h-8 w-8 mb-4 text-primary" />
                <h3 className="text-lg font-bold mb-2">API Reference</h3>
                <p className="text-muted-foreground mb-4">
                  Explore our REST and GraphQL APIs with interactive examples.
                </p>
                <a href="#" className="text-sm font-medium hover:underline text-primary">
                  Browse API →
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
