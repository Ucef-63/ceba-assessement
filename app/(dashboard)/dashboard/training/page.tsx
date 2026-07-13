import {
  ShieldCheckIcon,
  TrendingDownIcon,
  ScaleIcon,
  LockIcon,
  BuildingIcon,
  BookOpenIcon,
  UsersIcon,
  FilesIcon,
  ChevronRightIcon,
} from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { trainingPrograms, TrainingProgram } from "@/lib/data/training"
import { cn } from "@/lib/utils"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  ShieldCheckIcon,
  TrendingDownIcon,
  ScaleIcon,
  LockIcon,
  BuildingIcon,
}

const moduleStatusConfig = {
  Active: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400",
  Draft: "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400",
  Inactive: "bg-muted text-muted-foreground",
}

function completionColor(pct: number) {
  if (pct >= 75) return "text-emerald-600 dark:text-emerald-400"
  if (pct >= 40) return "text-amber-600 dark:text-amber-400"
  return "text-red-600 dark:text-red-400"
}

function ProgramCard({ program }: { program: TrainingProgram }) {
  const Icon = iconMap[program.icon] ?? BookOpenIcon
  const completion = program.overallCompletion

  return (
    <Card className="border-border/60 flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center size-10 rounded-lg bg-primary/8 shrink-0">
              <Icon className="size-5 text-primary" />
            </div>
            <div className="flex flex-col gap-0.5 min-w-0">
              <CardTitle className="text-base font-semibold leading-tight">
                {program.name}
              </CardTitle>
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-muted-foreground">
                  {program.totalModules} modules
                </span>
                <span className="text-muted-foreground/40">·</span>
                <span className="text-[11px] text-muted-foreground">
                  {program.totalAssessments} assessments
                </span>
              </div>
            </div>
          </div>
          <span className={cn("text-xl font-bold tabular-nums shrink-0", completionColor(completion))}>
            {completion}%
          </span>
        </div>
        <CardDescription className="text-xs leading-relaxed mt-1">
          {program.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-4 flex-1">
        {/* Overall progress */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Overall Completion</span>
            <div className="flex items-center gap-1">
              <UsersIcon className="size-3 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                {program.enrolledParticipants.toLocaleString()} enrolled
              </span>
            </div>
          </div>
          <Progress value={completion} className="h-2" />
        </div>

        <Separator className="opacity-50" />

        {/* Module list */}
        <div className="flex flex-col gap-0">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">
            Modules
          </p>
          <div className="flex flex-col gap-1">
            {program.modules.map((mod) => (
              <div
                key={mod.id}
                className="flex items-center gap-2 rounded-md px-2 py-2 hover:bg-muted/40 transition-colors group"
              >
                <ChevronRightIcon className="size-3 text-muted-foreground/50 shrink-0 group-hover:text-primary transition-colors" />
                <span className="flex-1 text-sm text-foreground truncate">{mod.name}</span>
                <div className="flex items-center gap-2 shrink-0">
                  {mod.assessments > 0 && (
                    <div className="flex items-center gap-1">
                      <FilesIcon className="size-3 text-muted-foreground" />
                      <span className="text-[11px] text-muted-foreground">{mod.assessments}</span>
                    </div>
                  )}
                  <Badge
                    variant="secondary"
                    className={cn("text-[10px] px-1.5 py-0", moduleStatusConfig[mod.status])}
                  >
                    {mod.status}
                  </Badge>
                  {mod.completionRate > 0 && (
                    <span className={cn("text-xs font-semibold tabular-nums w-8 text-right", completionColor(mod.completionRate))}>
                      {mod.completionRate}%
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default function TrainingPage() {
  const totalParticipants = trainingPrograms.reduce((s, p) => s + p.enrolledParticipants, 0)
  const totalAssessments = trainingPrograms.reduce((s, p) => s + p.totalAssessments, 0)
  const avgCompletion = Math.round(
    trainingPrograms.reduce((s, p) => s + p.overallCompletion, 0) / trainingPrograms.length
  )

  return (
    <div className="flex flex-col gap-6">
      {/* Page heading */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Training Programs</h1>
        <p className="text-sm text-muted-foreground">
          View programs, modules, and participant completion across all training tracks.
        </p>
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Programs", value: trainingPrograms.length, icon: BookOpenIcon },
          { label: "Participants", value: totalParticipants.toLocaleString(), icon: UsersIcon },
          { label: "Avg. Completion", value: `${avgCompletion}%`, icon: TrendingDownIcon },
        ].map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className="flex items-center gap-3 rounded-lg border border-border/60 bg-card px-4 py-3"
            >
              <div className="flex items-center justify-center size-8 rounded-md bg-primary/8 shrink-0">
                <Icon className="size-4 text-primary" />
              </div>
              <div className="flex flex-col gap-0 min-w-0">
                <span className="text-lg font-bold text-foreground">{stat.value}</span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-wide">{stat.label}</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Program cards */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {trainingPrograms.map((program) => (
          <ProgramCard key={program.id} program={program} />
        ))}
      </div>
    </div>
  )
}
