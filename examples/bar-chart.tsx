import { BarChart } from "@/components/snug/mini-charts"

export default function Example() {
  return (
    <BarChart
      className="w-full max-w-sm"
      title="Active users by day"
      data={[
        { name: "Monday", value: 184 },
        { name: "Tuesday", value: 212 },
        { name: "Wednesday", value: 246 },
        { name: "Thursday", value: 228 },
        { name: "Friday", value: 268 },
        { name: "Saturday", value: 312 },
        { name: "Sunday", value: 196 },
      ]}
    />
  )
}
