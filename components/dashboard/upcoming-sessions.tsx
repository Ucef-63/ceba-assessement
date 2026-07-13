import { CalendarIcon, ClockIcon, UsersIcon } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

const sessions = [
  {
    title: "AML Compliance — Cohort 12",
    date: "Today",
    time: "2:00 PM",
    participants: 34,
    status: "Live" as const,
  },
  {
    title: "Risk Management Level II",
    date: "Tomorrow",
    time: "10:00 AM",
    participants: 18,
    status: "Scheduled" as const,
  },
  {
    title: "Cybersecurity Essentials",
    date: "Jul 15",
    time: "9:00 AM",
    participants: 27,
    status: "Scheduled" as const,
  },
]

export function UpcomingSessions() {
  return (
    <Card className="border-border/60">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold">Upcoming Sessions</CardTitle>
        <CardDescription>Scheduled live examinations.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-0 p-0">
        {sessions.map((session, index) => (
          <div key={session.title}>
            {index > 0 && <Separator className="mx-6" />}
            <div className="flex items-start justify-between gap-3 px-6 py-3.5 hover:bg-muted/40 transition-colors">
              <div className="flex flex-col gap-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {session.title}
                </p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <CalendarIcon className="size-3" />
                    {session.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <ClockIcon className="size-3" />
                    {session.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <UsersIcon className="size-3" />
                    {session.participants}
                  </span>
                </div>
              </div>
              {session.status === "Live" ? (
                <Badge className="shrink-0 bg-[oklch(0.76_0.14_79)] text-[oklch(0.14_0.04_79)] text-[10px] px-1.5 py-0 flex items-center gap-1">
                  <span className="relative flex size-1.5">
                    <span className="animate-ping absolute inline-flex size-full rounded-full bg-current opacity-75" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-current" />
                  </span>
                  Live
                </Badge>
              ) : (
                <Badge variant="secondary" className="shrink-0 text-[10px] px-1.5 py-0">
                  Scheduled
                </Badge>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
