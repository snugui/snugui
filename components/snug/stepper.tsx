import * as React from "react"
import { CheckIcon } from "lucide-react"

import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type StepperStep = { value: string; label: string }

type StepperProps = Omit<React.ComponentProps<"ol">, "onSelect"> & {
  steps: StepperStep[]
  /** The step people are on. */
  current: string
  /** Lets people go back to a step they have finished. */
  onSelect?: (value: string) => void
}

/** Where am I, and how much is left? Small screens show only this step's name. */
function Stepper({
  steps,
  current,
  onSelect,
  className,
  motion,
  ...props
}: StepperProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const now = steps.findIndex((step) => step.value === current)
  return (
    <div data-snug="stepper" className="@container/steps w-full">
      <ol
        data-snug="stepper"
        className={cn("flex items-center", className)}
        data-motion={motion}
        {...props}
      >
        {steps.map((step, index) => {
          const done = index < now
          const here = index === now
          const body = (
            <>
              <span
                className={cn(
                  "grid size-7 shrink-0 place-items-center rounded-full text-[13px] font-medium tabular-nums transition-colors duration-300",
                  here && "bg-primary text-primary-foreground",
                  done && "bg-foreground/9 text-foreground",
                  !here &&
                    !done &&
                    "text-muted-foreground shadow-[inset_0_0_0_1.5px_color-mix(in_oklab,var(--foreground)_14%,transparent)]"
                )}
              >
                {done ? (
                  <CheckIcon
                    aria-hidden
                    className="size-3.5"
                    strokeWidth={2.5}
                  />
                ) : (
                  index + 1
                )}
              </span>
              <span
                className={cn(
                  "text-sm whitespace-nowrap",
                  here
                    ? "font-medium"
                    : "sr-only text-muted-foreground @[34rem]/steps:not-sr-only"
                )}
              >
                {step.label}
                {done && <span className="sr-only">, done</span>}
              </span>
            </>
          )
          return (
            <li
              key={step.value}
              aria-current={here ? "step" : undefined}
              className={cn("flex items-center", index > 0 && "flex-auto")}
            >
              {index > 0 && (
                <span
                  aria-hidden
                  className="mx-3 h-px min-w-3 flex-1 overflow-hidden bg-foreground/12"
                >
                  <span
                    className={cn(
                      "block h-full origin-left bg-foreground/60 transition-transform duration-500 ease-snug motion-reduce:transition-none rtl:origin-right",
                      index > now && "scale-x-0"
                    )}
                  />
                </span>
              )}
              {done && onSelect ? (
                <button
                  type="button"
                  onClick={() => onSelect(step.value)}
                  className="group relative flex items-center gap-2.5 rounded-full outline-none after:absolute after:-inset-2 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background hover:[&>span:last-child]:text-foreground"
                >
                  {body}
                </button>
              ) : (
                <span className="flex items-center gap-2.5">{body}</span>
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}

export { Stepper, type StepperStep, type StepperProps }
