"use client"

import { SelectField } from "@/components/snug/select-field"

export default function Example() {
  return (
    <SelectField
      className="w-full max-w-sm"
      label="What can they do?"
      defaultValue="editor"
      options={[
        {
          value: "look",
          label: "Viewer",
          description: "Can read, not change",
        },
        {
          value: "editor",
          label: "Editor",
          description: "Can change projects",
        },
        {
          value: "all",
          label: "Everything",
          description: "Only the owner",
          disabled: true,
        },
      ]}
    />
  )
}
