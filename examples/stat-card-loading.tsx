"use client"

import { StatCard } from "@/components/snug/stat-card"

export default function Example() {
  return (
    <StatCard
      className="w-full max-w-sm"
      loading
      label="Monthly revenue"
      value={0}
      previous={0}
      comparedTo="last month"
      trend={[1, 2]}
    />
  )
}
