"use client"

import { AreaChart } from "@/components/snug/area-chart"

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
const sales = [4_300, 5_480, 6_120, 7_692, 9_696, 10_800]

export default function Example() {
  return (
    <AreaChart
      className="w-full"
      title="Revenue"
      format="currency"
      periods={[
        {
          label: "6 months",
          comparedTo: "the 6 months before",
          points: months.map((label, index) => ({
            label,
            value: sales[index]!,
            previous: Math.round(sales[index]! * 0.78),
          })),
        },
      ]}
    />
  )
}
