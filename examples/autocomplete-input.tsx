"use client"

import { AutocompleteInput } from "@/components/snug/autocomplete-input"

export default function Example() {
  return (
    <AutocompleteInput
      className="w-full max-w-sm"
      label="Company"
      placeholder="Try “Fern”"
      suggestions={["Fernway Studio", "Brightpath", "Tidewater"]}
    />
  )
}
