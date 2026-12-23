"use client"

import { Input } from "@/components/snug/input"

export default function Example() {
  return (
    <Input
      className="w-full max-w-xs"
      aria-label="Email"
      aria-invalid
      defaultValue="maya@studio"
    />
  )
}
