"use client"

import * as React from "react"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { ArrowLeftIcon, LoaderCircleIcon, MailIcon, SendIcon } from "lucide-react"
import { forgotPasswordSchema, type ForgotPasswordValues } from "@/lib/schemas/auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function ForgotPasswordForm() {
  const [isLoading, setIsLoading] = React.useState(false)
  const [isSubmitted, setIsSubmitted] = React.useState(false)
  const [submittedEmail, setSubmittedEmail] = React.useState("")

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
  })

  async function onSubmit(data: ForgotPasswordValues) {
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 1500))
    setIsLoading(false)
    setSubmittedEmail(data.email)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="w-full max-w-sm">
        <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
          <div className="h-1 bg-primary" />
          <div className="px-8 py-10 flex flex-col items-center gap-4 text-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <MailIcon className="size-7" />
            </div>
            <div className="flex flex-col gap-1.5">
              <h2 className="text-xl font-bold text-foreground">Check your inbox</h2>
              <p className="text-sm text-muted-foreground leading-relaxed text-balance">
                We&apos;ve sent a password reset link to{" "}
                <span className="font-medium text-foreground">{submittedEmail}</span>. The link
                expires in 30 minutes.
              </p>
            </div>
            <div className="flex flex-col gap-2.5 w-full mt-2">
              <Button asChild className="font-semibold">
                <Link href="/login">
                  <ArrowLeftIcon data-icon="inline-start" />
                  Back to Sign In
                </Link>
              </Button>
              <Button
                variant="ghost"
                type="button"
                className="text-muted-foreground text-sm"
                onClick={() => setIsSubmitted(false)}
              >
                Resend email
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Didn&apos;t receive it? Check your spam folder or contact{" "}
              <a href="mailto:support@ceba.dz" className="text-primary hover:underline underline-offset-2">
                support@ceba.dz
              </a>
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full max-w-sm">
      <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
        {/* Top accent bar */}
        <div className="h-1 bg-primary" />

        <div className="px-8 py-8">
          {/* Header */}
          <div className="flex flex-col items-center gap-2 mb-7 text-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-1">
              <SendIcon className="size-5" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Reset password
            </h1>
            <p className="text-sm text-muted-foreground text-balance leading-relaxed">
              Enter your corporate email address and we&apos;ll send you a
              secure reset link.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="forgot-email">Email address</Label>
              <Input
                id="forgot-email"
                type="email"
                autoComplete="email"
                placeholder="you@institution.dz"
                aria-invalid={!!errors.email}
                disabled={isLoading}
                {...register("email")}
              />
              {errors.email && (
                <p className="text-xs text-destructive" role="alert">
                  {errors.email.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full mt-1 font-semibold"
              disabled={isLoading}
            >
              {isLoading && (
                <LoaderCircleIcon
                  data-icon="inline-start"
                  className="animate-spin"
                />
              )}
              {isLoading ? "Sending link…" : "Send Reset Link"}
            </Button>
          </form>

          <div className="mt-6 flex items-center justify-center">
            <Button variant="ghost" size="sm" asChild className="text-muted-foreground gap-1.5">
              <Link href="/login">
                <ArrowLeftIcon className="size-3.5" />
                Back to sign in
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
