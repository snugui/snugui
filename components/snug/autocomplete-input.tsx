"use client"

import * as React from "react"

import { FieldBox, inputProps, inputStyle } from "@/components/snug/field-box"
import type { FieldOptions } from "@/components/snug/text-field"
import { useBothRefs } from "@/components/snug/hooks/use-focus"
import { useValue } from "@/components/snug/hooks/use-value"
import { readKey } from "@/components/snug/lib/direction"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type AutocompleteInputProps = FieldOptions & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** What it may finish your words with. The first match wins. */
  suggestions: string[]
}

/** Finishes what you are typing. Tab accepts it, Escape sends it away. */
function AutocompleteInput({
  label,
  error,
  look,
  field,
  fieldSize,
  className,
  id,
  ref,
  disabled,
  value: given,
  defaultValue = "",
  onValueChange,
  suggestions,
  motion,
  ...props
}: AutocompleteInputProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const own = React.useId()
  const inputId = id ?? own
  const input = React.useRef<HTMLInputElement>(null)
  const both = useBothRefs(input, ref)
  const [value, setValue, root] = useValue(given, defaultValue, onValueChange)
  const [refused, setRefused] = React.useState("")
  const [focused, setFocused] = React.useState(false)

  const typed = value.toLowerCase()
  const match =
    typed.trim() && refused !== value
      ? suggestions.find(
          (item) =>
            item.toLowerCase().startsWith(typed) && item.length > value.length
        )
      : undefined
  const ending = focused && match ? match.slice(value.length) : ""

  const accept = () => {
    if (match) setValue(match)
    input.current?.focus()
  }

  return (
    <FieldBox
      ref={root}
      label={label}
      inputId={inputId}
      required={props.required}
      error={error}
      disabled={disabled}
      look={look}
      field={field}
      fieldSize={fieldSize}
      className={className}
      trailing={
        ending && (
          <button
            type="button"
            tabIndex={-1}
            aria-label={`Use ${match}`}
            onMouseDown={(event) => event.preventDefault()}
            onClick={accept}
            className="relative rounded-md bg-foreground/6 px-2 py-1 text-xs font-medium text-muted-foreground after:absolute after:-inset-2 hover:text-foreground"
          >
            Tab
          </button>
        )
      }
    >
      <div className="relative">
        <input
          data-motion={motion}
          placeholder=" "
          {...props}
          {...inputProps(inputId, error, disabled)}
          ref={both}
          type="text"
          autoComplete="off"
          aria-autocomplete="inline"
          value={value}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(event) => {
            // On a page from a server, people can be here before React is.
            setFocused(true)
            setValue(event.target.value)
          }}
          onKeyDown={(event) => {
            if (!ending) return
            const atEnd = event.currentTarget.selectionStart === value.length
            if (
              (event.key === "Tab" && !event.shiftKey) ||
              (readKey(event) === "ArrowRight" && atEnd)
            ) {
              event.preventDefault()
              accept()
            }
            if (event.key === "Escape") {
              // A dialog around the field stays open.
              event.stopPropagation()
              setRefused(value)
            }
          }}
          className={inputStyle}
        />
        {ending && (
          <span
            aria-hidden
            className={cn(
              inputStyle,
              "pointer-events-none absolute inset-0 overflow-hidden whitespace-pre"
            )}
          >
            <span className="invisible">{value}</span>
            <span className="text-foreground/38">{ending}</span>
          </span>
        )}
        <span aria-live="polite" className="sr-only">
          {ending && `${match}. Press Tab to use it.`}
        </span>
      </div>
    </FieldBox>
  )
}

export { AutocompleteInput, type AutocompleteInputProps }
