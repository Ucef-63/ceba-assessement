"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { CheckIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { StepMetadata } from "./step-metadata"
import { StepQuestions } from "./step-questions"
import { MetadataValues, QuestionValues } from "@/lib/schemas/assessment-builder"

type Step = 1 | 2

const steps = [
  { id: 1, label: "Assessment Details", description: "Title, program, difficulty" },
  { id: 2, label: "Questions", description: "Add & configure questions" },
]

export function AssessmentBuilder() {
  const router = useRouter()
  const [step, setStep] = useState<Step>(1)
  const [metadata, setMetadata] = useState<MetadataValues | null>(null)

  function handleMetadataNext(values: MetadataValues) {
    setMetadata(values)
    setStep(2)
  }

  function handleSaveDraft(questions: QuestionValues[]) {
    // In production this would call an API route
    console.log("[v0] Saving draft:", { metadata, questions })
    router.push("/dashboard/assessments?saved=draft")
  }

  function handlePublish(questions: QuestionValues[]) {
    console.log("[v0] Publishing:", { metadata, questions })
    router.push("/dashboard/assessments?saved=published")
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Step indicator */}
      <nav aria-label="Assessment builder steps">
        <ol className="flex items-center gap-0">
          {steps.map((s, i) => {
            const isDone = step > s.id
            const isCurrent = step === s.id
            const isLast = i === steps.length - 1

            return (
              <li key={s.id} className="flex items-center flex-1">
                <div className="flex items-center gap-3">
                  {/* Circle */}
                  <div
                    className={cn(
                      "flex items-center justify-center size-8 rounded-full border-2 shrink-0 text-sm font-bold transition-colors",
                      isDone
                        ? "border-primary bg-primary text-primary-foreground"
                        : isCurrent
                        ? "border-primary bg-background text-primary"
                        : "border-border bg-background text-muted-foreground"
                    )}
                    aria-current={isCurrent ? "step" : undefined}
                  >
                    {isDone ? <CheckIcon className="size-4" /> : s.id}
                  </div>
                  {/* Labels */}
                  <div className="flex flex-col gap-0 hidden sm:flex">
                    <span
                      className={cn(
                        "text-sm font-semibold leading-tight",
                        isCurrent ? "text-foreground" : "text-muted-foreground"
                      )}
                    >
                      {s.label}
                    </span>
                    <span className="text-[11px] text-muted-foreground">{s.description}</span>
                  </div>
                </div>
                {/* Connector */}
                {!isLast && (
                  <div
                    className={cn(
                      "flex-1 h-px mx-4 transition-colors",
                      isDone ? "bg-primary" : "bg-border/60"
                    )}
                  />
                )}
              </li>
            )
          })}
        </ol>
      </nav>

      {/* Step content */}
      {step === 1 && (
        <StepMetadata
          defaultValues={metadata ?? undefined}
          onNext={handleMetadataNext}
        />
      )}
      {step === 2 && metadata && (
        <StepQuestions
          metadata={metadata}
          onBack={() => setStep(1)}
          onSaveDraft={handleSaveDraft}
          onPublish={handlePublish}
        />
      )}
    </div>
  )
}
