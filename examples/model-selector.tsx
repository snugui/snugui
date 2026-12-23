"use client"

import { ModelSelector } from "@/components/snug/model-selector"

export default function Example() {
  return (
    <ModelSelector
      models={[
        { value: "quick", name: "Quick", description: "Short questions" },
        {
          value: "deep",
          name: "Thorough",
          description: "Takes longer, checks more",
        },
      ]}
    />
  )
}
