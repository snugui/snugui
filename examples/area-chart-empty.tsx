"use client"

import { AreaChart } from "@/components/snug/area-chart"

export default function Example() {
  return (
    <AreaChart
      className="w-full"
      title="Visitors"
      emptyTitle="No visitors yet"
      emptyText="Add the snippet to your site, and the first ones show up here."
      periods={[{ label: "7 days", points: [] }]}
    />
  )
}
