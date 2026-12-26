"use client"

import * as React from "react"

import { AnimatedNumber } from "@/components/snug/animated-number"
import { useLocale } from "@/components/snug/locale-provider"
import { cn } from "cn"
import type { Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"

type CountdownProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** When it ends. */
  to: Date
  /** Said once it is over. */
  over: React.ReactNode
  onDone?: () => void
  /**
   * "flap" shows the numbers on small boards that turn over, like the ones at
   * an old airport. They are as large as the text, so `text-8xl` makes them
   * larger.
   */
  variant?: "roll" | "flap"
  /** For the boards of "flap". */
  look?: Look
}

const everySecond = (tell: () => void) => {
  const timer = setInterval(tell, 1000)
  return () => clearInterval(timer)
}
const second = () => Math.floor(Date.now() / 1000)

const falls = "calc(560ms*var(--lively)) cubic-bezier(0.45, 0.05, 0.3, 1) both"

// Dark boards with light digits, like at the airport. The soft and the plain
// look have their own colors for them.
const board =
  "bg-(--look-board,var(--primary)) text-(--look-board-ink,var(--primary-foreground)) dark:bg-(--look-board,var(--raised)) dark:text-(--look-board-ink,var(--foreground))"

/** One half of a digit. Both halves together look like one. */
function Half({
  side,
  shade,
  className,
  children,
}: {
  side: "top" | "bottom"
  /** Light changes while it falls, and it takes light from what is behind it. */
  shade?: "falling" | "behind"
  className?: string
  children: string
}) {
  return (
    <span
      className={cn(
        "absolute inset-x-0 h-1/2 overflow-hidden",
        board,
        side === "top"
          ? "top-0 rounded-t-[0.12em]"
          : "bottom-0 rounded-b-[0.12em]",
        className
      )}
    >
      <span
        className={cn(
          "absolute inset-x-0 grid h-[200%] place-items-center leading-none",
          side === "top" ? "top-0" : "bottom-0"
        )}
      >
        {children}
      </span>
      {shade && (
        <span
          style={{ animation: `shade ${falls}` }}
          className={cn(
            "absolute inset-0 opacity-0",
            shade === "falling"
              ? "bg-[color-mix(in_oklab,var(--look-board-shade,#000)_35%,transparent)]"
              : "bg-(--look-board-shade,#000)"
          )}
        />
      )}
    </span>
  )
}

/** A digit on a board that is cut in half. The upper half falls down. */
function Flap({ digit }: { digit: string }) {
  const [{ now, before }, setTurn] = React.useState({
    now: digit,
    before: digit,
  })
  if (now !== digit) setTurn({ now: digit, before: now })
  const turns = now !== before
  return (
    <span className="relative inline-block h-[1.32em] w-[0.84em] rounded-[0.12em] shadow-(--look-board-shadow,0_0.02em_0.04em_rgb(0_0_0/0.12),0_0.16em_0.26em_-0.14em_rgb(0_0_0/0.4)) [perspective:4.5em] has-[[data-turns]]:z-10 supports-[height:round(1em,1px)]:h-[round(1.32em,2px)] supports-[height:round(1em,1px)]:w-[round(0.84em,1px)]">
      <Half side="top" shade={turns ? "behind" : undefined}>
        {now}
      </Half>
      <Half side="bottom" shade={turns ? "behind" : undefined}>
        {before}
      </Half>
      {turns && (
        <span
          key={before + now}
          data-turns
          style={{ animation: `flap ${falls}` }}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget)
              setTurn({ now, before: now })
          }}
          className="absolute inset-0 transform-3d"
        >
          <Half side="top" shade="falling" className="backface-hidden">
            {before}
          </Half>
          <Half
            side="bottom"
            shade="falling"
            className="origin-top rotate-x-180 backface-hidden"
          >
            {now}
          </Half>
        </span>
      )}
      <span className="absolute inset-x-0 top-1/2 h-[max(1px,round(0.016em,1px))] -translate-y-1/2 bg-(--look-board-cut,rgb(0_0_0/0.8))" />
    </span>
  )
}

/** Time left until something real. It shows only what still matters. */
function Countdown({
  to,
  over,
  onDone,
  variant = "roll",
  className,
  look,
  motion,
  ...props
}: CountdownProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const { locale } = useLocale()
  const end = Math.ceil(to.getTime() / 1000)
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
  const flap = variant === "flap"
  const write = new Intl.NumberFormat(locale, {
    minimumIntegerDigits: 2,
    useGrouping: false,
  })
  return (
    <div
      data-snug="countdown"
      data-look={look}
      data-motion={motion}
      role="timer"
      className={cn(
        "flex gap-6 transition-opacity duration-300",
        flap &&
          "flex-wrap gap-x-[0.32em] gap-y-4 text-[clamp(1.75rem,9vw,4.5rem)]",
        left === null && "opacity-0",
        className
      )}
      {...props}
    >
      {shown.map((part) => {
        const digits = [...write.format(part.value)]
        const name = part.value === 1 ? part.name : `${part.name}s`
        return flap ? (
          // Without the name in here, nothing turns when the page wakes up.
          <span key={`${part.name} ${left === null}`} className="grid">
            <span className="sr-only">{digits.join("")}</span>
            <span
              aria-hidden
              dir="ltr"
              className="mb-[max(0.5rem,0.15em)] flex gap-[0.05em] font-medium tracking-normal tabular-nums"
            >
              {digits.map((digit, index) => (
                // Counted from the right, so the ones stay the ones.
                <Flap key={digits.length - index} digit={digit} />
              ))}
            </span>
            {/* As wide as the boards, also when the word is longer. */}
            <span className="flex w-0 min-w-full justify-center text-sm whitespace-nowrap text-muted-foreground">
              {name}
            </span>
          </span>
        ) : (
          <span key={part.name} className="grid justify-items-start">
            <AnimatedNumber
              value={part.value}
              format={{ minimumIntegerDigits: 2 }}
              className="text-4xl leading-none font-medium tracking-[-0.04em]"
            />
            <span className="mt-1.5 text-sm text-muted-foreground">{name}</span>
          </span>
        )
      })}
    </div>
  )
}

export { Countdown, type CountdownProps }
