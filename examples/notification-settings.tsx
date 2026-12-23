"use client"

import * as React from "react"

import { NotificationSettings } from "@/components/snug/blocks/notification-settings"

export default function Example() {
  const [value, setValue] = React.useState<Record<string, string[]>>({
    deploys: ["email", "phone"],
    messages: ["phone"],
    tips: [],
    safety: ["email"],
  })
  return (
    <NotificationSettings
      value={value}
      onValueChange={setValue}
      options={[
        { id: "email", name: "Email" },
        { id: "phone", name: "Phone" },
      ]}
      topics={[
        { id: "deploys", name: "Failed deploys" },
        { id: "messages", name: "Messages", description: "From your team" },
        { id: "tips", name: "Product news", description: "Once a month" },
        {
          id: "safety",
          name: "Security",
          description: "Always on",
          fixed: true,
        },
      ]}
    />
  )
}
