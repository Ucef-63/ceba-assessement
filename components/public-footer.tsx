import { CebaLogo } from "@/components/ceba-logo"

export function PublicFooter() {
  return (
    <footer className="border-t border-border bg-background" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <CebaLogo className="size-7" />
            <div className="flex flex-col leading-none">
              <span className="text-sm font-bold text-foreground">CEBA Training Center</span>
              <span className="text-[10px] text-muted-foreground tracking-wide">
                Central Bank Assessment Platform
              </span>
            </div>
          </div>

          <p className="text-xs text-muted-foreground text-center sm:text-right">
            &copy; {new Date().getFullYear()} CEBA Training Center. All rights reserved.
            <br className="sm:hidden" />
            <span className="hidden sm:inline"> · </span>
            Built for regulated financial environments.
          </p>
        </div>
      </div>
    </footer>
  )
}
