"use client"

import * as React from "react"

import { RequiredMark } from "@/components/snug/field-box"
import { Switch } from "@/components/snug/switch"
import { useAutoFocus, useBothRefs } from "@/components/snug/hooks/use-focus"
import { useValue } from "@/components/snug/hooks/use-value"
import type { Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"
import { cn } from "cn"

type SwitchFieldProps = {
  label: string
  /** What happens while it is on. */
  checkedDescription: React.ReactNode
  /** What happens while it is off. */
  uncheckedDescription: React.ReactNode
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  /** More choices that only matter while it is on. */
  children?: React.ReactNode
  name?: string
  disabled?: boolean
  /** It has to be on before a form can be sent. */
  required?: boolean
  /** Goes on what takes the focus, for a label of your own. */
  id?: string
  /** The switch itself. `ref.current.focus()` goes there. */
  ref?: React.Ref<HTMLElement>
  /** Takes the focus as soon as it shows up, also in a dialog. */
  autoFocus?: boolean
  look?: Look
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
  className?: string
}

/** On or off, with a sentence that says what that means for you. */
function SwitchField({
  label,
  checkedDescription,
  uncheckedDescription,
  checked: given,
  defaultChecked = false,
  onCheckedChange,
  children,
  name,
  disabled,
  required,
  id,
  ref,
  autoFocus,
  look,
  motion,
  className,
  "aria-invalid": invalid,
}: SwitchFieldProps & Pick<React.ComponentProps<"span">, "aria-invalid">) {
  const own = React.useId()
  const inputId = id ?? own
  const part = React.useRef<HTMLElement>(null)
  const both = useBothRefs(part, ref)
  useAutoFocus(part, autoFocus)
  const [checked, setChecked, root] = useValue(
    given,
    defaultChecked,
    onCheckedChange
  )
  return (
    <div
      ref={root}
      data-snug="switch-field"
      data-look={look}
      data-motion={motion}
      className={className}
    >
      <div className="relative flex items-center gap-6 py-4">
        <div className="min-w-0 flex-1">
          <label
            htmlFor={inputId}
            className={cn(
              "text-[15px] leading-5 font-medium tracking-[-0.01em] after:absolute after:inset-0",
              disabled && "text-muted-foreground"
            )}
          >
            {label}
          </label>
          {required && <RequiredMark />}
          {/* Both sentences keep their place, so the row never changes height. */}
          <div id={`${inputId}-note`} className="mt-0.5 grid text-sm leading-5">
            {[checkedDescription, uncheckedDescription].map((words, index) => {
              const shown = (index === 0) === checked
              return (
                <span
                  key={index}
                  aria-hidden={!shown}
                  className={cn(
                    "col-start-1 row-start-1 text-muted-foreground transition-[opacity,translate] duration-200 ease-out motion-reduce:transition-none",
                    !shown && "opacity-0",
                    !shown && (index === 0 ? "translate-y-1" : "-translate-y-1")
                  )}
                >
                  {words}
                </span>
              )
            })}
          </div>
        </div>
        <Switch
          ref={both}
          id={inputId}
          name={name}
          checked={checked}
          onCheckedChange={(next) => setChecked(next)}
          disabled={disabled}
          required={required}
          aria-invalid={invalid}
          aria-describedby={`${inputId}-note`}
        />
      </div>
      {children && (
        <div
          className={cn(
            "invisible grid grid-rows-[0fr] transition-[grid-template-rows,visibility] duration-300 ease-snug motion-reduce:transition-none",
            checked && "visible grid-rows-[1fr]"
          )}
        >
          <div className="-mx-1 min-h-0 overflow-hidden px-1">
            <div className="pt-1 pb-5">{children}</div>
          </div>
        </div>
      )}
    </div>
  )
}

export { SwitchField, type SwitchFieldProps }
