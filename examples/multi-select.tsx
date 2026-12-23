"use client"

import { MultiSelect } from "@/components/snug/select-field"

const labels = [
  "Bug",
  "Billing",
  "Design",
  "Docs",
  "Feature",
  "Login",
  "Mobile",
  "Speed",
  "API",
  "Urgent",
]

export default function Example() {
  return (
    <MultiSelect
      className="w-full max-w-sm"
      label="Show tickets about"
      placeholder="Everything"
      options={labels.map((label) => ({ value: label, label }))}
      defaultValue={["Bug", "Login"]}
    />
  )
}
