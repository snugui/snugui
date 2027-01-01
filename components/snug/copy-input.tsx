"use client"

import * as React from "react"
import { CheckIcon, CopyIcon, EyeIcon, EyeOffIcon } from "lucide-react"

import { Button } from "@/components/snug/button"
import { FieldFrame } from "@/components/snug/field-box"
import type { FieldShape, FieldSize, Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"
import { cn } from "cn"

type CopyInputProps = {
  label: string
  value: string
  /** Hides all but the last four letters until people ask to see it. */
  secret?: boolean
  /** Goes on the copy button, for a label of your own. */
  id?: string
  /** The copy button. `ref.current.focus()` goes there. */
  ref?: React.Ref<HTMLButtonElement>
  /** Focuses the copy button as soon as it shows up, also in a dialog. */
  autoFocus?: boolean
  look?: Look
  field?: FieldShape
  fieldSize?: FieldSize
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
  className?: string
}

/** Something to take with you: a link, a key or a number. */
function CopyInput({
  label,
  value,
  secret,
  id,
  ref,
  autoFocus,
  look,
  field,
  fieldSize,
  motion,
  className,
}: CopyInputProps) {
  const labelId = React.useId()
  const text = React.useRef<HTMLSpanElement>(null)
  const [shown, setShown] = React.useState(!secret)
  const [state, setState] = React.useState<"idle" | "copied" | "blocked">(
    "idle"
  )
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(value)
      setState("copied")
      timer.current = setTimeout(() => setState("idle"), 1800)
    } catch {
      // Not allowed to copy here, so show it and select it instead.
      setShown(true)
      setState("blocked")
      requestAnimationFrame(() => {
        if (text.current) getSelection()?.selectAllChildren(text.current)
      })
    }
  }

  return (
    <div
      data-snug="copy-input"
      data-box="box"
      data-look={look}
      data-field={field}
      data-field-size={fieldSize}
      data-motion={motion}
      className={cn(
        "relative isolate flex items-end gap-1 rounded-[18px] well ps-5 pe-3 pt-3 pb-3",
        className
      )}
    >
      <FieldFrame />
      <div data-box="words" className="min-w-0 flex-1 pb-0.5">
        <div
          data-box="name"
          id={labelId}
          aria-live="polite"
          className="mb-0.5 text-xs leading-4 text-muted-foreground"
        >
          {state === "copied"
            ? "Copied"
            : state === "blocked"
              ? "Press Ctrl or ⌘ and C to copy"
              : label}
        </div>
        <div
          aria-labelledby={labelId}
          dir="ltr"
          className="h-7 truncate font-mono text-sm leading-7 rtl:text-right"
        >
          {shown ? (
            <span ref={text}>{value}</span>
          ) : (
            <>
              <span aria-hidden>••••••••{value.slice(-4)}</span>
              <span className="sr-only">Hidden, ends in {value.slice(-4)}</span>
            </>
          )}
        </div>
      </div>
      {secret && (
        <Button
          variant="ghost"
          data-box="side"
          size="icon"
          aria-label={shown ? `Hide ${label}` : `Show ${label}`}
          onClick={() => setShown(!shown)}
        >
          {shown ? <EyeOffIcon /> : <EyeIcon />}
        </Button>
      )}
      <Button
        ref={ref}
        id={id}
        autoFocus={autoFocus}
        variant="ghost"
        data-box="side"
        size="icon"
        aria-label={`Copy ${label}`}
        onClick={copy}
      >
        {state === "copied" ? <CheckIcon /> : <CopyIcon />}
      </Button>
    </div>
  )
}

export { CopyInput, type CopyInputProps }
