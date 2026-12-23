"use client"

import { ScrollArea, ScrollBar } from "@/components/snug/scroll-area"

export default function Example() {
  return (
    <ScrollArea className="w-full max-w-sm">
      <div className="flex w-max gap-3 pb-4">
        {["dashboard", "chat", "workflow", "analytics"].map((name) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={name}
            src={`/demo/${name}.svg`}
            alt={`The ${name}`}
            className="size-36 rounded-2xl object-cover"
          />
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}
