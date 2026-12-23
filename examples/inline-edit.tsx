"use client"

import { InlineEdit } from "@/components/snug/inline-edit"

export default function Example() {
  return (
    <InlineEdit
      label="workspace name"
      defaultValue="Orbit"
      className="text-3xl font-medium tracking-[-0.04em]"
      onSave={(name) => (name ? undefined : "It needs a name")}
    />
  )
}
