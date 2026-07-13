import { Suspense } from "react"
import type { Metadata } from "next"
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form"
import { Skeleton } from "@/components/ui/skeleton"

export const metadata: Metadata = {
  title: "Reset Password — CEBA Training Center",
  description: "Request a password reset link for your CEBA Training Center account.",
}

function ForgotPasswordSkeleton() {
  return (
    <div className="w-full max-w-sm">
      <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
        <div className="h-1 bg-primary" />
        <div className="px-8 py-8 flex flex-col gap-4">
          <div className="flex flex-col items-center gap-2 mb-3">
            <Skeleton className="size-12 rounded-full" />
            <Skeleton className="h-6 w-36" />
            <Skeleton className="h-4 w-56" />
            <Skeleton className="h-4 w-48" />
          </div>
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-10 w-full rounded-md" />
          <Skeleton className="h-10 w-full rounded-md mt-1" />
          <Skeleton className="h-8 w-32 self-center mt-2" />
        </div>
      </div>
    </div>
  )
}

export default function ForgotPasswordPage() {
  return (
    <Suspense fallback={<ForgotPasswordSkeleton />}>
      <ForgotPasswordForm />
    </Suspense>
  )
}
