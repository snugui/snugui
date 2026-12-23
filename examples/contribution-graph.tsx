import { ContributionGraph } from "@/components/snug/contribution-graph"

// One number for each day. Yours come from your own data.
const commits = Array.from({ length: 365 }, (_, day) => {
  const wobble = Math.abs(Math.sin(day * 12.9898) * 43758.5453) % 1
  const busy = 3 + 3 * Math.exp(-(((day - 165) / 24) ** 2))
  return (day + 2) % 7 === 0 ? 0 : Math.round(busy * wobble)
})

export default function Example() {
  return (
    <ContributionGraph
      className="w-full"
      title="Commits this year"
      start="2025-07-01"
      days={commits}
      unit={["commit", "commits"]}
    />
  )
}
