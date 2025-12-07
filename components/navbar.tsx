import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ScanFace } from "lucide-react"
import { ModeToggle } from "@/components/mode-toggle"

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <ScanFace className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold tracking-tight">
            FaceID<span className="text-muted-foreground">.ai</span>
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <Link href="/products" className="hover:text-foreground transition-colors">
            Products
          </Link>
          <Link href="/solutions" className="hover:text-foreground transition-colors">
            Solutions
          </Link>
          <Link href="/developers" className="hover:text-foreground transition-colors">
            Developers
          </Link>
          <Link href="/pricing" className="hover:text-foreground transition-colors">
            Pricing
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="text-sm font-medium text-muted-foreground hover:text-foreground hidden sm:block"
          >
            Log in
          </Link>
          <Link href="/signup">
            <Button className="rounded-full px-6 h-8 text-sm font-medium">Start Free</Button>
          </Link>
          <ModeToggle />
        </div>
      </div>
    </header>
  )
}
