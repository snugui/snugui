"use client"

import { StatCard } from "@/components/snug/stat-card"

export default function Example() {
  return (
    <StatCard
      className="w-full max-w-sm"
      lowerIsBetter
      label="Churn rate"
      value={2.1}
      previous={2.9}
      comparedTo="last month"
      format="percent"
      trend={[3.4, 3.2, 3.3, 3.0, 2.9, 2.6, 2.1]}
    />
  )
}
