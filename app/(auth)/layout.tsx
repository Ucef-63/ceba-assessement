import { ThemeToggle } from "@/components/theme-toggle"
import { CebaLogo } from "@/components/ceba-logo"
import Link from "next/link"

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Minimal auth header */}
      <header className="flex h-14 items-center justify-between px-6 border-b border-border/50">
        <Link
          href="/"
          className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
          aria-label="CEBA Training Center home"
        >
          <CebaLogo className="size-7 text-primary" />
          <div className="flex flex-col leading-none">
            <span className="text-sm font-bold tracking-wide text-foreground">CEBA</span>
            <span className="text-[9px] font-medium text-muted-foreground tracking-widest uppercase">
              Training Center
            </span>
          </div>
        </Link>
        <ThemeToggle />
      </header>

      {/* Page content */}
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        {children}
      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-xs text-muted-foreground border-t border-border/40">
        &copy; {new Date().getFullYear()} CEBA Training Center. All rights reserved.
      </footer>
    </div>
  )
}
