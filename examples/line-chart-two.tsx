"use client"

import { LineChart } from "@/components/snug/mini-charts"

export default function Example() {
  return (
    <LineChart
      className="w-full max-w-sm"
      title="In and out"
      format="currency"
      labels={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]}
      series={[
        { name: "In", values: [4_300, 5_480, 6_120, 7_692, 9_696, 10_800] },
        { name: "Out", values: [3_900, 4_100, 4_800, 5_100, 5_900, 6_400] },
      ]}
    />
  )
}
