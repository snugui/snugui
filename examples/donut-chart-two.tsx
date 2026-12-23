"use client"

import { DonutChart } from "@/components/snug/mini-charts"

export default function Example() {
  return (
    <DonutChart
      className="w-full max-w-sm"
      title="Would they recommend us?"
      data={[
        { name: "Yes", value: 186 },
        { name: "No", value: 24 },
      ]}
    />
  )
}
