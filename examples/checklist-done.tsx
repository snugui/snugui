"use client"

import { Checklist } from "@/components/snug/checklist"

export default function Example() {
  return (
    <Checklist
      className="w-full max-w-sm"
      label="Before you launch"
      allDone="You can launch now"
      items={[
        { value: "photos", label: "Add your logo" },
        { value: "prices", label: "Connect your domain" },
        { value: "bank", label: "Invite your team" },
      ]}
      defaultValue={["photos", "prices", "bank"]}
    />
  )
}
