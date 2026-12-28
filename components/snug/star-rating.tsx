"use client"

import * as React from "react"
import { StarIcon } from "lucide-react"

import {
  ChoiceGroup,
  hiddenInput,
  inputFocus,
  type ChoiceGroupProps,
} from "@/components/snug/choice-group"
import { useBothRefs } from "@/components/snug/hooks/use-focus"
import { useValue } from "@/components/snug/hooks/use-value"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type StarRatingProps = Omit<ChoiceGroupProps, "answer"> & {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  /** One for each star, from bad to good. */
  labels?: [string, string, string, string, string]
  name?: string
  required?: boolean
  disabled?: boolean
}

/** How was it? The stars fill as you point, and say what they mean. */
function StarRating({
  value: given,
  defaultValue = 0,
  onValueChange,
  labels = ["Bad", "Not great", "Fine", "Good", "Loved it"],
  name,
  required,
  disabled,
  motion,
  ref,
  ...props
}: StarRatingProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const own = React.useId()
  const [value, setValue, root] = useValue(given, defaultValue, onValueChange)
  const both = useBothRefs(root, ref)
  const [pointed, setPointed] = React.useState(0)
  const shown = pointed || value
  return (
    <ChoiceGroup
      ref={both}
      data-snug="star-rating"
      role="radiogroup"
      required={required}
      answer={
        <span className={cn(shown > 0 && "text-foreground")}>
          {shown ? labels[shown - 1] : "Not yet"}
        </span>
      }
      data-motion={motion}
      {...props}
    >
      <div
        className={cn("-mx-1.5 flex w-fit", disabled && "opacity-50")}
        onPointerLeave={() => setPointed(0)}
      >
        {labels.map((word, index) => {
          const star = index + 1
          return (
            <label
              key={star}
              onPointerEnter={(event) =>
                event.pointerType === "mouse" && !disabled && setPointed(star)
              }
              className={cn("relative rounded-lg p-1.5", inputFocus)}
            >
              <input
                type="radio"
                name={name ?? own}
                value={star}
                checked={value === star}
                required={required}
                disabled={disabled}
                aria-label={`${star} of 5, ${word}`}
                onChange={() => setValue(star)}
                className={hiddenInput}
              />
              <StarIcon
                aria-hidden
                strokeWidth={0}
                style={{
                  // They fill one after the other, up to the one you picked.
                  transitionDelay: `calc(${index * 28}ms * var(--lively, 0))`,
                }}
                className={cn(
                  "size-8 fill-foreground/10 transition-[fill,scale] duration-150 motion-reduce:transition-none",
                  star <= shown && "fill-[oklch(0.8_0.15_78)]",
                  star === pointed && "scale-110"
                )}
              />
            </label>
          )
        })}
      </div>
    </ChoiceGroup>
  )
}

/** A rating to read. Also shows parts of a star, like 4.6. */
function Stars({ value, className }: { value: number; className?: string }) {
  const row = (color: string) =>
    Array.from({ length: 5 }, (_, index) => (
      <StarIcon
        key={index}
        strokeWidth={0}
        className={cn("size-[1em] shrink-0", color)}
      />
    ))
  return (
    <span
      data-snug="stars"
      role="img"
      aria-label={`${value} out of 5 stars`}
      className={cn("relative inline-flex text-base", className)}
    >
      {row("fill-foreground/12")}
      <span
        style={{ width: `${(value / 5) * 100}%` }}
        className="absolute inset-y-0 start-0 flex overflow-hidden"
      >
        {row("fill-[oklch(0.8_0.15_78)]")}
      </span>
    </span>
  )
}

export { StarRating, Stars, type StarRatingProps }
