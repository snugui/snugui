"use client"

import { MinusIcon, PlusIcon, Trash2Icon } from "lucide-react"

import { Button } from "@/components/snug/button"
import { AnimatedNumber } from "@/components/snug/animated-number"
import { useBothRefs, useGroupRef } from "@/components/snug/hooks/use-focus"
import { useValue } from "@/components/snug/hooks/use-value"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type NumberStepperProps = {
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
  /** What is counted, e.g. "Oak tray". Only screen readers hear it. */
  label: string
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  min?: number
  max?: number
  /** Shows a bin on the last one, and runs when it is pressed. */
  onRemove?: () => void
  name?: string
  disabled?: boolean
  /** Goes on both buttons together, e.g. for a link to them. */
  id?: string
  /** Both buttons together. `focus()` leads to the first you can press. */
  ref?: React.Ref<HTMLElement>
  /** Focuses the same one as soon as it shows up, also in a dialog. */
  autoFocus?: boolean
  className?: string
}

/** One more, one less. */
function NumberStepper({
  motion,
  label,
  value: given,
  defaultValue = 1,
  onValueChange,
  min = 1,
  max = 99,
  onRemove,
  name,
  disabled,
  id,
  ref,
  autoFocus,
  className,
}: NumberStepperProps) {
  const [value, setValue, root] = useValue(given, defaultValue, onValueChange)
  const group = useGroupRef(useBothRefs(root, ref), autoFocus)
  const last = value <= min
  return (
    <div
      ref={group}
      id={id}
      data-motion={motion}
      data-snug="number-stepper"
      role="group"
      aria-label={label}
      className={cn(
        "inline-flex items-center rounded-full bg-foreground/5",
        disabled && "opacity-50",
        className
      )}
    >
      <Button
        variant="ghost"
        size="icon"
        className="rounded-full"
        aria-label={last && onRemove ? `Remove ${label}` : "One less"}
        disabled={disabled || (last && !onRemove)}
        onClick={() => (last ? onRemove?.() : setValue(value - 1))}
      >
        {last && onRemove ? <Trash2Icon /> : <MinusIcon />}
      </Button>
      <span
        aria-live="polite"
        className="grid min-w-7 place-items-center text-sm font-medium"
      >
        <AnimatedNumber value={value} />
      </span>
      <Button
        variant="ghost"
        size="icon"
        className="rounded-full"
        aria-label="One more"
        disabled={disabled || value >= max}
        onClick={() => setValue(value + 1)}
      >
        <PlusIcon />
      </Button>
      {name && (
        <input type="hidden" disabled={disabled} name={name} value={value} />
      )}
    </div>
  )
}

export { NumberStepper, type NumberStepperProps }
