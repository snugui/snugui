"use client"

import { Checklist } from "@/components/snug/checklist"

export default function Example() {
  return (
    <Checklist
      className="w-full max-w-sm"
      label="Get started"
      defaultValue={["name", "inbox"]}
      items={[
        { value: "name", label: "Name your workspace" },
        { value: "inbox", label: "Connect your inbox" },
        {
          value: "bank",
          label: "Connect your bank",
          description: "So you can be paid. Takes about 3 minutes.",
        },
        { value: "open", label: "Go live" },
      ]}
    />
  )
}
