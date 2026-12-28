"use client"

import * as React from "react"

import { RequiredMark } from "@/components/snug/field-box"
import { useGroupRef } from "@/components/snug/hooks/use-focus"
import type { Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"
import { cn } from "cn"

type ChoiceGroupProps = {
  label: string
  /** Says in words what is picked, across from the label. */
  answer?: React.ReactNode
  /** Takes the label's place, so nothing on the page has to move. */
  error?: string
  look?: Look
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
  /** Goes on the whole group, e.g. for a link to it. */
  id?: string
  /** The whole group. `focus()` leads to what is picked, or to the first. */
  ref?: React.Ref<HTMLElement>
  /** Focuses the same one as soon as the group shows up, also in a dialog. */
  autoFocus?: boolean
  className?: string
}

/** The question above every kind of choice, with its answer beside it. */
function ChoiceGroup({
  label,
  answer,
  error,
  required,
  look,
  motion,
  role = "group",
  ref,
  autoFocus,
  className,
  children,
  ...props
}: ChoiceGroupProps & {
  /** Only shows the mark. What is picked in it has to be required too. */
  required?: boolean
} & Omit<React.ComponentProps<"div">, "title" | "ref">) {
  const labelId = React.useId()
  const group = useGroupRef(ref, autoFocus)
  return (
    <div
      ref={group}
      data-snug="choice-group"
      role={role}
      aria-labelledby={labelId}
      aria-invalid={role === "radiogroup" && error ? true : undefined}
      data-invalid={error ? "" : undefined}
      data-look={look}
      data-motion={motion}
      className={cn("min-w-0", className)}
      {...props}
    >
      <div className="mb-2.5 flex items-baseline justify-between gap-4 text-sm">
        <span>
          <span id={labelId} className={error ? "text-negative" : undefined}>
            {error ? (
              <>
                <span className="sr-only">{label}: </span>
                <span role="alert">{error}</span>
              </>
            ) : (
              <span className="font-medium">{label}</span>
            )}
          </span>
          {required && <RequiredMark />}
        </span>
        {answer && (
          <span aria-live="polite" className="text-end text-muted-foreground">
            {answer}
          </span>
        )}
      </div>
      {children}
    </div>
  )
}

/** Fills its parent, so the whole thing can be pressed, and stays out of sight. */
const hiddenInput =
  "absolute inset-0 z-10 m-0 size-full cursor-(--cursor) appearance-none opacity-0 outline-none disabled:cursor-not-allowed"

/** Goes on the parent of a hidden input. */
const inputFocus =
  "has-[>input:focus-visible]:outline-2 has-[>input:focus-visible]:outline-offset-2 has-[>input:focus-visible]:outline-ring"

export { ChoiceGroup, hiddenInput, inputFocus, type ChoiceGroupProps }
