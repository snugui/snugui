"use client"

import * as React from "react"

import { AnimatedNumber } from "@/components/snug/animated-number"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type StatsRowProps = Omit<React.ComponentProps<"dl">, "children"> & {
  numbers: {
    value: number
    /** What it is, in a few words. */
    text: string
    format?: Intl.NumberFormatOptions
  }[]
}

/** A few big numbers. They count up once, when you get to them. */
function StatsRow({
  numbers,
  className,
  motion,
  ...props
}: StatsRowProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const [seen, setSeen] = React.useState(false)
  const box = React.useRef<HTMLDListElement>(null)
  React.useEffect(() => {
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry!.isIntersecting) return
        setSeen(true)
        watch.disconnect()
      },
      { threshold: 0.4 }
    )
    if (box.current) watch.observe(box.current)
    return () => watch.disconnect()
  }, [])
  return (
    <dl
      ref={box}
      data-snug="stats-row"
      className={cn(
        "grid grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] gap-x-10 gap-y-9",
        className
      )}
      data-motion={motion}
      {...props}
    >
      {numbers.map((one) => {
        // Zeros in the same shape, so the row never changes its size.
        const digits = Math.max(
          1,
          String(Math.floor(Math.abs(one.value))).length
        )
        return (
          <div key={one.text} className="flex flex-col-reverse justify-end">
            <dt className="mt-2.5 text-pretty text-muted-foreground">
              {one.text}
            </dt>
            <dd className="text-5xl leading-none font-medium tracking-[-0.055em]">
              <AnimatedNumber
                value={seen ? one.value : 0}
                format={{
                  ...one.format,
                  ...(one.format?.notation !== "compact" && {
                    minimumIntegerDigits: digits,
                  }),
                }}
              />
            </dd>
          </div>
        )
      })}
    </dl>
  )
}

export { StatsRow, type StatsRowProps }
