import { Suspense } from "react"
import type { Metadata } from "next"
import { RegisterForm } from "@/components/auth/register-form"
import { RegisterSkeleton } from "@/components/auth/register-skeleton"

export const metadata: Metadata = {
  title: "Create Account — CEBA Training Center",
  description: "Register for a CEBA Training Center account.",
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<RegisterSkeleton />}>
      <RegisterForm />
    </Suspense>
  )
}
