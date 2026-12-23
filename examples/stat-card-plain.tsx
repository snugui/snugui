"use client"

import { StatCard } from "@/components/snug/stat-card"

export default function Example() {
  return (
    <StatCard
      className="w-full max-w-60"
      label="Open tickets"
      value={12}
      previous={12}
      comparedTo="yesterday"
    />
  )
}
