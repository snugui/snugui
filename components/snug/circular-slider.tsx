"use client"

import * as React from "react"

import { useAutoFocus, useBothRefs } from "@/components/snug/hooks/use-focus"
import { useValue } from "@/components/snug/hooks/use-value"
import type { Motion } from "@/components/snug/lib/motion"
import { cn } from "cn"

type CircularSliderProps = {
  /** What is set, e.g. "Living room". Screen readers say it. */
  label: string
  /** The value in words, e.g. "21.5°". */
  formatValue?: (value: number) => string
  /** What it leads to, under the value. */
  renderHint?: (value: number) => React.ReactNode
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  min?: number
  max?: number
  step?: number
  /** Half a circle, or nearly a whole one with a gap at the bottom. */
  shape?: "half" | "round"
  /** Two colors for the arc, from its start to its end. */
  colors?: [from: string, to: string]
  name?: string
  disabled?: boolean
  id?: string
  ref?: React.Ref<HTMLDivElement>
  /** Focuses it as soon as it shows up, also in a dialog. */
  autoFocus?: boolean
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
  className?: string
}

// Degrees, clockwise from three o'clock, and how tall the drawing gets.
const shapes = {
  half: { start: 180, sweep: 180, height: 124 },
  round: { start: 135, sweep: 270, height: 196 },
}
const WIDTH = 232
const MIDDLE = 116
const RADIUS = 100

const spot = (degrees: number) => {
  const angle = (degrees * Math.PI) / 180
  const x = MIDDLE + RADIUS * Math.cos(angle)
  const y = MIDDLE + RADIUS * Math.sin(angle)
  return `${x.toFixed(2)} ${y.toFixed(2)}`
}

