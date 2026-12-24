"use client"

import * as React from "react"
import {
  OTPInput,
  REGEXP_ONLY_DIGITS,
  REGEXP_ONLY_DIGITS_AND_CHARS,
} from "input-otp"

import { useBothRefs } from "@/components/snug/hooks/use-focus"
import { useValue } from "@/components/snug/hooks/use-value"
import { explain } from "@/components/snug/lib/explain"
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
  /**
   * Checks a full code. Throw an Error when it is wrong. While you check, when
   * it was wrong and when it was right, the field shows it by itself.
   */
  onCheck?: (value: string) => Promise<unknown>
  /** What it says once `onCheck` was happy. */
  doneText?: string
  /** Runs after people have seen that it worked. Go on from here. */
  onDone?: () => void
  length?: number
  /** For codes like A7K9QX. */
  letters?: boolean
  error?: string
  /** Where the code went, e.g. "Sent to the phone ending in 28". */
  description?: string
  /** Sends a new code. The wait starts again each time. */
  onResend?: () => void | Promise<void>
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

const css = `
@keyframes snug-otp-wait { 40% { opacity: .4 } }
`

/**
 * Six boxes for a code. Codes from text messages fill it by themselves, and
 * you can paste the whole sentence it came in.
 */
function OtpField({
  label,
  value: given,
  defaultValue,
  onValueChange,
  onComplete,
  onCheck,
  doneText = "That's right",
  onDone,
  length = 6,
  letters = false,
  error: problem,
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
  const [phase, setPhase] = React.useState<"typing" | "checking" | "done">(
    "typing"
  )
  const [wrong, setWrong] = React.useState<string>()
  const [value, setValue, root] = useValue(
    given,
    defaultValue ?? "",
    onValueChange,
    () => {
      setPhase("typing")
      setWrong(undefined)
    }
  )
  // Many numbers at once come in one after the other.
  const [many, setMany] = React.useState(false)
  const error = problem || wrong
  const off = disabled || phase !== "typing"
  const done = phase === "done"
  const [left, setLeft] = React.useState(resendDelay)
  const waiting = left > 0

  // Nobody can type in a field that is off, e.g. while a code is checked. Once
  // it is on again, the next try starts right away.
  const input = React.useRef<HTMLInputElement>(null)
  const both = useBothRefs(input, ref)
  const wanted = React.useRef(autoFocus)
  React.useEffect(() => {
    if (off) return
    if (wanted.current) {
      wanted.current = false
      input.current?.focus()
    }
    // A wrong code stays to be compared, and the next number starts over.
    if (error && document.activeElement === input.current) {
      input.current?.setSelectionRange(0, length)
    }
  }, [off, error, length])

  // Coming back to a wrong code marks all of it again.
  const markWrong = () => {
    if (error) input.current?.setSelectionRange(0, length)
  }

  const leave = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => () => clearTimeout(leave.current), [])
  const check = async (code: string) => {
    if (!onCheck) return
    setPhase("checking")
    try {
      await onCheck(code)
      setPhase("done")
      leave.current = setTimeout(() => onDone?.(), 1200)
    } catch (reason) {
      setWrong(explain(reason, "That code isn't right"))
      setPhase("typing")
    }
  }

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
      <style href="snug-otp-field" precedence="snug">
        {css}
      </style>
      <OTPInput
        ref={both}
        id={inputId}
        name={name}
        value={value}
        onChange={(next) => {
          setMany(next.length - value.length > 1)
          setWrong(undefined)
          setValue(letters ? next.toUpperCase() : next)
        }}
        onComplete={(code: string) => {
          wanted.current = true
          const clean = letters ? code.toUpperCase() : code
          onComplete?.(clean)
          void check(clean)
        }}
        onFocus={() => requestAnimationFrame(markWrong)}
        onMouseDown={(event) => {
          if (!error) return
          event.preventDefault()
          input.current?.focus()
          markWrong()
        }}
        maxLength={length}
        pattern={letters ? REGEXP_ONLY_DIGITS_AND_CHARS : REGEXP_ONLY_DIGITS}
        pasteTransformer={(text) => {
          // "Order 12, your code is 481-902" has two numbers, and one of them
          // is as long as the code.
          const code =
            !letters &&
            text.match(
              new RegExp(
                `(?<!\\d[ -]?)(?:\\d[ -]?){${length - 1}}\\d(?![ -]?\\d)`
              )
            )?.[0]
          const clean = (code || text).replace(
            letters ? /[^a-z\d]/gi : /\D/g,
            ""
          )
          // A whole code takes the place of what was typed already.
          if (clean.length >= length)
            input.current?.setSelectionRange(0, length)
          return clean
        }}
        inputMode={letters ? "text" : "numeric"}
        autoCapitalize={letters ? "characters" : undefined}
        autoComplete="one-time-code"
        disabled={off}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={`${inputId}-note`}
        containerClassName={cn(disabled && "opacity-50")}
        render={({ slots }) => {
          // Nothing is active once you leave. The frame fades where it was.
          const first = slots.some((slot) => slot.isActive)
            ? slots.findIndex((slot) => slot.isActive)
            : Math.min(value.length, length - 1)
          const active = slots.filter((slot) => slot.isActive).length
          // A small gap in the middle makes it easier to read.
          const half = length > 4 && length % 2 === 0 ? length / 2 : length
          const start = (index: number) =>
            `calc(${index} * (var(--box) + var(--gap)) + ${index >= half ? 1 : 0} * var(--mid))`
          return (
            <div
              dir="ltr"
              style={
                {
                  "--box": `calc((100% - ${length - 1} * var(--gap) - ${half < length ? 1 : 0} * var(--mid)) / ${length})`,
                  gap: done ? 0 : undefined,
                } as React.CSSProperties
              }
              className="relative flex w-full gap-(--gap) transition-[gap] duration-300 ease-snug [--gap:0.375rem] [--mid:0.375rem] motion-reduce:transition-none sm:[--gap:0.5rem] sm:[--mid:0.625rem]"
            >
              {slots.map(({ char }, index) => (
                <div
                  key={index}
                  style={{
                    marginInlineStart:
                      index === half && !done ? "var(--mid)" : 0,
                    animation:
                      phase === "checking"
                        ? `snug-otp-wait 1s ${index * 70}ms ease-in-out infinite`
                        : undefined,
                  }}
                  className={cn(
                    "grid h-15 flex-1 place-items-center rounded-[14px] bg-foreground/[0.045] text-2xl font-medium tabular-nums transition-[background-color,border-radius,margin] duration-300 ease-snug motion-reduce:transition-none dark:bg-foreground/7",
                    length > 6 ? "min-w-7 sm:min-w-9" : "min-w-9 sm:min-w-12",
                    error &&
                      "bg-[oklch(0.65_0.17_30/0.09)] dark:bg-[oklch(0.65_0.17_30/0.16)]",
                    done &&
                      "bg-(--positive-fill)/16 dark:bg-(--positive-fill)/16",
                    done && index > 0 && "rounded-s-none",
                    done && index < length - 1 && "rounded-e-none"
                  )}
                >
                  {char && (
                    <span
                      key={char}
                      style={{
                        transitionDelay:
                          many && !done ? `${index * 45}ms` : undefined,
                      }}
                      className={cn(
                        "relative z-1 transition-[opacity,translate,filter] duration-200 ease-snug motion-reduce:transition-none starting:translate-y-2.5 starting:opacity-0 starting:blur-[3px]",
                        done && "opacity-0 blur-[4px]"
                      )}
                    >
                      {char}
                    </span>
                  )}
                </div>
              ))}
              {/* Goes along with you, and around everything you would replace. */}
              <span
                aria-hidden
                style={{
                  insetInlineStart: start(first),
                  width: active > 1 ? "100%" : "var(--box)",
                }}
                className={cn(
                  "pointer-events-none absolute inset-y-0 grid place-items-center rounded-[14px] transition-[inset-inline-start,width,opacity] duration-200 ease-(--ease-answer) motion-reduce:transition-none",
                  active > 1
                    ? "shadow-[0_0_0_1.5px_color-mix(in_oklab,var(--foreground)_34%,transparent)]"
                    : "bg-card shadow-[0_0_0_1.5px_color-mix(in_oklab,var(--foreground)_58%,transparent),0_14px_24px_-14px_rgb(0_0_0/0.3)] dark:bg-[oklch(0.225_0_0)]",
                  !active && "opacity-0"
                )}
              >
                {slots[first]!.hasFakeCaret && (
                  <span className="h-6 w-[1.5px] animate-caret-blink bg-foreground" />
                )}
              </span>
              {done && (
                <span className="absolute inset-0 z-2 flex items-center justify-center gap-2 font-medium text-positive transition-[opacity,scale] delay-150 duration-300 ease-(--ease-answer) motion-reduce:transition-none starting:scale-95 starting:opacity-0">
                  <svg
                    aria-hidden
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-5"
                  >
                    <path
                      d="M5 12.5l4.5 4.5L19 7.5"
                      pathLength="1"
                      className="animate-[draw_350ms_200ms_var(--ease-snug)_both] [stroke-dasharray:1] motion-reduce:animate-none"
                    />
                  </svg>
                  {doneText}
                </span>
              )}
            </div>
          )
        }}
      />
      <span role="status" className="sr-only">
        {phase === "checking" ? "Checking" : done ? doneText : ""}
      </span>
      <div className="mt-3 flex min-h-5 flex-wrap justify-between gap-x-4 gap-y-1 px-1 text-sm text-muted-foreground">
        <span
          id={`${inputId}-note`}
          role={error ? "alert" : undefined}
          className={cn(error && "text-negative")}
        >
          {error || (!done && description)}
        </span>
        {onResend &&
          !done &&
          (waiting ? (
            <span className="tabular-nums">
              New code in {Math.floor(left / 60)}:
              {String(left % 60).padStart(2, "0")}
            </span>
          ) : (
            <button
              type="button"
              onClick={async () => {
                setLeft(resendDelay)
                setWrong(undefined)
                try {
                  await onResend()
                } catch (reason) {
                  // Nothing went out, so nobody has to wait for the next try.
                  setLeft(0)
                  setWrong(explain(reason, "No code went out. Try again."))
                }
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
