"use client"

import { AreaChart } from "@/components/snug/area-chart"

export default function Example() {
  return (
    <AreaChart
      className="w-full"
      loading
      title="Visitors"
      periods={[{ label: "7 days", points: [] }]}
    />
  )
}
