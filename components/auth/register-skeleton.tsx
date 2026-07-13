import { Skeleton } from "@/components/ui/skeleton"

export function RegisterSkeleton() {
  return (
    <div className="w-full max-w-md">
      <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
        <div className="h-1 bg-primary" />
        <div className="px-8 py-8 flex flex-col gap-4">
          <div className="flex flex-col items-center gap-2 mb-3">
            <Skeleton className="size-12 rounded-full" />
            <Skeleton className="h-6 w-36" />
            <Skeleton className="h-4 w-60" />
          </div>
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex flex-col gap-1.5">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-10 w-full rounded-md" />
            </div>
          ))}
          <div className="flex items-center gap-2.5">
            <Skeleton className="size-4 rounded" />
            <Skeleton className="h-4 w-56" />
          </div>
          <Skeleton className="h-10 w-full rounded-md mt-1" />
          <Skeleton className="h-4 w-44 self-center" />
        </div>
      </div>
    </div>
  )
}
