import Link from "next/link"
import { ArrowRightIcon, CalendarIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CtaSection() {
  return (
    <section
      className="py-20 sm:py-28 bg-muted/40"
      aria-labelledby="cta-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center flex flex-col items-center gap-6">
          <p className="text-xs font-semibold tracking-widest uppercase text-[oklch(0.76_0.14_79)]">
            Get Started Today
          </p>
          <h2
            id="cta-heading"
            className="text-3xl font-bold tracking-tight text-balance sm:text-4xl text-foreground"
          >
            Ready to modernize your assessment program?
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed text-balance">
            Join leading central banks and financial regulators who trust CEBA
            Training Center to certify and develop their workforce.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" asChild className="font-semibold">
              <Link href="/dashboard">
                Access Platform
                <ArrowRightIcon data-icon="inline-end" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#contact">
                <CalendarIcon data-icon="inline-start" />
                Request a Demo
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
