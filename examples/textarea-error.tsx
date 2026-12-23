"use client"

import { Textarea } from "@/components/snug/textarea"

export default function Example() {
  return (
    <Textarea
      className="w-full max-w-sm"
      aria-label="Your message"
      aria-invalid
      placeholder="Say what happened"
    />
  )
}
