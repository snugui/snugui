"use client"

import { CopyInput } from "@/components/snug/copy-input"

export default function Example() {
  return (
    <CopyInput
      className="w-full max-w-sm"
      secret
      label="Your key"
      value="sk_example_9f2c71d04e"
    />
  )
}
