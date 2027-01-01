"use client"

import * as React from "react"

import {
  FieldBox,
  FieldChoice,
  inputProps,
  inputStyle,
  useEarlyWords,
  useUnread,
} from "@/components/snug/field-box"
import type { FieldOptions } from "@/components/snug/text-field"
import { useValue } from "@/components/snug/hooks/use-value"
import { parseTime, toClock } from "@/components/snug/lib/parse-time"
import { minutes, sayTime } from "@/components/snug/lib/plan-days"
import { isEnglish } from "@/components/snug/lib/locale"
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
  field,
  fieldSize,
  className,
  id,
  disabled,
  name,
  value: given,
  defaultValue = "",
  onValueChange,
  presets = ["09:00", "12:00", "15:00", "18:00"],
  placeholder,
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
  const [inside, setInside] = React.useState(false)
  const said = value ? sayTime(minutes(value), locale) : ""
  const example = isEnglish(locale) ? "2pm" : sayTime(870, locale)
  const unread =
    !value && text?.trim() ? `Not a time yet. Try “${example}”` : undefined
  useUnread(inputId, unread)
  const problem = error ?? (inside ? undefined : unread)

  const write = (next: string) => {
    const time = parseTime(next, locale)
    // Early words can be from somebody who is in the next field already.
    const here = document.activeElement?.id === inputId
    setInside(here)
    setText(time !== null && !here ? null : next)
    setValue(time === null ? "" : toClock(time))
  }
  useEarlyWords(inputId, write)
  const choose = (time: string) => {
    setValue(time)
    setText(null)
  }
  /** To the next quarter of an hour, one way or the other. */
  const step = (by: 1 | -1) => {
    const quarter = Math[by > 0 ? "floor" : "ceil"](minutes(value) / 15) + by
    choose(toClock((quarter * 15 + 1440) % 1440))
  }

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
      onFocus={() => setInside(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setInside(false)
      }}
      answer={
        <div aria-live="polite">
          {value ? (
            <div className="flex items-center justify-between gap-3">
              <span className="font-medium">{said}</span>
              <span className="flex gap-2">
                <FieldChoice onClick={() => step(-1)}>Earlier</FieldChoice>
                <FieldChoice onClick={() => step(1)}>Later</FieldChoice>
              </span>
            </div>
          ) : unread ? (
            <span className="text-muted-foreground">{unread}</span>
          ) : (
            <div className="flex flex-wrap gap-2">
              {presets.map((time) => (
                <FieldChoice key={time} onClick={() => choose(time)}>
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
        spellCheck={false}
        placeholder={
          placeholder ?? `Try “${isEnglish(locale) ? "half past 2" : example}”`
        }
        value={text ?? said}
        onFocus={(event) => event.currentTarget.select()}
        onBlur={() => {
          if (value) setText(null)
        }}
        onChange={(event) => write(event.target.value)}
        onKeyDown={(event) => {
          const by = ({ ArrowUp: 1, ArrowDown: -1 } as const)[event.key]
          if (!by || !value) return
          event.preventDefault()
          step(by)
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
