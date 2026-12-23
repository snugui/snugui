"use client"

import { DonutChart } from "@/components/snug/mini-charts"

export default function Example() {
  return (
    <DonutChart
      className="w-full max-w-sm"
      title="Where the cloud bill goes"
      format="currency"
      data={[
        { name: "Compute", value: 3_400 },
        { name: "Database", value: 1_800 },
        { name: "Bandwidth", value: 960 },
        { name: "Storage", value: 340 },
      ]}
    />
  )
}
