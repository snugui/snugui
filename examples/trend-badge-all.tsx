"use client"

import { TrendBadge, describeChange } from "@/components/snug/trend-badge"

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <TrendBadge
        change={describeChange({
          value: 120,
          previous: 100,
          comparedTo: "last week",
          format: "number",
          lowerIsBetter: false,
        })}
      />
      <TrendBadge
        change={describeChange({
          value: 84,
          previous: 100,
          comparedTo: "last week",
          format: "number",
          lowerIsBetter: false,
        })}
      />
      <TrendBadge
        change={describeChange({
          value: 84,
          previous: 100,
          comparedTo: "last week",
          format: "number",
          lowerIsBetter: true,
        })}
      />
    </div>
  )
}
