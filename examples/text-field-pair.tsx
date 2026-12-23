"use client"

import { TextField } from "@/components/snug/text-field"

export default function Example() {
  return (
    <div className="grid w-full max-w-md gap-3 sm:grid-cols-2">
      <TextField label="First name" autoComplete="given-name" />
      <TextField label="Last name" autoComplete="family-name" />
    </div>
  )
}
