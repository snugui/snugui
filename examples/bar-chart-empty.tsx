"use client"

import { BarChart } from "@/components/snug/mini-charts"

export default function Example() {
  return (
    <BarChart
      className="w-full max-w-sm"
      title="Requests by day"
      data={[]}
      emptyText="Requests show up here once you send some"
    />
  )
}
