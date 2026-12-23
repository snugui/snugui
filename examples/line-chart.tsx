import { LineChart } from "@/components/snug/mini-charts"

export default function Example() {
  return (
    <LineChart
      className="w-full max-w-sm"
      title="Revenue by plan"
      format="currency"
      labels={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]}
      series={[
        { name: "Team", values: [2900, 3200, 3600, 4100, 4500, 5040] },
        { name: "Business", values: [2800, 2950, 3250, 3600, 3950, 4320] },
        { name: "Starter", values: [1100, 1150, 1220, 1300, 1370, 1440] },
      ]}
    />
  )
}
