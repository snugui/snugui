"use client"

import { TextField } from "@/components/snug/text-field"

export default function Example() {
  return (
    <TextField
      className="w-full max-w-sm"
      label="Workspace ID"
      defaultValue="ws_20418"
      disabled
    />
  )
}
