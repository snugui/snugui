"use client"

import * as React from "react"

import { ModelSelector } from "@/components/snug/model-selector"
import { PromptInput } from "@/components/snug/prompt-input"

export default function Example() {
  const [busy, setBusy] = React.useState(false)
  return (
    <PromptInput
      className="w-full max-w-lg"
      busy={busy}
      onStop={() => setBusy(false)}
      onSend={() => {
        setBusy(true)
        setTimeout(() => setBusy(false), 2500)
      }}
      tools={
        <ModelSelector
          models={[
            { value: "quick", name: "Quick", description: "Short questions" },
            { value: "deep", name: "Thorough", description: "Checks more" },
          ]}
        />
      }
      ideas={["Who might leave next month?", "Write to Nina about her card"]}
    />
  )
}
