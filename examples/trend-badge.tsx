import { TrendBadge, describeChange } from "@/components/snug/trend-badge"

export default function Example() {
  return (
    <div className="flex gap-3">
      <TrendBadge
        change={describeChange({
          value: 460,
          previous: 390,
          comparedTo: "last month",
        })}
      />
      <TrendBadge
        change={describeChange({
          value: 36,
          previous: 45,
          comparedTo: "last month",
        })}
      />
    </div>
  )
}
