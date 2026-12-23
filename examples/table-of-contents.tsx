"use client"

import { TableOfContents } from "@/components/snug/table-of-contents"

const parts = [
  {
    id: "key",
    title: "Get a key",
    text: "Open Settings, then API keys. A key is shown once, so copy it right away.",
  },
  {
    id: "safe",
    title: "Keep it safe",
    inside: true,
    text: "Keep it on your server. Anyone who has it can read your tickets.",
  },
  {
    id: "first",
    title: "First request",
    text: "Ask for your tickets with one call. You get the newest 50, in pages.",
  },
  {
    id: "fails",
    title: "When it fails",
    text: "A 429 means slow down. Wait for the time in the header, then try again.",
  },
]

export default function Example() {
  return (
    <div className="flex h-80 w-full max-w-xl gap-10 overflow-y-auto rounded-3xl bg-foreground/3 p-7">
      <div className="flex-1">
        {parts.map((part) => (
          <section key={part.id} className="pb-28">
            <h3
              id={part.id}
              className="scroll-mt-4 text-lg font-medium tracking-[-0.02em]"
            >
              {part.title}
            </h3>
            <p className="mt-1.5 leading-6 text-muted-foreground">
              {part.text}
            </p>
          </section>
        ))}
      </div>
      <TableOfContents
        parts={parts}
        className="sticky top-0 w-40 shrink-0 self-start"
      />
    </div>
  )
}
