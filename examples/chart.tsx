"use client"

import { Area, AreaChart, XAxis } from "recharts"

import { Card } from "@/components/snug/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/snug/chart"

const visits = [
  { month: "Jan", visits: 210 },
  { month: "Feb", visits: 260 },
  { month: "Mar", visits: 240 },
  { month: "Apr", visits: 330 },
  { month: "May", visits: 390 },
  { month: "Jun", visits: 460 },
]

export default function Example() {
  return (
    <Card className="h-72 w-full max-w-lg gap-0 p-5">
      <ChartContainer
        config={{ visits: { label: "Visits", color: "var(--chart-1)" } }}
        className="aspect-auto min-h-0 w-full flex-1"
      >
        <AreaChart data={visits} margin={{ left: 12, right: 12, top: 8 }}>
          <XAxis dataKey="month" tickLine={false} axisLine={false} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Area
            dataKey="visits"
            type="natural"
            stroke="var(--color-visits)"
            strokeWidth={2}
            fill="var(--color-visits)"
            fillOpacity={0.1}
          />
        </AreaChart>
      </ChartContainer>
    </Card>
  )
}
