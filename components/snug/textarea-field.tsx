"use client"

import * as React from "react"

import { FieldBox, inputProps, inputStyle } from "@/components/snug/field-box"
import type { FieldOptions } from "@/components/snug/text-field"
import { useValue } from "@/components/snug/hooks/use-value"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type TextareaFieldProps = Omit<FieldOptions, "ref"> & {
  /** What takes the focus. `ref.current.focus()` puts the cursor there. */
  ref?: React.Ref<HTMLTextAreaElement>
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** How many letters fit. Going over is allowed, but clearly shown. */
  limit?: number
  /** A quiet note, e.g. who will see it. */
  description?: string
  /** Lines to show before anything is written. */
  rows?: number
}

/** For longer writing. It grows with the words and counts what is left. */
function TextareaField({
  label,
  error,
  look,
  field,
  fieldSize,
  className,
  id,
  disabled,
  value: given,
  defaultValue = "",
  onValueChange,
  limit,
  description,
  rows = 2,
  motion,
  ...props
}: TextareaFieldProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const own = React.useId()
  const inputId = id ?? own
  const [value, setValue, root] = useValue(given, defaultValue, onValueChange)
  // Counts letters the way people do, so an emoji is one.
  const left = limit === undefined ? null : limit - [...value].length
  const over = left !== null && left < 0
  const problem =
    error ??
    (over
      ? `${label} is ${-left} letter${left === -1 ? "" : "s"} too long`
      : undefined)

  return (
    <FieldBox
      ref={root}
      label={label}
      inputId={inputId}
      required={props.required}
      error={problem}
      disabled={disabled}
      look={look}
      field={field}
      fieldSize={fieldSize}
      className={className}
      answer={
        (description || left !== null) && (
          <div className="flex justify-between gap-4 text-muted-foreground">
            <span>{description}</span>
            {left !== null && (
              <span
                className={cn(
                  "shrink-0 tabular-nums",
                  left <= 20 && "text-foreground",
                  over && "text-negative"
                )}
              >
                <span className={cn(left <= 20 && "font-medium")}>
                  {Math.abs(left)}
                </span>{" "}
                {over ? "too many" : "left"}
              </span>
            )}
          </div>
        )
      }
    >
      <textarea
        data-motion={motion}
        placeholder=" "
        {...props}
        {...inputProps(inputId, problem, disabled)}
        value={value}
        rows={rows}
        style={{ minHeight: `${rows}lh` }}
        onChange={(event) => setValue(event.target.value)}
        className={cn(
          inputStyle,
          "block field-sizing-content h-auto max-h-80 resize-none leading-relaxed font-normal"
        )}
      />
    </FieldBox>
  )
}

export { TextareaField, type TextareaFieldProps }
