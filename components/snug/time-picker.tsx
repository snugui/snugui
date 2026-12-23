"use client"

import * as React from "react"

import {
  FieldBox,
  FieldChoice,
  inputProps,
  inputStyle,
} from "@/components/snug/field-box"
import type { FieldOptions } from "@/components/snug/text-field"
import { useValue } from "@/components/snug/hooks/use-value"
import { parseTime, toClock } from "@/components/snug/lib/parse-time"
import { minutes, sayTime } from "@/components/snug/lib/plan-days"
import type { Motion } from "@/components/snug/lib/motion"
import { useLocale } from "@/components/snug/locale-provider"

type TimePickerProps = FieldOptions & {
  /** Like "14:30", or an empty string. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Times people often pick, like "09:00". */
  presets?: string[]
}

/** Write a time the way you say it: "2pm", "half past 9", "noon". */
function TimePicker({
  label,
  error,
  look,
  className,
  id,
  disabled,
  name,
  value: given,
  defaultValue = "",
  onValueChange,
  presets = ["09:00", "12:00", "15:00", "18:00"],
  placeholder = "Try “half past 2”",
  motion,
  ...props
}: TimePickerProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const { locale } = useLocale()
  const own = React.useId()
  const inputId = id ?? own
  const [text, setText] = React.useState<string | null>(null)
  const [value, setValue, root] = useValue(
    given,
    defaultValue,
    onValueChange,
    () => setText(null),
    true
  )
  const [focused, setFocused] = React.useState(false)
  const said = value ? sayTime(minutes(value), locale) : ""
  const unclear = !focused && !value && !!text?.trim()
  const problem = error ?? (unclear ? "Not a time yet. Try “2pm”" : undefined)
  const move = (by: number) => {
    const next = toClock((minutes(value) + by + 1440) % 1440)
    setValue(next)
    setText(sayTime(minutes(next), locale))
  }

  return (
    <FieldBox
      ref={root}
      data-snug="time-picker"
      label={label}
      inputId={inputId}
      error={problem}
      disabled={disabled}
      look={look}
      className={className}
      answer={
        <div aria-live="polite">
          {value ? (
            <div className="flex items-center justify-between gap-3">
              <span className="font-medium">{said}</span>
              <span className="flex gap-2">
                <FieldChoice onClick={() => move(-15)}>Earlier</FieldChoice>
                <FieldChoice onClick={() => move(15)}>Later</FieldChoice>
              </span>
            </div>
          ) : text?.trim() ? (
            <span className="text-muted-foreground">
              Not a time yet. “2pm” or “14:30” would work
            </span>
          ) : (
            <div className="flex flex-wrap gap-2">
              {presets.map((time) => (
                <FieldChoice
                  key={time}
                  onClick={() => {
                    setValue(time)
                    setText(sayTime(minutes(time), locale))
                  }}
                >
                  {sayTime(minutes(time), locale)}
                </FieldChoice>
              ))}
            </div>
          )}
        </div>
      }
    >
      <input
        data-motion={motion}
        {...props}
        {...inputProps(inputId, problem, disabled)}
        type="text"
        autoComplete="off"
        placeholder={placeholder}
        value={text ?? said}
        onFocus={() => setFocused(true)}
        onBlur={() => {
          setFocused(false)
          if (value) setText(null)
        }}
        onChange={(event) => {
          // On a page from a server, people can be here before React is.
          setFocused(true)
          setText(event.target.value)
          const time = parseTime(event.target.value)
          setValue(time === null ? "" : toClock(time))
        }}
        className={inputStyle}
      />
      {name && (
        <input type="hidden" disabled={disabled} name={name} value={value} />
      )}
    </FieldBox>
  )
}

export { TimePicker, type TimePickerProps }
