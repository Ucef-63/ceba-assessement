import {
  BookOpenCheckIcon,
  ClockIcon,
  TrendingUpIcon,
  UsersIcon,
} from "lucide-react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const stats = [
  {
    title: "Assessments Taken",
    value: "248",
    change: "+14%",
    changePositive: true,
    description: "vs. last month",
    icon: BookOpenCheckIcon,
    accent: "text-primary",
    bg: "bg-primary/8",
  },
  {
    title: "Active Participants",
    value: "1,042",
    change: "+8%",
    changePositive: true,
    description: "vs. last month",
    icon: UsersIcon,
    accent: "text-[oklch(0.76_0.14_79)]",
    bg: "bg-[oklch(0.76_0.14_79)]/10",
  },
  {
    title: "Avg. Completion Time",
    value: "34 min",
    change: "-3 min",
    changePositive: true,
    description: "vs. last month",
    icon: ClockIcon,
    accent: "text-primary",
    bg: "bg-primary/8",
  },
  {
    title: "Pass Rate",
    value: "87.4%",
    change: "+2.1%",
    changePositive: true,
    description: "vs. last month",
    icon: TrendingUpIcon,
    accent: "text-[oklch(0.76_0.14_79)]",
    bg: "bg-[oklch(0.76_0.14_79)]/10",
  },
]

export function StatCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.title} className="border-border/60">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`flex items-center justify-center size-8 rounded-md ${stat.bg}`}>
                <Icon className={`size-4 ${stat.accent}`} />
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-1">
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Badge
                  variant="secondary"
                  className={`px-1.5 py-0 text-[10px] font-semibold ${
                    stat.changePositive
                      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
                      : "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-400"
                  }`}
                >
                  {stat.change}
                </Badge>
                {stat.description}
              </p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
