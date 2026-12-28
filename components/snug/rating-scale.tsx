"use client"

import * as React from "react"

import {
  ChoiceGroup,
  hiddenInput,
  type ChoiceGroupProps,
} from "@/components/snug/choice-group"
import { useBothRefs } from "@/components/snug/hooks/use-focus"
import { useValue } from "@/components/snug/hooks/use-value"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type RatingScaleProps = Omit<ChoiceGroupProps, "answer"> & {
  /** Starts at 0 or 1, whichever suits the question. */
  from?: number
  to?: number
  value?: number | null
  defaultValue?: number | null
  onValueChange?: (value: number | null) => void
  /** From the lowest to the highest. They are shared out over the numbers. */
  labels: string[]
  name?: string
  required?: boolean
  disabled?: boolean
}

/** How much? Every number has a word, so people know what they are saying. */
function RatingScale({
  from = 0,
  to = 10,
  value: given,
  defaultValue = null,
  onValueChange,
  labels,
  name,
  required,
  disabled,
  motion,
  ref,
  ...props
}: RatingScaleProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const own = React.useId()
  const [value, setValue, root] = useValue<number | null>(
    given,
    defaultValue,
    onValueChange
  )
  const both = useBothRefs(root, ref)
  const [pointed, setPointed] = React.useState<number | null>(null)
  const count = to - from + 1
  const wordFor = (number: number) =>
    labels[
      Math.min(
        labels.length - 1,
        Math.floor(((number - from) / count) * labels.length)
      )
    ]
  const shown = pointed ?? value

  return (
    <ChoiceGroup
      ref={both}
      data-snug="rating-scale"
      role="radiogroup"
      required={required}
      answer={
        <span className={cn(shown !== null && "text-foreground")}>
          {shown === null ? "Pick a number" : wordFor(shown)}
        </span>
      }
      data-motion={motion}
      {...props}
    >
      <div
        className={cn(
          "relative flex rounded-[18px] well p-1.5",
          disabled && "opacity-50"
        )}
        onPointerLeave={() => setPointed(null)}
      >
        {value !== null && (
          <span
            aria-hidden
            className="absolute inset-y-1.5 start-1.5 rounded-xl bg-primary transition-transform duration-300 ease-snug motion-reduce:transition-none"
            style={{
              width: `calc((100% - 0.75rem) / ${count})`,
              transform: `translateX(calc(${(value - from) * 100}% * var(--dir, 1)))`,
            }}
          />
        )}
        {Array.from({ length: count }, (_, index) => {
          const number = from + index
          const picked = number === value
          return (
            <label
              key={number}
              onPointerEnter={(event) =>
                event.pointerType === "mouse" && !disabled && setPointed(number)
              }
              className={cn(
                "relative grid h-11 min-w-0 flex-1 place-items-center rounded-xl text-[15px] font-medium tabular-nums transition-colors duration-150 has-[>input:focus-visible]:outline-2 has-[>input:focus-visible]:outline-offset-1 has-[>input:focus-visible]:outline-ring motion-reduce:transition-none",
                picked
                  ? "text-primary-foreground"
                  : "text-foreground/65 hover:bg-foreground/6 hover:text-foreground"
              )}
            >
              <input
                type="radio"
                name={name ?? own}
                value={number}
                checked={picked}
                required={required}
                disabled={disabled}
                aria-label={`${number}, ${wordFor(number)}`}
                onChange={() => setValue(number)}
                className={hiddenInput}
              />
              <span aria-hidden>{number}</span>
            </label>
          )
        })}
      </div>
    </ChoiceGroup>
  )
}

export { RatingScale, type RatingScaleProps }
