"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BellIcon, ChevronRightIcon, HomeIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { ThemeToggle } from "@/components/theme-toggle"

// Breadcrumb label map
const routeLabels: Record<string, string> = {
  dashboard: "Dashboard",
  assessments: "Assessment Library",
  training: "Training Programs",
  sessions: "Live Sessions",
  reports: "Reports",
  analytics: "Analytics",
  settings: "Settings",
  new: "New Assessment",
  edit: "Edit",
}

function useBreadcrumbs() {
  const pathname = usePathname()
  const segments = pathname.split("/").filter(Boolean)

  return segments.map((segment, index) => {
    const href = "/" + segments.slice(0, index + 1).join("/")
    const label = routeLabels[segment] ?? segment.charAt(0).toUpperCase() + segment.slice(1)
    const isLast = index === segments.length - 1
    return { href, label, isLast }
  })
}

export function DashboardHeader() {
  const breadcrumbs = useBreadcrumbs()

  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border/60 bg-background px-4">
      {/* Sidebar trigger */}
      <SidebarTrigger className="-ml-1 text-muted-foreground hover:text-foreground" />
      <Separator orientation="vertical" className="h-4 mx-1" />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1 min-w-0">
        <Link
          href="/dashboard"
          className="flex items-center text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Dashboard home"
        >
          <HomeIcon className="size-3.5" />
        </Link>
        {breadcrumbs.slice(1).map((crumb) => (
          <span key={crumb.href} className="flex items-center gap-1 min-w-0">
            <ChevronRightIcon className="size-3 text-muted-foreground/50 shrink-0" />
            {crumb.isLast ? (
              <span
                className="text-sm font-medium text-foreground truncate"
                aria-current="page"
              >
                {crumb.label}
              </span>
            ) : (
              <Link
                href={crumb.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors truncate"
              >
                {crumb.label}
              </Link>
            )}
          </span>
        ))}
      </nav>

      {/* Right-side actions */}
      <div className="ml-auto flex items-center gap-1">
        <ThemeToggle className="text-muted-foreground hover:text-foreground" />
        <Button
          variant="ghost"
          size="icon-sm"
          className="relative text-muted-foreground hover:text-foreground"
          aria-label="Notifications"
        >
          <BellIcon />
          <Badge
            className="absolute -top-0.5 -right-0.5 size-4 min-w-4 justify-center p-0 text-[9px] leading-none"
            aria-label="3 unread notifications"
          >
            3
          </Badge>
        </Button>
      </div>
    </header>
  )
}
