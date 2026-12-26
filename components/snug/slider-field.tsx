"use client"

import * as React from "react"

import { Slider } from "@/components/snug/slider"
import { useHandleRef } from "@/components/snug/hooks/use-focus"
import { useValue } from "@/components/snug/hooks/use-value"
import type { Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"
import { cn } from "cn"

type SliderFieldProps = {
  label: string
  /** The value in words, e.g. "25 people". */
  formatValue: (value: number) => string
  /** What it leads to, e.g. "$125 a month". */
  renderHint?: (value: number) => React.ReactNode
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  /**
   * How much is used already, for a limit people set. It lies in the bar, and
   * the handle shows where it stops. Say it in words with `renderHint`.
   */
  used?: number
  min?: number
  max?: number
  step?: number
  name?: string
  disabled?: boolean
  /** Goes on the handle, for a label of your own. */
  id?: string
  /** The handle. `ref.current.focus()` goes there. */
  ref?: React.Ref<HTMLInputElement>
  /** Focuses the handle as soon as it shows up, also in a dialog. */
  autoFocus?: boolean
  look?: Look
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
  className?: string
}

/** Roughly how much? The words change while you drag. */
function SliderField({
  label,
  formatValue,
  renderHint,
  used,
  min = 0,
  max = 100,
  step = 1,
  value: given,
  defaultValue = min,
  onValueChange,
  name,
  disabled,
  id,
  ref,
  autoFocus,
  look,
  motion,
  className,
}: SliderFieldProps) {
  const labelId = React.useId()
  const [value, setValue, root] = useValue(given, defaultValue, onValueChange)
  const slider = useHandleRef({ id, ref, autoFocus })
  return (
    <div
      ref={root}
      data-snug="slider-field"
      data-look={look}
      data-motion={motion}
      className={cn(
        "rounded-[18px] well px-5 pt-3 pb-5",
        disabled && "opacity-50",
        className
      )}
    >
      <div id={labelId} className="text-xs leading-4 text-muted-foreground">
        {label}
      </div>
      <div className="mt-0.5 mb-4 flex items-baseline justify-between gap-4 tabular-nums">
        <span className="text-xl font-medium tracking-[-0.02em]">
          {formatValue(value)}
        </span>
        {renderHint && (
          <span className="text-sm text-muted-foreground">
            {renderHint(value)}
          </span>
        )}
      </div>
      <Slider
        ref={slider}
        name={name}
        aria-labelledby={labelId}
        min={min}
        max={max}
        step={step}
        used={used}
        value={value}
        disabled={disabled}
        onValueChange={(next) =>
          setValue(typeof next === "number" ? next : next[0]!)
        }
      />
    </div>
  )
}

export { SliderField, type SliderFieldProps }
