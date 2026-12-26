"use client"

import { Slider as SliderPrimitive } from "@base-ui/react/slider"
import { cn } from "cn"
import { useResetKey } from "@/components/snug/hooks/use-value"
import type { Motion } from "@/components/snug/lib/motion"

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  motion,
  used,
  ref,
  "aria-label": label,
  ...props
}: SliderPrimitive.Root.Props & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
  /** How much of it is used already. The handle is then the limit. */
  used?: number
}) {
  // One handle for each value. A plain number needs only one.
  const values = value ?? defaultValue ?? min
  const handles = Array.isArray(values) ? values.length : 1

  const [round, root] = useResetKey(ref)
  return (
    <SliderPrimitive.Root
      key={round}
      ref={root}
      className={cn("data-horizontal:w-full data-vertical:h-full", className)}
      data-snug="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
      data-motion={motion}
      {...props}
    >
      <SliderPrimitive.Control className="relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-vertical:h-full data-vertical:min-h-40 data-vertical:w-auto data-vertical:flex-col">
        <SliderPrimitive.Track
          data-snug="slider-track"
          className="relative grow overflow-hidden rounded-full bg-foreground/9 select-none data-horizontal:h-1.5 data-horizontal:w-full data-vertical:h-full data-vertical:w-1.5"
        >
          <SliderPrimitive.Indicator
            data-snug="slider-range"
            className={cn(
              "select-none data-horizontal:h-full data-vertical:w-full",
              used === undefined ? "bg-primary" : "bg-foreground/22"
            )}
          />
          {used !== undefined && (
            <span
              data-snug="slider-used"
              style={{
                inlineSize: `${Math.min(100, Math.max(0, ((used - min) / (max - min || 1)) * 100))}%`,
              }}
              className="absolute inset-y-0 start-0 rounded-full bg-primary transition-[inline-size] duration-300 ease-out motion-reduce:transition-none"
            />
          )}
        </SliderPrimitive.Track>
        {Array.from({ length: handles }, (_, index) => (
          <SliderPrimitive.Thumb
            data-snug="slider-thumb"
            key={index}
            // A screen reader stops at the handle, so the name belongs there.
            aria-label={
              label && handles > 1
                ? `${label}, ${index === 0 ? "from" : "to"}`
                : label
            }
            className="relative block size-5 shrink-0 rounded-full bg-white shadow-[0_0_0_1px_rgb(0_0_0/0.08),0_1px_2px_rgb(0_0_0/0.14),0_4px_10px_-2px_rgb(0_0_0/0.22)] transition-[box-shadow,scale] duration-150 outline-none select-none after:absolute after:-inset-3 hover:scale-105 active:scale-110 disabled:pointer-events-none has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background motion-reduce:transition-none"
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export { Slider }
