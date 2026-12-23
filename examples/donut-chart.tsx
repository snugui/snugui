import { DonutChart } from "@/components/snug/mini-charts"

export default function Example() {
  return (
    <DonutChart
      className="w-full max-w-sm"
      title="Where visitors come from"
      data={[
        { name: "Search", value: 28_860 },
        { name: "Social", value: 16_034 },
        { name: "Direct", value: 12_185 },
        { name: "Email", value: 7_056 },
      ]}
    />
  )
}
