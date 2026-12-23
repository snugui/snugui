"use client"

import * as React from "react"
import { PencilIcon } from "lucide-react"

import { useAutoFocus, useBothRefs } from "@/components/snug/hooks/use-focus"
import { useValue } from "@/components/snug/hooks/use-value"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type InlineEditProps = {
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
  /** What it is, e.g. "Shop name". */
  label: string
  value?: string
  defaultValue?: string
  /** Runs once people are done. Return a message to refuse it. */
  onSave?: (value: string) => string | void
  placeholder?: string
  disabled?: boolean
  /** Goes on what takes the focus, for a label of your own. */
  id?: string
  /** The text itself, and the input while someone changes it. */
  ref?: React.Ref<HTMLElement>
  /** Focuses the text as soon as it shows up. Enter then starts a change. */
  autoFocus?: boolean
  className?: string
}

/** Text you change right where it stands. It keeps its size and its place. */
function InlineEdit({
  motion,
  label,
  value: given,
  defaultValue = "",
  onSave,
  placeholder = "Write something",
  disabled,
  id,
  ref,
  autoFocus,
  className,
}: InlineEditProps) {
  const [value, setValue] = useValue(given, defaultValue)
  const [text, setText] = React.useState<string>()
  const [before, setBefore] = React.useState("")
  const [error, setError] = React.useState<string>()
  const part = React.useRef<HTMLElement>(null)
  const both = useBothRefs(part, ref)
  // Not on the button itself, as that comes back after every change.
  useAutoFocus(part, autoFocus)
  const errorId = React.useId()
  const shown = text ?? value

  const leave = (back: boolean) => {
    setText(undefined)
    setError(undefined)
    if (back) requestAnimationFrame(() => part.current?.focus())
  }
  const keep = (back: boolean) => {
    if (text === undefined) return
    const next = text.trim()
    // Not touched, but maybe changed by someone else meanwhile. Theirs stays.
    if (next === value || next === before.trim()) return leave(back)
    const problem = onSave?.(next)
    if (problem) return setError(problem)
    setValue(next)
    leave(back)
  }

  return (
    <span
      data-motion={motion}
      data-snug="inline-edit"
      className={cn("relative inline-grid max-w-full", className)}
    >
      {text === undefined || disabled ? (
        <button
          ref={both}
          id={id}
          type="button"
          disabled={disabled}
          onClick={() => {
            setText(value)
            setBefore(value)
          }}
          className="group/edit -mx-2 flex min-w-0 items-center gap-2 rounded-lg px-2 text-start transition-colors duration-150 outline-none hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none"
        >
          <span className={cn("truncate", !value && "text-muted-foreground")}>
            {value || placeholder}
          </span>
          <span className="sr-only">, change {label}</span>
          <PencilIcon className="size-[max(0.75rem,0.5em)] shrink-0 text-muted-foreground opacity-0 transition-opacity duration-150 group-hover/edit:opacity-100 group-focus-visible/edit:opacity-100 group-disabled/edit:hidden pointer-coarse:opacity-100" />
        </button>
      ) : (
        <span className="-mx-2 grid min-w-0 items-center rounded-lg bg-card px-2 shadow-[0_0_0_2px_var(--ring)]">
          <span
            aria-hidden
            className="invisible col-start-1 row-start-1 overflow-hidden pe-6 whitespace-pre"
          >
            {shown || placeholder}
          </span>
          <input
            ref={both}
            id={id}
            autoFocus
            aria-label={label}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            placeholder={placeholder}
            value={text}
            size={1}
            onFocus={(event) => event.target.select()}
            onChange={(event) => {
              setText(event.target.value)
              setError(undefined)
            }}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing) return
              if (event.key === "Enter") keep(true)
              if (event.key === "Escape") {
                // A dialog around it stays open.
                event.stopPropagation()
                leave(true)
              }
            }}
            onBlur={() => keep(false)}
            className="col-start-1 row-start-1 w-full min-w-0 bg-transparent tracking-[inherit] outline-none [font:inherit] placeholder:text-muted-foreground"
          />
        </span>
      )}
      {error && (
        <span
          id={errorId}
          role="alert"
          className="absolute start-0 top-full mt-1.5 text-sm font-normal tracking-normal whitespace-nowrap text-negative"
        >
          {error}
        </span>
      )}
    </span>
  )
}

export { InlineEdit, type InlineEditProps }
