"use client"

import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const radarData = [
  { subject: "AML", score: 82 },
  { subject: "Risk Mgmt", score: 74 },
  { subject: "Compliance", score: 91 },
  { subject: "Cybersec", score: 67 },
  { subject: "Basel III", score: 78 },
  { subject: "FinReg", score: 85 },
]

const competencies = [
  { label: "AML Compliance", score: 82, color: "bg-primary" },
  { label: "Risk Management", score: 74, color: "bg-[oklch(0.62_0.22_25)]" },
  { label: "Regulatory Compliance", score: 91, color: "bg-emerald-500" },
  { label: "Cybersecurity", score: 67, color: "bg-[oklch(0.76_0.14_79)]" },
  { label: "Basel III", score: 78, color: "bg-primary" },
]

export function CompetencyChart() {
  return (
    <Card className="border-border/60">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold">Competency Distribution</CardTitle>
        <CardDescription>Average scores by competency category this quarter.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <ResponsiveContainer width="100%" height={180}>
          <RadarChart data={radarData} margin={{ top: 8, right: 16, bottom: 8, left: 16 }}>
            <PolarGrid stroke="oklch(0.75 0 0 / 0.2)" />
            <PolarAngleAxis
              dataKey="subject"
              tick={{ fontSize: 10, fill: "oklch(0.55 0 0)" }}
            />
            <Tooltip
              contentStyle={{
                background: "oklch(0.98 0 0)",
                border: "1px solid oklch(0.88 0 0)",
                borderRadius: 6,
                fontSize: 11,
              }}
              formatter={(val: number) => [`${val}%`, "Avg. Score"]}
            />
            <Radar
              dataKey="score"
              stroke="oklch(0.59 0.18 250)"
              fill="oklch(0.59 0.18 250)"
              fillOpacity={0.18}
              strokeWidth={2}
            />
          </RadarChart>
        </ResponsiveContainer>

        {/* Progress breakdown */}
        <div className="flex flex-col gap-3">
          {competencies.map((c) => (
            <div key={c.label} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{c.label}</span>
                <span className="text-xs font-semibold text-foreground">{c.score}%</span>
              </div>
              <Progress
                value={c.score}
                className="h-1.5"
              />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
