import { AreaChart } from "@/components/snug/area-chart"

const visitors = [410, 432, 398, 455, 480, 512, 470, 530, 566, 541, 598, 640]

export default function Example() {
  return (
    <AreaChart
      className="w-full"
      title="Visitors"
      periods={[
        {
          label: "12 weeks",
          comparedTo: "the 12 weeks before",
          points: visitors.map((value, index) => ({
            label: `Week ${index + 1}`,
            value,
            previous: Math.round(value * 0.82),
          })),
        },
        {
          label: "4 weeks",
          comparedTo: "the 4 weeks before",
          points: visitors.slice(-4).map((value, index) => ({
            label: `Week ${index + 9}`,
            value,
            previous: visitors[index + 4],
          })),
        },
      ]}
    />
  )
}
