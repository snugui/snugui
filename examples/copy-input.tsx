"use client"

import { CopyInput } from "@/components/snug/copy-input"

export default function Example() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <CopyInput
        label="Your webhook"
        value="https://orbit.example/hooks/4f9a"
      />
      <CopyInput label="Secret key" value="sk_test_example_4f9a" secret />
    </div>
  )
}
