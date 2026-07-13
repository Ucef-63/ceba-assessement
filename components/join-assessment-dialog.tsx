"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { LoaderCircleIcon, HashIcon, ArrowRightIcon } from "lucide-react"
import { joinAssessmentSchema, type JoinAssessmentValues } from "@/lib/schemas/auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"

interface JoinAssessmentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function JoinAssessmentDialog({ open, onOpenChange }: JoinAssessmentDialogProps) {
  const [isLoading, setIsLoading] = React.useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<JoinAssessmentValues>({
    resolver: zodResolver(joinAssessmentSchema),
  })

  async function onSubmit(data: JoinAssessmentValues) {
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 1400))
    setIsLoading(false)
    onOpenChange(false)
    reset()
    // TODO: navigate to the live session
    console.log("[v0] join assessment data:", data)
  }

  function handleOpenChange(val: boolean) {
    if (!isLoading) {
      onOpenChange(val)
      if (!val) reset()
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary mb-1">
            <HashIcon className="size-5" />
          </div>
          <DialogTitle className="text-xl font-bold">Join Assessment</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Enter the room code provided by your assessor and your details to join
            the live session.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4 mt-1">
          {/* Room code — prominent */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="join-code" className="font-semibold">
              Room Code
            </Label>
            <Input
              id="join-code"
              type="text"
              inputMode="numeric"
              pattern="\d{6}"
              maxLength={6}
              placeholder="000000"
              autoComplete="off"
              aria-invalid={!!errors.roomCode}
              disabled={isLoading}
              className="text-2xl font-bold tracking-[0.35em] text-center h-14"
              {...register("roomCode")}
            />
            {errors.roomCode && (
              <p className="text-xs text-destructive text-center" role="alert">
                {errors.roomCode.message}
              </p>
            )}
          </div>

          <Separator />

          {/* Name row */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="join-firstname">First name</Label>
              <Input
                id="join-firstname"
                type="text"
                placeholder="Ahmed"
                autoComplete="given-name"
                aria-invalid={!!errors.firstName}
                disabled={isLoading}
                {...register("firstName")}
              />
              {errors.firstName && (
                <p className="text-xs text-destructive" role="alert">
                  {errors.firstName.message}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="join-lastname">Last name</Label>
              <Input
                id="join-lastname"
                type="text"
                placeholder="Benali"
                autoComplete="family-name"
                aria-invalid={!!errors.lastName}
                disabled={isLoading}
                {...register("lastName")}
              />
              {errors.lastName && (
                <p className="text-xs text-destructive" role="alert">
                  {errors.lastName.message}
                </p>
              )}
            </div>
          </div>

          {/* Optional fields */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="join-empid" className="text-muted-foreground font-normal">
                Employee ID{" "}
                <span className="text-xs">(optional)</span>
              </Label>
              <Input
                id="join-empid"
                type="text"
                placeholder="EMP-0001"
                autoComplete="off"
                disabled={isLoading}
                {...register("employeeId")}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="join-dept" className="text-muted-foreground font-normal">
                Department{" "}
                <span className="text-xs">(optional)</span>
              </Label>
              <Input
                id="join-dept"
                type="text"
                placeholder="Finance"
                autoComplete="organization-title"
                disabled={isLoading}
                {...register("department")}
              />
            </div>
          </div>

          {/* Submit */}
          <Button
            type="submit"
            className="w-full font-semibold mt-1"
            disabled={isLoading}
          >
            {isLoading ? (
              <LoaderCircleIcon data-icon="inline-start" className="animate-spin" />
            ) : (
              <ArrowRightIcon data-icon="inline-end" />
            )}
            {isLoading ? "Joining session…" : "Join Session"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
