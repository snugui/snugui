"use client"

import { AreaChart } from "@/components/snug/area-chart"

export default function Example() {
  return (
    <AreaChart
      className="w-full"
      title="Minutes to answer"
      summary="average"
      lowerIsBetter
      periods={[
        {
          label: "7 days",
          comparedTo: "the week before",
          points: [42, 38, 40, 31, 26, 24, 19].map((value, index) => ({
            label: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index]!,
            value,
            previous: value + 14,
          })),
        },
      ]}
    />
  )
}
