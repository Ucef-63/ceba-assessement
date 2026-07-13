import Link from "next/link"
import {
  BookOpenIcon,
  FilePlusIcon,
  MonitorPlayIcon,
  UsersIcon,
} from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const actions = [
  {
    icon: FilePlusIcon,
    label: "New Assessment",
    description: "Create a new assessment from the library",
    href: "/dashboard/assessments",
    variant: "default" as const,
  },
  {
    icon: MonitorPlayIcon,
    label: "Start Live Session",
    description: "Launch a proctored examination",
    href: "/dashboard/sessions",
    variant: "outline" as const,
  },
  {
    icon: UsersIcon,
    label: "Manage Participants",
    description: "Add or update participant records",
    href: "/dashboard/settings",
    variant: "outline" as const,
  },
  {
    icon: BookOpenIcon,
    label: "Browse Library",
    description: "Explore available assessment catalog",
    href: "/dashboard/assessments",
    variant: "outline" as const,
  },
]

export function QuickActions() {
  return (
    <Card className="border-border/60">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold">Quick Actions</CardTitle>
        <CardDescription>Shortcuts to common tasks.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        {actions.map((action) => {
          const Icon = action.icon
          return (
            <Button
              key={action.label}
              variant={action.variant}
              className="justify-start h-auto py-3 px-3 text-left"
              asChild
            >
              <Link href={action.href} className="flex items-center gap-3">
                <div className="flex items-center justify-center size-8 rounded-md bg-primary/8 shrink-0">
                  <Icon className="size-4 text-primary" />
                </div>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="text-sm font-medium">{action.label}</span>
                  <span className="text-[11px] text-muted-foreground font-normal leading-snug">
                    {action.description}
                  </span>
                </div>
              </Link>
            </Button>
          )
        })}
      </CardContent>
    </Card>
  )
}
