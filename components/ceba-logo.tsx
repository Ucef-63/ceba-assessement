import { cn } from "@/lib/utils"

export function CebaLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      {/* Shield background */}
      <path
        d="M20 2L4 9v10c0 9.4 6.8 18.2 16 20 9.2-1.8 16-10.6 16-20V9L20 2z"
        fill="currentColor"
        className="text-primary"
      />
      {/* Gold accent bar */}
      <path
        d="M20 2L4 9v2l16-7 16 7V9L20 2z"
        fill="currentColor"
        className="text-[oklch(0.76_0.14_79)]"
      />
      {/* White "C" lettermark */}
      <text
        x="20"
        y="26"
        textAnchor="middle"
        fontSize="16"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
        fill="white"
        letterSpacing="-0.5"
      >
        C
      </text>
    </svg>
  )
}

export function CebaLogoFull({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <CebaLogo className="size-9" />
      <div className="flex flex-col leading-none">
        <span className="text-base font-bold tracking-wide text-sidebar-foreground">CEBA</span>
        <span className="text-[10px] font-medium text-sidebar-foreground/60 tracking-widest uppercase">
          Training Center
        </span>
      </div>
    </div>
  )
}
