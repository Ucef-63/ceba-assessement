import { Skeleton } from "@/components/ui/skeleton"

export function LoginSkeleton() {
  return (
    <div className="w-full max-w-md">
      <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
        <div className="h-1 bg-primary" />
        <div className="px-8 py-8 flex flex-col gap-4">
          {/* Icon + headings */}
          <div className="flex flex-col items-center gap-2 mb-4">
            <Skeleton className="size-12 rounded-full" />
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-4 w-64" />
          </div>
          {/* Social buttons */}
          <Skeleton className="h-10 w-full rounded-md" />
          <Skeleton className="h-10 w-full rounded-md" />
          {/* Divider */}
          <Skeleton className="h-4 w-32 self-center" />
          {/* Form fields */}
          <div className="flex flex-col gap-3">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-10 w-full rounded-md" />
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-10 w-full rounded-md" />
          </div>
          {/* Remember me */}
          <div className="flex items-center gap-2">
            <Skeleton className="size-4 rounded" />
            <Skeleton className="h-4 w-44" />
          </div>
          {/* Button */}
          <Skeleton className="h-10 w-full rounded-md mt-1" />
          {/* Register link */}
          <Skeleton className="h-4 w-48 self-center" />
        </div>
      </div>
    </div>
  )
}
