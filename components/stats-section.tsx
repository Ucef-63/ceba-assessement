const stats = [
  { value: "50+", label: "Institutions Served" },
  { value: "10K+", label: "Assessments Completed" },
  { value: "98%", label: "Pass-rate Accuracy" },
  { value: "24/7", label: "Platform Availability" },
]

export function StatsSection() {
  return (
    <section
      className="bg-primary py-16 sm:py-20"
      aria-label="Platform statistics"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center text-center gap-1"
            >
              <dt className="text-3xl font-bold text-[oklch(0.76_0.14_79)] sm:text-4xl">
                {stat.value}
              </dt>
              <dd className="text-sm font-medium text-primary-foreground/80">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
