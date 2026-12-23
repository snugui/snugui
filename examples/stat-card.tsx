import { StatCard } from "@/components/snug/stat-card"

export default function Example() {
  return (
    <StatCard
      className="w-full max-w-sm"
      label="Monthly revenue"
      value={10_800}
      previous={9_696}
      comparedTo="last month"
      format="currency"
      trend={[4300, 4900, 5480, 6120, 7692, 8760, 9696, 10_800]}
    />
  )
}
