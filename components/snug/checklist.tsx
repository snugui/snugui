"use client"

import * as React from "react"

import { Checkbox } from "@/components/snug/checkbox"
import { ProgressRing } from "@/components/snug/progress-ring"
import { useBothRefs, useGroupRef } from "@/components/snug/hooks/use-focus"
import { useValue } from "@/components/snug/hooks/use-value"
import type { Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"
import { cn } from "cn"

type ChecklistItem = {
  value: string
  label: string
  description?: string
  disabled?: boolean
}

type ChecklistProps = {
  label: string
  items: ChecklistItem[]
  /** The ones that are done. */
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  /** Said once everything is ticked. */
  allDone?: string
  /** A form gets everything that is done under this name. */
  name?: string
  disabled?: boolean
  /** Goes on the whole list, e.g. for a link to it. */
  id?: string
  /** The whole list. `focus()` leads to what is ticked, or to the first. */
  ref?: React.Ref<HTMLElement>
  /** Focuses the same one as soon as the list shows up, also in a dialog. */
  autoFocus?: boolean
  look?: Look
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
  className?: string
}

/** Things to do. Done ones step back, so the next one is easy to see. */
function Checklist({
  label,
  items,
  value: given,
  defaultValue = [],
  onValueChange,
  allDone = "All done",
  name,
  disabled,
  id,
  ref,
  autoFocus,
  look,
  motion,
  className,
}: ChecklistProps) {
  const own = React.useId()
  const [value, setValue, root] = useValue(given, defaultValue, onValueChange)
  // Without a name it isn't part of a form, so a reset leaves it alone.
  const both = useBothRefs(name ? root : undefined, ref)
  const group = useGroupRef(both, autoFocus)
  const done = items.filter((item) => value.includes(item.value)).length
  const next = items.find((item) => !value.includes(item.value))
  return (
    <div
      ref={group}
      id={id}
      data-snug="checklist"
      data-look={look}
      data-motion={motion}
      role="group"
      aria-labelledby={`${own}-label`}
      className={cn("surface px-(--look-pad,1.25rem) pt-5 pb-3", className)}
    >
      <div className="mb-3 flex items-center justify-between gap-4">
        <div>
          <div id={`${own}-label`} className="font-medium tracking-[-0.01em]">
            {label}
          </div>
          <div aria-live="polite" className="text-sm text-muted-foreground">
            {next ? `${done} of ${items.length} done` : allDone}
          </div>
        </div>
        <ProgressRing label={label} value={done} max={items.length} />
      </div>
      <ul>
        {items.map((item) => {
          const ticked = value.includes(item.value)
          const itemId = `${own}-${item.value}`
          return (
            <li
              key={item.value}
              className="relative -mx-2.5 flex items-start gap-3.5 rounded-xl px-2.5 py-2.5 transition-colors duration-150 hover:bg-foreground/4"
            >
              <Checkbox
                id={itemId}
                name={name}
                value={name && item.value}
                checked={ticked}
                disabled={disabled || item.disabled}
                aria-describedby={
                  item.description && item === next
                    ? `${itemId}-note`
                    : undefined
                }
                onCheckedChange={(checked) =>
                  setValue(
                    checked
                      ? [...value, item.value]
                      : value.filter((one) => one !== item.value)
                  )
                }
              />
              <div className="min-w-0 flex-1 text-[15px] leading-5">
                <label
                  htmlFor={itemId}
                  className={cn(
                    "transition-colors duration-300 after:absolute after:inset-0",
                    ticked && "text-muted-foreground"
                  )}
                >
                  <span
                    className={cn(
                      "bg-linear-to-r from-current to-current bg-[length:0%_1px] bg-[position:0_55%] bg-no-repeat transition-[background-size] duration-300 ease-out motion-reduce:transition-none rtl:bg-[position:100%_55%]",
                      ticked && "bg-[length:100%_1px]"
                    )}
                  >
                    {item.label}
                  </span>
                </label>
                {/* Only the next one explains itself. */}
                {item.description && item === next && (
                  <p
                    id={`${itemId}-note`}
                    className="mt-0.5 text-sm text-muted-foreground"
                  >
                    {item.description}
                  </p>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export { Checklist, type ChecklistItem, type ChecklistProps }
