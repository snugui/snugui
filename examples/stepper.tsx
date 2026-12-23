"use client"

import * as React from "react"

import { Stepper } from "@/components/snug/stepper"

export default function Example() {
  const [step, setStep] = React.useState("domain")
  return (
    <Stepper
      className="mx-auto max-w-2xl"
      current={step}
      onSelect={setStep}
      steps={[
        { value: "cart", label: "Cart" },
        { value: "address", label: "Address" },
        { value: "domain", label: "Domain" },
        { value: "pay", label: "Payment" },
      ]}
    />
  )
}
