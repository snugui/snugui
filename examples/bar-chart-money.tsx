"use client"

import { BarChart } from "@/components/snug/mini-charts"

export default function Example() {
  return (
    <BarChart
      className="w-full max-w-sm"
      title="Revenue by plan"
      format="currency"
      data={[
        { name: "Pro", value: 4_820 },
        { name: "Team", value: 3_160 },
        { name: "Starter", value: 1_440 },
        { name: "Add-ons", value: 935 },
      ]}
    />
  )
}
