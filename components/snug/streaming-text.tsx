"use client"

import * as React from "react"

import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type StreamingTextProps = Omit<React.ComponentProps<"p">, "children"> & {
  /** All of the text so far. Make it longer as more comes in. */
  text: string
  /** More is coming. */
  busy?: boolean
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
}

/** So many of the last words still fade in. The rest is one piece of text. */
const FRESH = 40

/** Text that is still being written. New words fade in, and nothing jumps. */
function StreamingText({
  text,
  busy = false,
  className,
  motion,
  ...props
}: StreamingTextProps) {
  const words = text.split(/(?<=\s)/)
  const settled = busy ? Math.max(0, words.length - FRESH) : words.length
  return (
    <p
      data-snug="streaming-text"
      aria-busy={busy}
      className={cn("leading-7 whitespace-pre-wrap", className)}
      data-motion={motion}
      {...props}
    >
      {words.slice(0, settled).join("")}
      {words.slice(settled).map((word, index) => (
        <span
          key={settled + index}
          className="animate-in duration-500 fade-in-0 motion-reduce:animate-none"
        >
          {word}
        </span>
      ))}
      {busy && (
        <span
          aria-hidden
          className="ms-1 inline-block size-2.5 animate-pulse rounded-full bg-foreground align-baseline motion-reduce:animate-none"
        />
      )}
    </p>
  )
}

export { StreamingText, type StreamingTextProps }
