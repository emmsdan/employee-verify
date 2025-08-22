import React from "react"
import { Button } from "~/ui/components/ui/button"
import { Header } from "~/ui/components/header"
import {Link} from "~/ui/components/link"

export function HeroSection() {
  return (
    <section
      className="flex flex-col items-center text-center relative mx-auto rounded-2xl overflow-hidden my-6 py-0 px-4
         w-full h-[400px] md:w-[1220px] md:h-[600px] lg:h-[810px] md:px-0"
    >
      {/* ... existing code ... */}

      {/* Header positioned at top of hero container */}
      <div className="absolute top-0 left-0 right-0 z-20">
        <Header />
      </div>

      <div className="relative z-10 space-y-4 md:space-y-5 lg:space-y-6 mb-6 md:mb-7 lg:mb-9 max-w-md md:max-w-[500px] lg:max-w-[588px] mt-16 md:mt-[120px] lg:mt-[160px] px-4">
        {/* <CHANGE> Updated hero content for Rateme.ng */}
        <h1 className="text-foreground text-3xl md:text-4xl lg:text-6xl font-semibold leading-tight">
          AI-Powered Verification Platform
        </h1>
        <p className="text-muted-foreground text-base md:text-base lg:text-lg font-medium leading-relaxed max-w-lg mx-auto">
          Verify employee status automatically. Support small businesses with simple employee verification, powerful integrations, and real-time monitoring tools.
        </p>
      </div>

      <div className="relative z-10 flex flex-col sm:flex-row gap-4 items-center">
        {/* <CHANGE> Updated CTA buttons for Rateme.ng */}
        <Link href="#">
          <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90 px-8 py-3 rounded-full font-medium text-base shadow-lg ring-1 ring-white/10">
            Get Started
          </Button>
        </Link>
        <Link href="#">
          <Button variant="ghost" className="text-foreground hover:bg-accent px-8 py-3 rounded-full font-medium text-base border border-border">
            View Demo
          </Button>
        </Link>
      </div>
    </section>
  )
}