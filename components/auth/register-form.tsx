"use client"

import * as React from "react"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  EyeIcon,
  EyeOffIcon,
  LoaderCircleIcon,
  UserPlusIcon,
  CheckCircle2Icon,
  XCircleIcon,
} from "lucide-react"
import { registerSchema, type RegisterValues } from "@/lib/schemas/auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

// Password strength indicator
function PasswordRule({
  met,
  label,
}: {
  met: boolean
  label: string
}) {
  return (
    <li className={cn("flex items-center gap-1.5 text-xs", met ? "text-green-600 dark:text-green-400" : "text-muted-foreground")}>
      {met ? (
        <CheckCircle2Icon className="size-3 shrink-0" />
      ) : (
        <XCircleIcon className="size-3 shrink-0" />
      )}
      {label}
    </li>
  )
}

export function RegisterForm() {
  const [showPassword, setShowPassword] = React.useState(false)
  const [showConfirm, setShowConfirm] = React.useState(false)
  const [isLoading, setIsLoading] = React.useState(false)
  const [isSuccess, setIsSuccess] = React.useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { acceptTerms: false },
  })

  const password = watch("password") ?? ""
  const acceptTerms = watch("acceptTerms")

  const passwordRules = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
  }

  async function onSubmit(data: RegisterValues) {
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 1800))
    setIsLoading(false)
    setIsSuccess(true)
  }

  if (isSuccess) {
    return (
      <div className="w-full max-w-md text-center">
        <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
          <div className="h-1 bg-primary" />
          <div className="px-8 py-12 flex flex-col items-center gap-4">
            <div className="flex size-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
              <CheckCircle2Icon className="size-8 text-green-600 dark:text-green-400" />
            </div>
            <h2 className="text-xl font-bold text-foreground">Account created!</h2>
            <p className="text-sm text-muted-foreground max-w-xs text-balance">
              Your request has been submitted. A system administrator will activate
              your account within 1 business day.
            </p>
            <Button asChild className="mt-2 w-full font-semibold">
              <Link href="/login">Back to Sign In</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full max-w-md">
      <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
        {/* Top accent bar */}
        <div className="h-1 bg-primary" />

        <div className="px-8 py-8">
          {/* Header */}
          <div className="flex flex-col items-center gap-2 mb-7 text-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-1">
              <UserPlusIcon className="size-6" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Create account
            </h1>
            <p className="text-sm text-muted-foreground">
              Register for CEBA Training Center access
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
            {/* Full name */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="reg-fullname">Full name</Label>
              <Input
                id="reg-fullname"
                type="text"
                autoComplete="name"
                placeholder="Ahmed Benali"
                aria-invalid={!!errors.fullName}
                disabled={isLoading}
                {...register("fullName")}
              />
              {errors.fullName && (
                <p className="text-xs text-destructive" role="alert">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            {/* Corporate email */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="reg-email">
                Corporate email{" "}
                <span className="text-muted-foreground font-normal">(.dz domain)</span>
              </Label>
              <Input
                id="reg-email"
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

            {/* Role */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="reg-role">Role</Label>
              <Select
                onValueChange={(val) =>
                  setValue("role", val as "quizzer" | "administrator", {
                    shouldValidate: true,
                  })
                }
                disabled={isLoading}
              >
                <SelectTrigger id="reg-role" aria-invalid={!!errors.role}>
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="quizzer">
                    <span className="font-medium">Quizzer</span>
                    <span className="text-muted-foreground text-xs ml-1.5">— Assessment participant</span>
                  </SelectItem>
                  <SelectItem value="administrator">
                    <span className="font-medium">Administrator</span>
                    <span className="text-muted-foreground text-xs ml-1.5">— Platform manager</span>
                  </SelectItem>
                </SelectContent>
              </Select>
              {errors.role && (
                <p className="text-xs text-destructive" role="alert">
                  {errors.role.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="reg-password">Password</Label>
              <div className="relative">
                <Input
                  id="reg-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="••••••••"
                  className="pr-10"
                  aria-invalid={!!errors.password}
                  disabled={isLoading}
                  {...register("password")}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOffIcon className="size-4" /> : <EyeIcon className="size-4" />}
                </button>
              </div>
              {/* Strength rules */}
              {password.length > 0 && (
                <ul className="flex flex-col gap-1 mt-1 pl-0.5">
                  <PasswordRule met={passwordRules.length} label="At least 8 characters" />
                  <PasswordRule met={passwordRules.uppercase} label="At least one uppercase letter" />
                  <PasswordRule met={passwordRules.number} label="At least one number" />
                </ul>
              )}
              {errors.password && (
                <p className="text-xs text-destructive" role="alert">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Confirm password */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="reg-confirm">Confirm password</Label>
              <div className="relative">
                <Input
                  id="reg-confirm"
                  type={showConfirm ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="••••••••"
                  className="pr-10"
                  aria-invalid={!!errors.confirmPassword}
                  disabled={isLoading}
                  {...register("confirmPassword")}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setShowConfirm((p) => !p)}
                  aria-label={showConfirm ? "Hide password" : "Show password"}
                  tabIndex={-1}
                >
                  {showConfirm ? <EyeOffIcon className="size-4" /> : <EyeIcon className="size-4" />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-xs text-destructive" role="alert">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {/* Terms */}
            <div className="flex flex-col gap-1">
              <div className="flex items-start gap-2.5">
                <Checkbox
                  id="accept-terms"
                  checked={acceptTerms}
                  onCheckedChange={(checked) =>
                    setValue("acceptTerms", checked === true, { shouldValidate: true })
                  }
                  disabled={isLoading}
                  className="mt-0.5"
                />
                <Label
                  htmlFor="accept-terms"
                  className="text-sm font-normal text-muted-foreground leading-relaxed cursor-pointer"
                >
                  I agree to the{" "}
                  <Link href="/terms" className="text-primary hover:underline underline-offset-2 font-medium">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy" className="text-primary hover:underline underline-offset-2 font-medium">
                    Privacy Policy
                  </Link>
                </Label>
              </div>
              {errors.acceptTerms && (
                <p className="text-xs text-destructive pl-6" role="alert">
                  {errors.acceptTerms.message}
                </p>
              )}
            </div>

            {/* Submit */}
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
              {isLoading ? "Creating account…" : "Create Account"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-primary hover:underline underline-offset-2"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
