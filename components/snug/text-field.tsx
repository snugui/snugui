"use client"

import * as React from "react"

import {
  FieldBox,
  inputProps,
  inputStyle,
  type FieldBoxProps,
} from "@/components/snug/field-box"

/** What every field accepts, beside its own value. */
export type FieldOptions = Pick<
  FieldBoxProps,
  "label" | "error" | "look" | "field" | "fieldSize" | "motion" | "className"
> & {
  name?: string
  disabled?: boolean
  required?: boolean
  placeholder?: string
  /** Goes on what takes the focus, for a label of your own. */
  id?: string
  /** What takes the focus. `ref.current.focus()` puts the cursor there. */
  ref?: React.Ref<HTMLInputElement>
  /** Takes the focus as soon as it shows up, also in a dialog. */
  autoFocus?: boolean
}

type TextFieldProps = Omit<React.ComponentProps<"input">, "size"> &
  FieldOptions &
  Pick<FieldBoxProps, "trailing" | "answer"> & {
    /** Only the text, for when you don't need the event. */
    onValueChange?: (value: string) => void
  }

/** The simple one, for a name, an email or anything else. */
function TextField({
  label,
  error,
  trailing,
  answer,
  look,
  field,
  fieldSize,
  motion,
  className,
  id,
  disabled,
  onChange,
  onValueChange,
  ...props
}: TextFieldProps) {
  const own = React.useId()
  const inputId = id ?? own
  const joined = inputProps(inputId, error, disabled)
  joined["aria-describedby"] =
    [props["aria-describedby"], joined["aria-describedby"]]
      .filter(Boolean)
      .join(" ") || undefined
  return (
    <FieldBox
      label={label}
      inputId={inputId}
      required={props.required}
      error={error}
      disabled={disabled}
      trailing={trailing}
      answer={answer}
      look={look}
      field={field}
      fieldSize={fieldSize}
      motion={motion}
      className={className}
    >
      <input
        // Says "nothing in here yet" to the floating label.
        placeholder=" "
        {...props}
        {...joined}
        onChange={(event) => {
          onChange?.(event)
          onValueChange?.(event.target.value)
        }}
        className={inputStyle}
      />
    </FieldBox>
  )
}

export { TextField, type TextFieldProps }
