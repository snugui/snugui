"use client"

import * as React from "react"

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

type RadioCard = {
  value: string
  label: string
  description?: string
  /** On the right, e.g. a price. */
  trailing?: React.ReactNode
  /** Opens only while this one is picked. */
  details?: React.ReactNode
  disabled?: boolean
}

type RadioCardsProps = ChoiceGroupProps & {
  options: RadioCard[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  name?: string
  required?: boolean
  disabled?: boolean
}

/** Pick one of a few. The picked one opens up and tells you what you get. */
function RadioCards({
  options,
  value: given,
  defaultValue = "",
  onValueChange,
  name,
  required,
  disabled,
  motion,
  ref,
  ...props
}: RadioCardsProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const own = React.useId()
  const [value, setValue, root] = useValue(given, defaultValue, onValueChange)
  const both = useBothRefs(root, ref)
  return (
    <ChoiceGroup
      ref={both}
      data-snug="radio-cards"
      role="radiogroup"
      required={required}
      data-motion={motion}
      {...props}
    >
      <div className="grid gap-2">
        {options.map((option) => {
          const picked = option.value === value
          const off = disabled || option.disabled
          return (
            <label
              key={option.value}
              className={cn(
                "relative block rounded-[18px] transition-[background-color,box-shadow] duration-200 ease-out motion-reduce:transition-none",
                inputFocus,
                picked ? "z-10 lifted" : "well",
                off && "opacity-50"
              )}
            >
              <input
                type="radio"
                name={name ?? own}
                value={option.value}
                checked={picked}
                required={required}
                disabled={off}
                onChange={() => setValue(option.value)}
                className={hiddenInput}
              />
              <span className="flex items-center gap-3.5 px-5 py-4">
                <span
                  aria-hidden
                  className={cn(
                    "size-5 shrink-0 rounded-full shadow-[inset_0_0_0_1.5px_color-mix(in_oklab,var(--foreground)_26%,transparent)] transition-shadow duration-200 ease-out motion-reduce:transition-none",
                    picked && "shadow-[inset_0_0_0_6px_var(--primary)]"
                  )}
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] leading-5 font-medium tracking-[-0.01em]">
                    {option.label}
                  </span>
                  {option.description && (
                    <span className="mt-0.5 block text-sm leading-5 text-muted-foreground">
                      {option.description}
                    </span>
                  )}
                </span>
                {option.trailing && (
                  <span className="shrink-0 text-end text-[15px] font-medium tabular-nums">
                    {option.trailing}
                  </span>
                )}
              </span>
              {option.details && (
                <span
                  className={cn(
                    "invisible grid grid-rows-[0fr] transition-[grid-template-rows,visibility] duration-300 ease-snug motion-reduce:transition-none",
                    picked && "visible grid-rows-[1fr]"
                  )}
                >
                  <span className="block min-h-0 overflow-hidden">
                    <span className="block ps-[3.375rem] pe-5 pb-4.5 text-sm leading-6 text-muted-foreground">
                      {option.details}
                    </span>
                  </span>
                </span>
              )}
            </label>
          )
        })}
      </div>
    </ChoiceGroup>
  )
}

export { RadioCards, type RadioCard, type RadioCardsProps }
