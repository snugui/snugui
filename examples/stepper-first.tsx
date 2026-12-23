"use client"

import { Stepper } from "@/components/snug/stepper"

export default function Example() {
  return (
    <Stepper
      className="w-full max-w-lg"
      current="you"
      steps={[
        { value: "you", label: "You" },
        { value: "workspace", label: "Workspace" },
        { value: "bank", label: "Team" },
      ]}
    />
  )
}
