import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

type ActivityStatus = "Passed" | "Failed" | "In Progress" | "Pending"

const activities = [
  {
    participant: "Amara Diallo",
    initials: "AD",
    assessment: "AML Compliance Fundamentals",
    score: "92%",
    status: "Passed" as ActivityStatus,
    time: "2 min ago",
  },
  {
    participant: "Kwame Asante",
    initials: "KA",
    assessment: "Risk Management Level II",
    score: "—",
    status: "In Progress" as ActivityStatus,
    time: "12 min ago",
  },
  {
    participant: "Fatima Nkosi",
    initials: "FN",
    assessment: "Financial Regulation Overview",
    score: "67%",
    status: "Failed" as ActivityStatus,
    time: "1 hr ago",
  },
  {
    participant: "Segun Adeyemi",
    initials: "SA",
    assessment: "Cybersecurity Essentials",
    score: "88%",
    status: "Passed" as ActivityStatus,
    time: "3 hr ago",
  },
  {
    participant: "Priya Mensah",
    initials: "PM",
    assessment: "Basel III Capital Requirements",
    score: "—",
    status: "Pending" as ActivityStatus,
    time: "5 hr ago",
  },
]

const statusConfig: Record<ActivityStatus, { variant: "secondary" | "destructive" | "outline"; label: string; className: string }> = {
  Passed: {
    variant: "secondary",
    label: "Passed",
    className: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400",
  },
  Failed: {
    variant: "destructive",
    label: "Failed",
    className: "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-400",
  },
  "In Progress": {
    variant: "secondary",
    label: "In Progress",
    className: "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400",
  },
  Pending: {
    variant: "outline",
    label: "Pending",
    className: "",
  },
}

export function RecentActivity() {
  return (
    <Card className="border-border/60 flex-1">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold">Recent Activity</CardTitle>
        <CardDescription>Latest assessment submissions across all participants.</CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-border/60">
          {activities.map((item) => {
            const cfg = statusConfig[item.status]
            return (
              <div
                key={item.participant + item.time}
                className="flex items-center gap-3 px-6 py-3.5 hover:bg-muted/40 transition-colors"
              >
                <Avatar className="size-8 shrink-0">
                  <AvatarFallback className="text-[11px] font-bold bg-primary/10 text-primary">
                    {item.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-foreground truncate">
                    {item.participant}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {item.assessment}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <Badge
                    variant={cfg.variant}
                    className={`text-[10px] px-1.5 py-0 ${cfg.className}`}
                  >
                    {cfg.label}
                  </Badge>
                  <span className="text-[11px] text-muted-foreground">
                    {item.score !== "—" ? item.score : ""}{" "}
                    <span className="opacity-70">{item.time}</span>
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
