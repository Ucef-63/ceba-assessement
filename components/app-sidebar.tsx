"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BarChart3Icon,
  BookOpenIcon,
  LayoutDashboardIcon,
  MonitorPlayIcon,
  SettingsIcon,
  FileBarChartIcon,
  ChevronUpIcon,
  LogOutIcon,
  UserIcon,
  GraduationCapIcon,
} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { CebaLogoFull } from "@/components/ceba-logo"

const navItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboardIcon,
  },
  {
    label: "Assessment Library",
    href: "/dashboard/assessments",
    icon: BookOpenIcon,
    badge: "12",
  },
  {
    label: "Training Programs",
    href: "/dashboard/training",
    icon: GraduationCapIcon,
  },
  {
    label: "Live Sessions",
    href: "/dashboard/sessions",
    icon: MonitorPlayIcon,
    badgeLive: true,
  },
  {
    label: "Reports",
    href: "/dashboard/reports",
    icon: FileBarChartIcon,
  },
  {
    label: "Analytics",
    href: "/dashboard/analytics",
    icon: BarChart3Icon,
  },
]

const settingsItems = [
  {
    label: "Settings",
    href: "/dashboard/settings",
    icon: SettingsIcon,
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      {/* Header */}
      <SidebarHeader className="px-3 py-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              asChild
              className="hover:bg-sidebar-accent/50 data-active:bg-transparent"
              tooltip="CEBA Training Center"
            >
              <Link href="/dashboard">
                <CebaLogoFull />
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarSeparator />

      {/* Main navigation */}
      <SidebarContent className="px-2 py-2">
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/40 text-[10px] font-semibold tracking-widest uppercase px-2">
            Quizzer
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/dashboard" && pathname.startsWith(item.href))

                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      tooltip={item.label}
                      className="h-9"
                    >
                      <Link href={item.href} className="flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <Icon />
                          <span>{item.label}</span>
                        </span>
                        {item.badge && (
                          <Badge
                            variant="secondary"
                            className="ml-auto h-5 min-w-5 justify-center px-1.5 text-[10px] group-data-[collapsible=icon]:hidden"
                          >
                            {item.badge}
                          </Badge>
                        )}
                        {item.badgeLive && (
                          <span className="ml-auto flex items-center gap-1 group-data-[collapsible=icon]:hidden">
                            <span className="relative flex size-2">
                              <span className="animate-ping absolute inline-flex size-full rounded-full bg-[oklch(0.76_0.14_79)] opacity-75" />
                              <span className="relative inline-flex size-2 rounded-full bg-[oklch(0.76_0.14_79)]" />
                            </span>
                            <span className="text-[10px] font-medium text-[oklch(0.76_0.14_79)]">
                              Live
                            </span>
                          </span>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-auto">
          <SidebarGroupContent>
            <SidebarMenu>
              {settingsItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href

                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      tooltip={item.label}
                      className="h-9"
                    >
                      <Link href={item.href}>
                        <Icon />
                        <span>{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarSeparator />

      {/* User footer */}
      <SidebarFooter className="px-2 py-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  tooltip="Account options"
                  className="hover:bg-sidebar-accent/70"
                >
                  <Avatar className="size-7 rounded-md">
                    <AvatarFallback className="rounded-md bg-[oklch(0.76_0.14_79)] text-[oklch(0.14_0.04_79)] text-xs font-bold">
                      QU
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col gap-0 leading-none group-data-[collapsible=icon]:hidden">
                    <span className="text-sm font-semibold text-sidebar-foreground truncate">
                      Quizzer User
                    </span>
                    <span className="text-[11px] text-sidebar-foreground/60 truncate">
                      quizzer@ceba.gov
                    </span>
                  </div>
                  <ChevronUpIcon className="ml-auto size-4 text-sidebar-foreground/50 group-data-[collapsible=icon]:hidden" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                side="top"
                align="start"
                className="w-56"
              >
                <DropdownMenuItem>
                  <UserIcon />
                  <span>My Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <SettingsIcon />
                  <span>Account Settings</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive focus:text-destructive">
                  <LogOutIcon />
                  <span>Sign Out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}
