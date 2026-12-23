"use client"

import { ModelSelector } from "@/components/snug/model-selector"

export default function Example() {
  return (
    <ModelSelector
      defaultValue="small"
      models={[
        {
          value: "small",
          name: "Small",
          description: "Fast, for short answers",
        },
        { value: "large", name: "Large", description: "Slower, thinks longer" },
        {
          value: "photo",
          name: "Photo",
          description: "Comes with the Team plan",
          disabled: true,
        },
      ]}
    />
  )
}
