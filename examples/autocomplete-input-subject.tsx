"use client"

import { AutocompleteInput } from "@/components/snug/autocomplete-input"

export default function Example() {
  return (
    <AutocompleteInput
      className="w-full max-w-md"
      label="Subject"
      placeholder="Start with “Your”"
      suggestions={[
        "Your trial ends in 3 days",
        "Your invoice for June",
        "Your weekly report",
        "We miss you",
      ]}
    />
  )
}
