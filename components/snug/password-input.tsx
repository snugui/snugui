"use client"

import * as React from "react"
import { EyeIcon, EyeOffIcon } from "lucide-react"

import {
  FieldBox,
  inputProps,
  inputStyle,
  useUnread,
} from "@/components/snug/field-box"
import type { FieldOptions } from "@/components/snug/text-field"
import { useValue } from "@/components/snug/hooks/use-value"
import { judgePassword } from "@/components/snug/lib/password"
import type { Motion } from "@/components/snug/lib/motion"

type PasswordInputProps = FieldOptions & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Turn off when signing in, where advice would only be in the way. */
  showStrength?: boolean
  /** The fewest letters you accept. */
  minLength?: number
}

const colors = [
  "transparent",
  "var(--negative-fill)",
  "var(--warning, var(--chart-3))",
  "var(--positive-fill)",
]

/** Says how safe it is in words, and the one thing that would help. */
function PasswordInput({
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
  showStrength = true,
  minLength = 8,
  placeholder = showStrength ? `At least ${minLength} letters` : undefined,
  motion,
  ...props
}: PasswordInputProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const own = React.useId()
  const inputId = id ?? own
  const [shown, setShown] = React.useState(false)
  const [value, setValue, root] = useValue(
    given,
    defaultValue,
    onValueChange,
    () => setShown(false)
  )
  const { level, title, next } = judgePassword(value, minLength)
  // Nobody can log in with a rule that came later, so only for a new one.
  const short = showStrength && !!value && value.length < minLength
  useUnread(inputId, short ? `At least ${minLength} letters` : undefined)
  const Eye = shown ? EyeOffIcon : EyeIcon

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
        <button
          type="button"
          aria-label="Show password"
          aria-pressed={shown}
          onClick={() => setShown(!shown)}
          className="relative -me-1 grid size-7 place-items-center rounded-lg text-muted-foreground transition-colors outline-none after:absolute after:-inset-2 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Eye className="size-4.5" />
        </button>
      }
      answer={
        showStrength && (
          <div aria-live="polite" className="flex items-center gap-3">
            <svg
              aria-hidden
              viewBox="0 0 20 20"
              fill="none"
              strokeWidth="3"
              className="size-5 shrink-0 -rotate-90"
            >
              <circle
                cx="10"
                cy="10"
                r="8"
                stroke="var(--foreground)"
                strokeOpacity="0.1"
              />
              {level > 0 && (
                <circle
                  cx="10"
                  cy="10"
                  r="8"
                  pathLength="100"
                  stroke={colors[level]}
                  strokeDasharray={`${[0, 33, 66, 100][level]} 200`}
                  strokeLinecap="round"
                  className="transition-[stroke,stroke-dasharray] duration-300 motion-reduce:transition-none"
                />
              )}
            </svg>
            <span>
              {title && <span className="font-medium">{title} </span>}
              <span className="text-muted-foreground">{next}</span>
            </span>
          </div>
        )
      }
    >
      <input
        data-motion={motion}
        {...props}
        {...inputProps(inputId, error, disabled)}
        type={shown ? "text" : "password"}
        autoComplete={showStrength ? "new-password" : "current-password"}
        autoCapitalize="none"
        spellCheck={false}
        placeholder={placeholder}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        className={inputStyle}
      />
    </FieldBox>
  )
}

export { PasswordInput, type PasswordInputProps }
