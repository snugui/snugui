"use client"

import * as React from "react"

import { Button } from "@/components/snug/button"
import { StreamingText } from "@/components/snug/streaming-text"

const whole =
  "Signups dropped by 12% in June. Most of it comes from the pricing page, where the button moved below the fold on phones. Putting it back on top would be the first thing to try."

export default function Example() {
  const [count, setCount] = React.useState(0)
  const words = whole.split(" ")
  const busy = count < words.length
  React.useEffect(() => {
    if (!busy) return
    const timer = setTimeout(() => setCount((now) => now + 1), 90)
    return () => clearTimeout(timer)
  }, [busy, count])
  return (
    <div className="grid min-h-48 w-full max-w-md content-start justify-items-start gap-4">
      <StreamingText text={words.slice(0, count).join(" ")} busy={busy} />
      {!busy && (
        <Button size="sm" variant="secondary" onClick={() => setCount(0)}>
          Again
        </Button>
      )}
    </div>
  )
}
