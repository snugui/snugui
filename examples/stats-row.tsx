"use client"

import { StatsRow } from "@/components/snug/stats-row"

export default function Example() {
  return (
    <StatsRow
      className="w-full max-w-2xl"
      numbers={[
        { value: 4_120, text: "teams answer with Orbit" },
        { value: 4, text: "minutes to a first answer" },
        { value: 99, text: "percent uptime this year" },
      ]}
    />
  )
}
