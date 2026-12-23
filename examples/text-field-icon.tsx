"use client"

import { GlobeIcon } from "lucide-react"

import { TextField } from "@/components/snug/text-field"

export default function Example() {
  return (
    <TextField
      className="w-full max-w-sm"
      label="Website"
      placeholder="example.com"
      trailing={<GlobeIcon className="size-4.5 text-muted-foreground" />}
    />
  )
}
