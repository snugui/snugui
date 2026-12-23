"use client"

import * as React from "react"

import { Stepper } from "@/components/snug/stepper"

export default function Example() {
  const [at, setAt] = React.useState("pay")
  return (
    <Stepper
      className="w-full max-w-lg"
      current={at}
      onSelect={setAt}
      steps={[
        { value: "cart", label: "Account" },
        { value: "address", label: "Plan" },
        { value: "pay", label: "Pay" },
        { value: "done", label: "Done" },
      ]}
    />
  )
}
