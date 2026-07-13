import Link from "next/link"
import { FilePlusIcon, MonitorPlayIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { StatCards } from "@/components/dashboard/stat-cards"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { UpcomingSessions } from "@/components/dashboard/upcoming-sessions"
import { ActivityChart } from "@/components/dashboard/activity-chart"
import { CompetencyChart } from "@/components/dashboard/competency-chart"

// Simulate time-of-day greeting (server component — uses static time at render)
function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return "Good morning"
  if (hour < 17) return "Good afternoon"
  return "Good evening"
}

export default function DashboardPage() {
  const greeting = getGreeting()

  return (
    <div className="flex flex-col gap-6">
      {/* Personalized welcome */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {greeting}, Quizzer.
          </h1>
          <p className="text-sm text-muted-foreground">
            Here&apos;s a snapshot of your training platform for today — Wednesday, July 2025.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button variant="outline" size="sm" asChild>
            <Link href="/dashboard/sessions">
              <MonitorPlayIcon />
              View Live Sessions
            </Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="/dashboard/assessments/new">
              <FilePlusIcon />
              New Assessment
            </Link>
          </Button>
        </div>
      </div>

      {/* KPI stat cards */}
      <StatCards />

      {/* Charts row */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ActivityChart />
        </div>
        <CompetencyChart />
      </div>

      {/* Activity + Quick Actions + Sessions */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentActivity />
        </div>
        <QuickActions />
      </div>

      <UpcomingSessions />
    </div>
  )
}
