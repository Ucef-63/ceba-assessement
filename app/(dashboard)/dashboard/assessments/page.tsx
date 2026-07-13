import Link from "next/link"
import { FilePlusIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AssessmentTable } from "@/components/assessments/assessment-table"

export default function AssessmentsPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* Page heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Assessment Library</h1>
          <p className="text-sm text-muted-foreground">
            Manage, search, and organise all assessments across training programs.
          </p>
        </div>
        <Button size="sm" asChild className="shrink-0">
          <Link href="/dashboard/assessments/new">
            <FilePlusIcon />
            New Assessment
          </Link>
        </Button>
      </div>

      {/* Filterable, sortable table */}
      <AssessmentTable />
    </div>
  )
}
