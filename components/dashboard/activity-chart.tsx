"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useState } from "react"

const weeklyData = [
  { period: "Mon", passed: 18, failed: 4, inProgress: 7 },
  { period: "Tue", passed: 24, failed: 6, inProgress: 9 },
  { period: "Wed", passed: 31, failed: 3, inProgress: 12 },
  { period: "Thu", passed: 22, failed: 8, inProgress: 6 },
  { period: "Fri", passed: 38, failed: 5, inProgress: 14 },
  { period: "Sat", passed: 11, failed: 2, inProgress: 3 },
  { period: "Sun", passed: 8, failed: 1, inProgress: 2 },
]

const monthlyData = [
  { period: "Jan", passed: 142, failed: 28, inProgress: 34 },
  { period: "Feb", passed: 118, failed: 22, inProgress: 27 },
  { period: "Mar", passed: 165, failed: 31, inProgress: 41 },
  { period: "Apr", passed: 189, failed: 19, inProgress: 38 },
  { period: "May", passed: 201, failed: 25, inProgress: 44 },
  { period: "Jun", passed: 178, failed: 33, inProgress: 29 },
  { period: "Jul", passed: 214, failed: 21, inProgress: 52 },
]

const CustomTooltip = ({ active, payload, label }: {
  active?: boolean
  payload?: Array<{ name: string; value: number; color: string }>
  label?: string
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-border/60 bg-background px-3 py-2 shadow-md text-xs">
        <p className="font-semibold text-foreground mb-1.5">{label}</p>
        {payload.map((entry) => (
          <div key={entry.name} className="flex items-center gap-2">
            <span
              className="inline-block size-2 rounded-sm"
              style={{ background: entry.color }}
            />
            <span className="text-muted-foreground capitalize">{entry.name}:</span>
            <span className="font-medium text-foreground">{entry.value}</span>
          </div>
        ))}
      </div>
    )
  }
  return null
}

export function ActivityChart() {
  const [view, setView] = useState<"weekly" | "monthly">("weekly")
  const data = view === "weekly" ? weeklyData : monthlyData

  return (
    <Card className="border-border/60">
      <CardHeader className="flex flex-row items-start justify-between pb-4">
        <div className="flex flex-col gap-1">
          <CardTitle className="text-base font-semibold">Assessment Activity</CardTitle>
          <CardDescription>Passed, failed, and in-progress submissions over time.</CardDescription>
        </div>
        <Tabs value={view} onValueChange={(v) => setView(v as "weekly" | "monthly")}>
          <TabsList className="h-8">
            <TabsTrigger value="weekly" className="text-xs px-3">Weekly</TabsTrigger>
            <TabsTrigger value="monthly" className="text-xs px-3">Monthly</TabsTrigger>
          </TabsList>
        </Tabs>
      </CardHeader>
      <CardContent className="pb-4">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data} barSize={view === "weekly" ? 22 : 16} barGap={3}>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="oklch(0.75 0 0 / 0.15)"
            />
            <XAxis
              dataKey="period"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "oklch(0.55 0 0)" }}
              dy={6}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "oklch(0.55 0 0)" }}
              dx={-4}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "oklch(0.75 0 0 / 0.06)" }} />
            <Legend
              wrapperStyle={{ fontSize: 11, paddingTop: 12 }}
              iconType="square"
              iconSize={8}
            />
            <Bar dataKey="passed" name="Passed" fill="oklch(0.59 0.18 250)" radius={[3, 3, 0, 0]} />
            <Bar dataKey="failed" name="Failed" fill="oklch(0.62 0.22 25)" radius={[3, 3, 0, 0]} />
            <Bar dataKey="inProgress" name="In Progress" fill="oklch(0.76 0.14 79)" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
