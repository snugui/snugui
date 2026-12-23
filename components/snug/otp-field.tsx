"use client"

import * as React from "react"
import { OTPInput, REGEXP_ONLY_DIGITS } from "input-otp"

import { useBothRefs } from "@/components/snug/hooks/use-focus"
import { useValue } from "@/components/snug/hooks/use-value"
import type { Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"
import { cn } from "cn"

type OtpFieldProps = {
  look?: Look
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
  label: string
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Runs once every box is filled. */
  onComplete?: (value: string) => void
  length?: number
  error?: string
  /** Where the code went, e.g. "Sent to the phone ending in 28". */
  description?: string
  /** Sends a new code. The wait starts again each time. */
  onResend?: () => void
  /** Seconds before a new code can be sent. */
  resendDelay?: number
  name?: string
  disabled?: boolean
  required?: boolean
  /** Goes on what takes the focus, for a label of your own. */
  id?: string
  /** What takes the focus. `ref.current.focus()` puts the cursor there. */
  ref?: React.Ref<HTMLInputElement>
  /** Takes the focus as soon as it shows up, also in a dialog. */
  autoFocus?: boolean
  className?: string
}

/** Six boxes for a code. Pasting and codes from text messages just work. */
function OtpField({
  label,
  value: given,
  defaultValue,
  onValueChange,
  onComplete,
  length = 6,
  error,
  description,
  onResend,
  resendDelay = 30,
  name,
  disabled,
  required,
  id,
  ref,
  autoFocus,
  look,
  motion,
  className,
}: OtpFieldProps) {
  const own = React.useId()
  const inputId = id ?? own
  const [value, setValue, root] = useValue(
    given,
    defaultValue ?? "",
    onValueChange
  )
  const [left, setLeft] = React.useState(resendDelay)
  const waiting = left > 0

  // Nobody can type in a field that is off, e.g. while a code is checked. Once
  // it is on again, the next try starts right away.
  const input = React.useRef<HTMLInputElement>(null)
  const both = useBothRefs(input, ref)
  const wanted = React.useRef(autoFocus)
  React.useEffect(() => {
    if (disabled || !wanted.current) return
    wanted.current = false
    input.current?.focus()
  }, [disabled])

  React.useEffect(() => {
    if (!onResend || !waiting) return
    const timer = setInterval(() => setLeft((now) => now - 1), 1000)
    return () => clearInterval(timer)
  }, [onResend, waiting])

  return (
    <div
      ref={root}
      data-snug="otp-field"
      data-look={look}
      data-motion={motion}
      className={className}
    >
      <label htmlFor={inputId} className="sr-only">
        {label}
      </label>
      <OTPInput
        ref={both}
        id={inputId}
        name={name}
        value={value}
        onChange={setValue}
        onComplete={(code: string) => {
          wanted.current = true
          onComplete?.(code)
        }}
        maxLength={length}
        pattern={REGEXP_ONLY_DIGITS}
        inputMode="numeric"
        autoComplete="one-time-code"
        disabled={disabled}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={`${inputId}-note`}
        containerClassName="has-disabled:opacity-50"
        render={({ slots }) => (
          <div dir="ltr" className="flex w-full gap-1.5 sm:gap-2">
            {slots.map(({ char, isActive, hasFakeCaret }, index) => (
              <div
                key={index}
                className={cn(
                  "grid h-15 min-w-10 flex-1 place-items-center rounded-[14px] bg-foreground/[0.045] text-2xl font-medium tabular-nums transition-[background-color,box-shadow] duration-150 motion-reduce:transition-none sm:min-w-12 dark:bg-foreground/7",
                  // A small gap in the middle makes it easier to read.
                  length > 4 &&
                    length % 2 === 0 &&
                    index === length / 2 &&
                    "ms-1.5 sm:ms-2.5",
                  error &&
                    "bg-[oklch(0.65_0.17_30/0.09)] dark:bg-[oklch(0.65_0.17_30/0.16)]",
                  isActive &&
                    "bg-card shadow-[0_0_0_1.5px_color-mix(in_oklab,var(--foreground)_58%,transparent),0_14px_24px_-14px_rgb(0_0_0/0.3)] dark:bg-[oklch(0.225_0_0)]"
                )}
              >
                {char}
                {hasFakeCaret && (
                  <span className="h-6 w-[1.5px] animate-caret-blink bg-foreground" />
                )}
              </div>
            ))}
          </div>
        )}
      />
      <div className="mt-3 flex min-h-5 flex-wrap justify-between gap-x-4 gap-y-1 px-1 text-sm text-muted-foreground">
        <span
          id={`${inputId}-note`}
          role={error ? "alert" : undefined}
          className={cn(error && "text-negative")}
        >
          {error ?? description}
        </span>
        {onResend &&
          (waiting ? (
            <span className="tabular-nums">
              New code in {Math.floor(left / 60)}:
              {String(left % 60).padStart(2, "0")}
            </span>
          ) : (
            <button
              type="button"
              onClick={() => {
                onResend()
                setLeft(resendDelay)
              }}
              className="rounded-sm font-medium text-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
            >
              Send a new code
            </button>
          ))}
      </div>
    </div>
  )
}

export { OtpField, type OtpFieldProps }