/** Turn it like a knob. The number in the middle follows. */
function CircularSlider({
  label,
  formatValue = String,
  renderHint,
  min = 0,
  max = 100,
  step = 1,
  value: given,
  defaultValue = min,
  onValueChange,
  shape = "half",
  colors = ["var(--positive-soft)", "var(--positive-fill)"],
  name,
  disabled,
  id,
  ref,
  autoFocus,
  motion,
  className,
}: CircularSliderProps) {
  const paint = React.useId()
  const [value, setValue, root] = useValue(given, defaultValue, onValueChange)
  const [held, setHeld] = React.useState(false)
  const box = React.useRef<HTMLDivElement>(null)
  const handle = useBothRefs<HTMLDivElement>(box, useBothRefs(root, ref))
  useAutoFocus(box, autoFocus)

  // Chrome ignores touch-action on a drawn line, and React's own listeners
  // can't stop the page from scrolling, so this is added by hand.
  const ring = React.useRef<SVGPathElement>(null)
  React.useEffect(() => {
    const line = ring.current!
    const still = (event: TouchEvent) => {
      if (event.cancelable) event.preventDefault()
    }
    line.addEventListener("touchmove", still, { passive: false })
    return () => line.removeEventListener("touchmove", still)
  }, [])

  const { start, sweep, height } = shapes[shape]
  const range = max - min
  const share = Math.min(1, Math.max(0, (value - min) / (range || 1)))
  const turned = Number((start + sweep * share).toFixed(2))
  const arc = `M${spot(start)}A${RADIUS} ${RADIUS} 0 ${sweep > 180 ? 1 : 0} 1 ${spot(start + sweep)}`

  const set = (next: number) => {
    const even = min + Math.round((next - min) / step) * step
    // Without this, steps of 0.1 end up at 0.30000000000000004.
    const kept = Math.min(max, Math.max(min, Number(even.toFixed(6))))
    if (kept !== value) setValue(kept)
  }
  const turn = (event: React.PointerEvent, first = false) => {
    const { left, top, width } = box.current!.getBoundingClientRect()
    const middle = (MIDDLE / WIDTH) * width
    const angle =
      (Math.atan2(event.clientY - top - middle, event.clientX - left - middle) *
        180) /
      Math.PI
    const along = (angle - start + 720) % 360
    const next =
      along <= sweep
        ? along / sweep
        : // In the gap, it stays at the end that is closer.
          along - sweep < (360 - sweep) / 2
          ? 1
          : 0
    // Nobody wants to fall from the most to the least by a slip.
    if (!first && Math.abs(next - share) > 0.5) return
    set(min + next * range)
  }

  return (
    <div
      ref={handle}
      id={id}
      data-snug="circular-slider"
      data-motion={motion}
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={formatValue(value)}
      aria-disabled={disabled || undefined}
      dir="ltr"
      onKeyDown={(event) => {
        if (disabled) return
        const leap = Math.max(step, range / 10)
        const next = {
          ArrowLeft: value - step,
          ArrowDown: value - step,
          ArrowRight: value + step,
          ArrowUp: value + step,
          PageDown: value - leap,
          PageUp: value + leap,
          Home: min,
          End: max,
        }[event.key]
        if (next === undefined) return
        event.preventDefault()
        set(next)
      }}
      style={{ aspectRatio: `${WIDTH} / ${height}` }}
      className={cn(
        "relative w-full max-w-64 rounded-3xl outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-8 focus-visible:ring-offset-(--look-ground,var(--card))",
        disabled && "opacity-50",
        className
      )}
    >
      <svg
        aria-hidden
        viewBox={`0 0 ${WIDTH} ${height}`}
        fill="none"
        strokeWidth="16"
        strokeLinecap="round"
        className="block w-full overflow-visible"
      >
        <defs>
          <linearGradient
            id={paint}
            gradientUnits="userSpaceOnUse"
            x1="16"
            y1="0"
            x2="216"
            y2="0"
          >
            <stop stopColor={colors[0]} />
            <stop offset="1" stopColor={colors[1]} />
          </linearGradient>
        </defs>
        <path d={arc} stroke="var(--foreground)" strokeOpacity="0.07" />
        <path
          d={arc}
          pathLength="100"
          stroke={`url(#${paint})`}
          strokeDasharray={`${(share * 100).toFixed(2)} 200`}
          className={cn(
            "motion-reduce:transition-none",
            !held && "transition-[stroke-dasharray] duration-200 ease-out"
          )}
        />
        {/* Only the ring takes the finger, so a phone still scrolls past it. */}
        <path
          ref={ring}
          d={arc}
          stroke="transparent"
          strokeWidth="44"
          pointerEvents={disabled ? "none" : "stroke"}
          onPointerDown={(event) => {
            if (event.button) return
            event.currentTarget.setPointerCapture(event.pointerId)
            turn(event, true)
            setHeld(true)
          }}
          onPointerMove={(event) => held && turn(event)}
          onPointerUp={() => setHeld(false)}
          onPointerCancel={() => setHeld(false)}
          className="cursor-grab active:cursor-grabbing"
        />
      </svg>
      <span
        aria-hidden
        style={{
          top: `${((MIDDLE / height) * 100).toFixed(2)}%`,
          width: `${((RADIUS / WIDTH) * 100).toFixed(2)}%`,
          rotate: `${turned}deg`,
        }}
        className={cn(
          "pointer-events-none absolute left-1/2 h-0 origin-left motion-reduce:transition-none",
          !held && "transition-[rotate] duration-200 ease-out"
        )}
      >
        <span
          className={cn(
            "absolute top-0 left-full size-5 -translate-1/2 rounded-full bg-white shadow-[0_0_0_1px_rgb(0_0_0/0.08),0_0_8px_rgb(0_0_0/0.18)] transition-[scale] duration-150 motion-reduce:transition-none",
            held && "scale-110"
          )}
        />
      </span>
      <div
        className={cn(
          "pointer-events-none absolute inset-x-8 text-center",
          shape === "half" ? "bottom-0" : "top-[59%] -translate-y-1/2"
        )}
      >
        <div className="text-3xl leading-none font-medium tracking-[-0.03em] tabular-nums">
          {formatValue(value)}
        </div>
        {renderHint && (
          <div className="mt-2 text-sm text-muted-foreground">
            {renderHint(value)}
          </div>
        )}
      </div>
      {name && (
        <input type="hidden" name={name} value={value} disabled={disabled} />
      )}
    </div>
  )
}

export { CircularSlider, type CircularSliderProps }
