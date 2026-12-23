"use client"

import { Tabs, TabsList, TabsTrigger } from "@/components/snug/tabs"

export default function Example() {
  return (
    <Tabs defaultValue="1" className="w-full max-w-sm">
      <TabsList>
        {[
          "Overview",
          "Usage",
          "Customers",
          "Projects",
          "Emails",
          "Team",
          "Billing",
        ].map((name, index) => (
          <TabsTrigger key={name} value={String(index + 1)}>
            {name}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  )
}
