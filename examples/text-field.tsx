"use client"

import { TextField } from "@/components/snug/text-field"

export default function Example() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <TextField label="Name" placeholder="First and last" />
      <TextField
        label="Email"
        defaultValue="maya@studio"
        error="Write a full email, like you@home.com"
      />
    </div>
  )
}
