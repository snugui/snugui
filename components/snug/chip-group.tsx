"use client"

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

type Chip = string | { value: string; label: string; disabled?: boolean }

type ChipGroupProps = Omit<ChoiceGroupProps, "answer"> & {
  options: Chip[]
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  /** The most that can be picked. The rest go quiet once you reach it. */
  max?: number
  name?: string
  disabled?: boolean
}

function left(count: number, max?: number) {
  if (!max) return count ? `${count} picked` : "Pick any"
  if (!count) return `Pick up to ${max}`
  return count < max ? `${max - count} more if you like` : `That's all ${max}`
}

/** Pick several. It says how many you have left, so nobody has to count. */
function ChipGroup({
  options,
  value: given,
  defaultValue = [],
  onValueChange,
  max,
  name,
  disabled,
  motion,
  ref,
  ...props
}: ChipGroupProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const [value, setValue, root] = useValue(given, defaultValue, onValueChange)
  const both = useBothRefs(root, ref)
  const full = max !== undefined && value.length >= max
  return (
    <ChoiceGroup
      ref={both}
      data-snug="chip-group"
      answer={left(value.length, max)}
      data-motion={motion}
      {...props}
    >
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const chip =
            typeof option === "string"
              ? { value: option, label: option }
              : option
          const picked = value.includes(chip.value)
          const off = disabled || chip.disabled || (full && !picked)
          return (
            <label
              key={chip.value}
              className={cn(
                "relative inline-flex h-10 max-w-full items-center rounded-full well px-4 text-sm font-medium transition-[background-color,color,opacity,scale] duration-200 ease-out select-none active:scale-[0.97] motion-reduce:transition-none",
                inputFocus,
                picked
                  ? "bg-primary text-primary-foreground shadow-none"
                  : "hover:bg-foreground/8",
                off && "pointer-events-none opacity-40"
              )}
            >
              <input
                type="checkbox"
                name={name}
                value={chip.value}
                checked={picked}
                disabled={off}
                onChange={() =>
                  setValue(
                    picked
                      ? value.filter((one) => one !== chip.value)
                      : [...value, chip.value]
                  )
                }
                className={hiddenInput}
              />
              <span
                aria-hidden
                className={cn(
                  "grid w-0 overflow-hidden opacity-0 transition-[width,opacity] duration-200 ease-snug motion-reduce:transition-none",
                  picked && "w-5.5 opacity-100"
                )}
              >
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-3.5"
                >
                  <path d="M3 8.5l3.2 3.2L13 4.8" />
                </svg>
              </span>
              <span className="truncate">{chip.label}</span>
            </label>
          )
        })}
      </div>
    </ChoiceGroup>
  )
}

export { ChipGroup, type Chip, type ChipGroupProps }
