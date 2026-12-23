"use client"

import { StatCard } from "@/components/snug/stat-card"

export default function Example() {
  return (
    <StatCard
      className="w-full max-w-sm"
      variant="bars"
      label="Signups"
      value={1284}
      previous={1190}
      comparedTo="last month"
      trend={[32, 41, 38, 45, 52, 61, 40, 36, 44, 49, 47, 58, 66, 45]}
    />
  )
}
