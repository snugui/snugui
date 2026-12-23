"use client"

import * as React from "react"

import { AnimatedNumber } from "@/components/snug/animated-number"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type CountdownProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** When it ends. */
  to: Date
  /** Said once it is over. */
  over: React.ReactNode
  onDone?: () => void
}

const everySecond = (tell: () => void) => {
  const timer = setInterval(tell, 1000)
  return () => clearInterval(timer)
}
const second = () => Math.floor(Date.now() / 1000)

/** Time left until something real. It shows only what still matters. */
function Countdown({
  to,
  over,
  onDone,
  className,
  motion,
  ...props
}: CountdownProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const end = Math.floor(to.getTime() / 1000)
  // The server doesn't know what time it is for you, so it says nothing.
  const now = React.useSyncExternalStore(everySecond, second, () => null)
  const left = now === null ? null : Math.max(0, end - now)
  const done = left === 0
  const tell = React.useEffectEvent(() => onDone?.())
  React.useEffect(() => {
    if (done) tell()
  }, [done])

  if (done)
    return (
      <div
        data-snug="countdown"
        role="status"
        className={cn("font-medium", className)}
        data-motion={motion}
        {...props}
      >
        {over}
      </div>
    )
  const all = [
    { name: "day", value: Math.floor((left ?? 0) / 86400) },
    { name: "hour", value: Math.floor(((left ?? 0) % 86400) / 3600) },
    { name: "minute", value: Math.floor(((left ?? 0) % 3600) / 60) },
    { name: "second", value: (left ?? 0) % 60 },
  ]
  const first = all.findIndex((part) => part.value > 0)
  const shown = all.slice(Math.max(0, first))
  return (
    <div
      data-snug="countdown"
      role="timer"
      className={cn(
        "flex gap-6 transition-opacity duration-300",
        left === null && "opacity-0",
        className
      )}
      {...props}
    >
      {shown.map((part) => (
        <span key={part.name} className="grid justify-items-start">
          <AnimatedNumber
            value={part.value}
            format={{ minimumIntegerDigits: 2 }}
            className="text-4xl leading-none font-medium tracking-[-0.04em]"
          />
          <span className="mt-1.5 text-sm text-muted-foreground">
            {part.value === 1 ? part.name : `${part.name}s`}
          </span>
        </span>
      ))}
    </div>
  )
}

export { Countdown, type CountdownProps }
