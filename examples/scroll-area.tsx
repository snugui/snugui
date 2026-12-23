"use client"

import { ScrollArea } from "@/components/snug/scroll-area"

const things = [
  "Inbox",
  "Assistant",
  "Agents",
  "Reports",
  "Webhooks",
  "API keys",
  "Brass hook",
]

export default function Example() {
  return (
    <ScrollArea className="h-52 w-full max-w-xs rounded-2xl bg-foreground/4">
      <ul className="divide-y divide-foreground/7 px-5 py-2 text-sm">
        {things.map((thing) => (
          <li key={thing} className="py-3">
            {thing}
          </li>
        ))}
      </ul>
    </ScrollArea>
  )
}
