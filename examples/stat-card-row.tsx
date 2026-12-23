"use client"

import { StatCard } from "@/components/snug/stat-card"

export default function Example() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      <StatCard
        label="Revenue"
        value={10_800}
        previous={9_696}
        comparedTo="last month"
        format="currency"
        trend={[6120, 7692, 8760, 9696, 10_800]}
      />
      <StatCard
        label="Trials"
        value={342}
        previous={361}
        comparedTo="last month"
        trend={[410, 388, 392, 361, 342]}
      />
    </div>
  )
}
