"use client"

import { SelectField } from "@/components/snug/select-field"

const places = [
  "Austria",
  "Belgium",
  "Canada",
  "Denmark",
  "Finland",
  "France",
  "Germany",
  "Ireland",
  "Italy",
  "Japan",
  "Netherlands",
  "Norway",
  "Portugal",
  "Spain",
  "Sweden",
  "United Kingdom",
  "United States",
]

export default function Example() {
  return (
    <SelectField
      className="w-full max-w-sm"
      search
      label="Country"
      options={places.map((name) => ({ value: name, label: name }))}
    />
  )
}
