"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRightIcon, ShieldCheckIcon, TrendingUpIcon, HashIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { JoinAssessmentDialog } from "@/components/join-assessment-dialog"

export function HeroSection() {
  const [joinOpen, setJoinOpen] = React.useState(false)

  return (
    <>
      <section
        className="relative overflow-hidden bg-primary text-primary-foreground"
        aria-labelledby="hero-heading"
      >
        {/* Subtle dot-grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
          aria-hidden="true"
        />

        {/* Decorative bottom wave */}
        <div
          className="absolute bottom-0 left-0 right-0 h-16 bg-background"
          style={{ clipPath: "ellipse(55% 100% at 50% 100%)" }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="flex flex-col items-center text-center gap-8 max-w-3xl mx-auto">
            {/* Eyebrow badge */}
            <Badge
              variant="secondary"
              className="bg-white/15 text-primary-foreground border-white/25 hover:bg-white/15 gap-1.5 px-3 py-1 text-xs font-medium tracking-wide uppercase"
            >
              <ShieldCheckIcon className="size-3" />
              Trusted by Central Banking Institutions
            </Badge>

            {/* Heading */}
            <h1
              id="hero-heading"
              className="text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl lg:text-6xl"
            >
              Elevate Your Institution&apos;s{" "}
              <span className="text-[oklch(0.76_0.14_79)]">
                Assessment Standards
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-lg text-primary-foreground/80 text-balance leading-relaxed max-w-2xl">
              CEBA Training Center delivers enterprise-grade assessments, live
              proctoring, and analytics tailored for central bank professionals.
              Certify your workforce with confidence.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button
                size="lg"
                asChild
                className="bg-[oklch(0.76_0.14_79)] text-[oklch(0.14_0.04_79)] hover:bg-[oklch(0.70_0.14_79)] font-semibold shadow-lg"
              >
                <Link href="/register">
                  Get Started
                  <ArrowRightIcon data-icon="inline-end" />
                </Link>
              </Button>

              {/* Join Assessment — for guest quizzees */}
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 bg-white/10 text-primary-foreground hover:bg-white/20 hover:text-primary-foreground gap-2"
                onClick={() => setJoinOpen(true)}
              >
                <HashIcon className="size-4 shrink-0" />
                Join Assessment
              </Button>
            </div>

            {/* Helper note for guests */}
            <p className="text-xs text-primary-foreground/55 -mt-2">
              Have a room code from your assessor?{" "}
              <button
                type="button"
                className="underline underline-offset-2 hover:text-primary-foreground/80 transition-colors"
                onClick={() => setJoinOpen(true)}
              >
                Click &quot;Join Assessment&quot;
              </button>{" "}
              to enter without an account.
            </p>

            {/* Social proof row */}
            <div className="flex flex-wrap items-center justify-center gap-6 pt-2 text-sm text-primary-foreground/70">
              <div className="flex items-center gap-1.5">
                <TrendingUpIcon className="size-4 text-[oklch(0.76_0.14_79)]" />
                <span>10,000+ assessments administered</span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-white/20" aria-hidden="true" />
              <div className="flex items-center gap-1.5">
                <ShieldCheckIcon className="size-4 text-[oklch(0.76_0.14_79)]" />
                <span>ISO 27001 compliant</span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-white/20" aria-hidden="true" />
              <span>99.9% uptime SLA</span>
            </div>
          </div>
        </div>
      </section>

      <JoinAssessmentDialog open={joinOpen} onOpenChange={setJoinOpen} />
    </>
  )
}
