import Link from "next/link"
import { ChevronLeftIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AssessmentBuilder } from "@/components/assessments/builder/assessment-builder"

export default function NewAssessmentPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* Page heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">New Assessment</h1>
          <p className="text-sm text-muted-foreground">
            Build a new assessment in two steps: configure details, then add questions.
          </p>
        </div>
        <Button variant="outline" size="sm" asChild className="shrink-0">
          <Link href="/dashboard/assessments">
            <ChevronLeftIcon />
            Back to Library
          </Link>
        </Button>
      </div>

      {/* Multi-step builder */}
      <AssessmentBuilder />
    </div>
  )
}
