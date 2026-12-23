"use client"

import * as React from "react"

import { ScrollToTop } from "@/components/snug/scroll-to-top"

export default function Example() {
  const box = React.useRef<HTMLDivElement>(null)
  return (
    <div className="relative w-full max-w-md">
      <div
        ref={box}
        tabIndex={0}
        className="h-80 overflow-y-auto rounded-3xl bg-foreground/3 p-7 leading-7 outline-none"
      >
        {[
          "We started with one slow page.",
          "It took four seconds to open.",
          "We measured first, and guessed later.",
          "Half of the wait was one request.",
          "Nobody knew why it was there.",
          "So we took it out, and nothing broke.",
          "Then we made the pictures smaller.",
          "And loaded the rest a bit later.",
          "Now the page opens in under a second.",
        ].map((text) => (
          <p key={text} className="mb-6 max-w-64">
            {text}
          </p>
        ))}
      </div>
      <ScrollToTop of={box} className="absolute end-5 bottom-5" />
    </div>
  )
}
