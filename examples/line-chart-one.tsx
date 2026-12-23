"use client"

import { LineChart } from "@/components/snug/mini-charts"

export default function Example() {
  return (
    <LineChart
      className="w-full max-w-sm"
      title="Emails opened"
      labels={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]}
      series={[{ name: "Opened", values: [210, 260, 248, 310, 352, 401] }]}
    />
  )
}
