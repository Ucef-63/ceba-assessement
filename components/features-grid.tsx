import {
  BookOpenIcon,
  BrainCircuitIcon,
  ClipboardListIcon,
  LineChartIcon,
  MonitorIcon,
  ShieldCheckIcon,
} from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const features = [
  {
    icon: ClipboardListIcon,
    title: "Assessment Library",
    description:
      "Access a curated library of banking-grade assessments across regulatory compliance, risk management, and financial operations.",
  },
  {
    icon: MonitorIcon,
    title: "Live Proctoring",
    description:
      "Conduct high-stakes examinations with real-time proctoring, AI-assisted monitoring, and secure browser lockdown.",
  },
  {
    icon: LineChartIcon,
    title: "Advanced Analytics",
    description:
      "Gain actionable insights into workforce competency gaps with dashboards, trend analysis, and custom reporting.",
  },
  {
    icon: BrainCircuitIcon,
    title: "Adaptive Learning",
    description:
      "Assessments that adapt to each participant's proficiency level, ensuring accurate measurement and targeted development.",
  },
  {
    icon: BookOpenIcon,
    title: "Certification Pathways",
    description:
      "Define structured certification tracks aligned with your institution's competency frameworks and regulatory requirements.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Enterprise Security",
    description:
      "Role-based access control, audit trails, data encryption at rest and in transit — built for regulated environments.",
  },
]

export function FeaturesGrid() {
  return (
    <section
      id="features"
      className="py-20 sm:py-28 bg-background"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col items-center text-center gap-4 mb-14">
          <p className="text-xs font-semibold tracking-widest uppercase text-[oklch(0.76_0.14_79)]">
            Platform Capabilities
          </p>
          <h2
            id="features-heading"
            className="text-3xl font-bold tracking-tight text-balance sm:text-4xl text-foreground"
          >
            Everything your institution needs
          </h2>
          <p className="max-w-xl text-base text-muted-foreground leading-relaxed text-balance">
            A single integrated platform designed for the rigorous standards of
            central banking and financial regulation.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <Card
                key={feature.title}
                className="group border-border/60 bg-card hover:border-primary/30 hover:shadow-md transition-all duration-200"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-center size-10 rounded-lg bg-primary/8 mb-3 group-hover:bg-primary/12 transition-colors">
                    <Icon className="size-5 text-primary" />
                  </div>
                  <CardTitle className="text-base font-semibold text-foreground">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
