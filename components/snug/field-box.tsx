"use client"

import * as React from "react"

import { useLocale } from "@/components/snug/locale-provider"
import type { FieldShape, FieldSize, Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"
import { cn } from "cn"

type FieldBoxProps = Omit<React.ComponentProps<"div">, "title"> & {
  label: string
  /** The id of the input, so the label and the empty space lead to it. */
  inputId: string
  /** Takes the label's place, so nothing on the page has to move. */
  error?: string
  disabled?: boolean
  /** Puts the mark for required fields next to the label. */
  required?: boolean
  /** Sits on the right, e.g. an icon or a button. */
  trailing?: React.ReactNode
  /** The field answering back. It opens while you are in the field. */
  answer?: React.ReactNode
  look?: Look
  /** Its shape, like "outlined". The nearest setting wins. */
  field?: FieldShape
  fieldSize?: FieldSize
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
  /** Keeps the answer open after you leave. */
  keepOpen?: boolean
}

/**
 * Says that a field has to be filled in, for people who see it. Screen readers
 * hear that from the field already, so they don't get it twice. Put it next to
 * a label or a legend of your own, too. `requiredMark` of the LocaleProvider
 * changes it for the whole app.
 */
function RequiredMark({ className, ...props }: React.ComponentProps<"span">) {
  const { requiredMark } = useLocale()
  if (!requiredMark) return null
  return (
    <span
      data-snug="required-mark"
      aria-hidden
      className={cn("ms-1 text-muted-foreground", className)}
      {...props}
    >
      {requiredMark}
    </span>
  )
}

const errorId = (inputId: string) => `${inputId}-error`

/** What an input needs to be described by its box. */
const inputProps = (inputId: string, error?: string, disabled?: boolean) => ({
  id: inputId,
  disabled,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? errorId(inputId) : undefined,
})

/** Keeps a form from being sent while a field holds words it couldn't read. */
function useUnread(inputId: string, problem = "") {
  React.useEffect(() => {
    const input = document.getElementById(inputId)
    if (input instanceof HTMLInputElement) input.setCustomValidity(problem)
  }, [inputId, problem])
}

/** Reads what people wrote before the page was ready. */
function useEarlyWords(inputId: string, write: (words: string) => void) {
  const first = React.useRef(write)
  React.useEffect(() => {
    const input = document.getElementById(inputId)
    if (input instanceof HTMLInputElement && input.value !== input.defaultValue)
      first.current(input.value)
  }, [inputId])
}

const inputStyle =
  "h-7 w-full min-w-0 bg-transparent text-base/7 font-medium tracking-[-0.01em] outline-none placeholder:font-normal placeholder:tracking-normal placeholder:text-muted-foreground disabled:cursor-not-allowed"

/**
 * True while you press something outside of a field you were in. Closing the
 * field right away would move that thing from under your finger.
 */
function useHeld(active: boolean) {
  const pressed = React.useRef(false)
  const [held, setHeld] = React.useState(false)
  React.useEffect(() => {
    if (!active) return
    const down = () => {
      pressed.current = true
    }
    const up = () => {
      pressed.current = false
      setTimeout(() => setHeld(false))
    }
    addEventListener("pointerdown", down, true)
    addEventListener("pointerup", up, true)
    addEventListener("pointercancel", up, true)
    return () => {
      removeEventListener("pointerdown", down, true)
      removeEventListener("pointerup", up, true)
      removeEventListener("pointercancel", up, true)
    }
  }, [active])
  return [held, () => pressed.current && setHeld(true)] as const
}

/**
 * The line around a field, in the shapes that have one. It leaves the label
 * out, so a list that lines up with a field can line up with this.
 */
const FieldFrame = (props: React.ComponentProps<"span">) => (
  <span
    data-box="frame"
    aria-hidden
    className="pointer-events-none absolute inset-0 -z-1 transition-shadow duration-200 motion-reduce:transition-none"
    {...props}
  />
)

/** The shared box: soft at rest, and lifted off the page while you use it. */
function FieldBox({
  label,
  inputId,
  error,
  disabled,
  required,
  trailing,
  answer,
  keepOpen = false,
  look,
  field,
  fieldSize,
  motion,
  className,
  children,
  onBlur,
  ...props
}: FieldBoxProps) {
  const [held, hold] = useHeld(!!answer && !keepOpen)
  const inside = "input, textarea, button, a, [data-box=answer]"
  return (
    <div
      data-snug="field-box"
      onBlur={(event) => {
        hold()
        onBlur?.(event)
      }}
      // The whole box is the target, not only the words in it.
      onMouseDown={(event) => {
        const target = event.target as HTMLElement
        // An open list is drawn somewhere else, but its presses come by too.
        if (!event.currentTarget.contains(target) || target.closest(inside))
          return
        event.preventDefault()
        document.getElementById(inputId)?.focus()
      }}
      data-box="box"
      data-look={look}
      data-field={field}
      data-field-size={fieldSize}
      data-motion={motion}
      data-invalid={error ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      className={cn(
        "group/box relative isolate min-w-0 rounded-[18px] well transition-[background-color,box-shadow] duration-200 ease-out not-focus-within:hover:bg-[color-mix(in_oklab,var(--look-well,transparent),var(--foreground)_6%)] motion-reduce:transition-none",
        "focus-within:z-10 focus-within:lifted",
        "not-focus-within:data-invalid:bg-[oklch(0.65_0.17_30/0.08)] dark:not-focus-within:data-invalid:bg-[oklch(0.65_0.17_30/0.16)] data-disabled:pointer-events-none data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <FieldFrame />
      <div
        data-box="line"
        className="flex cursor-text items-end gap-3 px-5 pt-3 pb-3.5"
      >
        <div data-box="words" className="min-w-0 flex-1">
          <div data-box="name" className="mb-0.5 text-xs leading-4">
            <label
              htmlFor={inputId}
              className={error ? "sr-only" : "text-muted-foreground"}
            >
              {label}
            </label>
            {error && (
              <span
                id={errorId(inputId)}
                role="alert"
                className="text-negative"
              >
                {error}
              </span>
            )}
            {required && <RequiredMark />}
          </div>
          {children}
        </div>
        {trailing && (
          <div className="flex h-7 shrink-0 items-center gap-1.5">
            {trailing}
          </div>
        )}
      </div>
      {answer && (
        <div
          data-box="answer"
          className={cn(
            "invisible grid grid-rows-[0fr] transition-[grid-template-rows,visibility] duration-300 ease-snug group-focus-within/box:visible group-focus-within/box:grid-rows-[1fr] motion-reduce:transition-none",
            (keepOpen || held) && "visible grid-rows-[1fr]"
          )}
          // Pressing a button in here must not close the field first.
          onMouseDown={(event) => {
            if (!(event.target as HTMLElement).closest("input, textarea")) {
              event.preventDefault()
            }
          }}
        >
          <div className="min-h-0 overflow-hidden rounded-b-[18px]">
            <div className="border-t border-foreground/7 bg-foreground/[0.025] px-5 py-3.5 text-sm">
              {answer}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/** A quick choice inside an answer. */
function FieldChoice({
  selected = false,
  className,
  ...props
}: React.ComponentProps<"button"> & { selected?: boolean }) {
  return (
    <button
      data-snug="field-choice"
      type="button"
      aria-pressed={selected}
      className={cn(
        "inline-flex h-8 max-w-full items-center rounded-[10px] control px-3 text-sm font-medium transition-colors duration-150 outline-none hover:bg-[color-mix(in_oklab,var(--look-control,var(--raised)),var(--foreground)_5%)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset motion-reduce:transition-none pointer-coarse:h-10",
        selected &&
          "bg-primary! text-primary-foreground focus-visible:ring-primary-foreground/60",
        className
      )}
      {...props}
    />
  )
}

export {
  FieldBox,
  FieldChoice,
  FieldFrame,
  RequiredMark,
  inputProps,
  inputStyle,
  useEarlyWords,
  useUnread,
  type FieldBoxProps,
}
