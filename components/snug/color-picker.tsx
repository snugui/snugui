"use client"

import * as React from "react"

import { FieldFrame } from "@/components/snug/field-box"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/snug/popover"
import type { FieldOptions } from "@/components/snug/text-field"
import { useBothRefs } from "@/components/snug/hooks/use-focus"
import { useValue } from "@/components/snug/hooks/use-value"
import {
  contrast,
  hexToHsv,
  hsvToHex,
  parseHex,
  type Hsv,
} from "@/components/snug/lib/color"
import { cn } from "cn"

type ColorPickerProps = Omit<
  FieldOptions,
  "placeholder" | "required" | "ref"
> & {
  /** What takes the focus. `ref.current.focus()` puts the cursor there. */
  ref?: React.Ref<HTMLButtonElement>
  /** Like "#a9794c". */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Your own colors, one press away. */
  presets?: string[]
}

const clamp = (value: number, most = 1) => Math.min(most, Math.max(0, value))
const handle =
  "pointer-events-none absolute size-5 -translate-1/2 rounded-full border-[3px] border-white shadow-[0_0_0_1px_rgb(0_0_0/0.18),0_2px_6px_rgb(0_0_0/0.3)]"

/** Any color, and whether people can read words on it. */
function ColorPicker({
  label,
  error,
  look,
  field,
  fieldSize,
  className,
  id,
  ref,
  autoFocus,
  disabled,
  name,
  value: given,
  defaultValue = "#a9794c",
  onValueChange,
  presets = [],
}: ColorPickerProps) {
  const [text, setText] = React.useState<string>()
  const [value, setValue, root] = useValue(
    given,
    defaultValue,
    onValueChange,
    () => setText(undefined)
  )
  const both = useBothRefs(root, ref)
  // Nothing picked is not the same as black.
  const real = parseHex(value)
  const hex = real ?? "#000000"
  // Grey and black have no hue of their own, so remember the last one.
  const [kept, setKept] = React.useState<Hsv>(() => hexToHsv(hex))
  const hsv = hsvToHex(kept) === hex ? kept : hexToHsv(hex)
  const change = (part: Partial<Hsv>) => {
    const next = { ...hsv, ...part }
    setKept(next)
    setText(undefined)
    setValue(hsvToHex(next))
  }
  const onWhite = contrast(hex, "#ffffff")
  const onBlack = contrast(hex, "#000000")
  const words = onWhite >= 4.5 || onWhite > onBlack ? "#ffffff" : "#000000"

  const shade = (event: React.PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    change({
      s: clamp((event.clientX - box.left) / box.width),
      v: 1 - clamp((event.clientY - box.top) / box.height),
    })
  }
  const hue = (event: React.PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    change({ h: clamp((event.clientX - box.left) / box.width) * 359.9 })
  }
  const drag = (act: (event: React.PointerEvent<HTMLDivElement>) => void) => ({
    onPointerDown: (event: React.PointerEvent<HTMLDivElement>) => {
      event.currentTarget.setPointerCapture(event.pointerId)
      act(event)
    },
    onPointerMove: (event: React.PointerEvent<HTMLDivElement>) => {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) act(event)
    },
  })

  const frame = React.useRef<HTMLSpanElement>(null)
  return (
    <Popover onOpenChange={() => setText(undefined)}>
      <PopoverTrigger
        ref={both}
        id={id}
        autoFocus={autoFocus}
        data-snug="color-picker"
        data-box="box"
        data-look={look}
        data-field={field}
        data-field-size={fieldSize}
        data-invalid={error ? "" : undefined}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        className={cn(
          "relative isolate flex w-full cursor-(--cursor) items-center gap-3 rounded-[18px] well py-3 ps-5 pe-3.5 text-start transition-[background-color,box-shadow] duration-200 ease-out outline-none not-data-popup-open:hover:bg-foreground/7 focus-visible:lifted disabled:pointer-events-none disabled:opacity-50 data-popup-open:lifted motion-reduce:transition-none",
          className
        )}
      >
        <FieldFrame ref={frame} />
        <span data-box="words" className="min-w-0 flex-1">
          <span
            data-box="name"
            className={cn(
              "mb-0.5 block text-xs leading-4",
              error ? "text-negative" : "text-muted-foreground"
            )}
          >
            {error && <span className="sr-only">{label}: </span>}
            {error ?? label}
          </span>
          <span
            className={cn(
              "block h-7 text-base/7 tabular-nums",
              real
                ? "font-medium tracking-[-0.01em] uppercase"
                : "text-muted-foreground"
            )}
          >
            {real ?? "Pick one"}
          </span>
        </span>
        <span
          aria-hidden
          data-box="side"
          style={{ backgroundColor: real ?? undefined }}
          className="size-11 rounded-xl shadow-[inset_0_0_0_1px_rgb(0_0_0/0.08)] dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)]"
        />
        {name && (
          <input
            type="hidden"
            disabled={disabled}
            name={name}
            value={real ?? ""}
          />
        )}
      </PopoverTrigger>
      <PopoverContent
        anchor={frame}
        align="start"
        sideOffset={8}
        className="w-72 gap-3.5 p-3.5"
      >
        <div
          role="slider"
          dir="ltr"
          tabIndex={0}
          aria-label="Shade"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(hsv.v * 100)}
          aria-valuetext={`${Math.round(hsv.v * 100)}% light, ${Math.round(hsv.s * 100)}% strong`}
          {...drag(shade)}
          onKeyDown={(event) => {
            const by = event.shiftKey ? 0.1 : 0.02
            const steps: Record<string, Partial<Hsv>> = {
              ArrowRight: { s: clamp(hsv.s + by) },
              ArrowLeft: { s: clamp(hsv.s - by) },
              ArrowUp: { v: clamp(hsv.v + by) },
              ArrowDown: { v: clamp(hsv.v - by) },
            }
            if (!steps[event.key]) return
            event.preventDefault()
            change(steps[event.key]!)
          }}
          style={{
            backgroundImage: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, hsl(${hsv.h} 100% 50%))`,
          }}
          className="relative h-40 touch-none rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-popover"
        >
          <span
            style={{
              left: `${hsv.s * 100}%`,
              top: `${(1 - hsv.v) * 100}%`,
              backgroundColor: hex,
            }}
            className={handle}
          />
        </div>
        <div
          role="slider"
          dir="ltr"
          tabIndex={0}
          aria-label="Color"
          aria-valuemin={0}
          aria-valuemax={359}
          aria-valuenow={Math.round(hsv.h)}
          {...drag(hue)}
          onKeyDown={(event) => {
            const by =
              { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[
                event.key
              ] ?? 0
            if (!by) return
            event.preventDefault()
            change({ h: (hsv.h + by * (event.shiftKey ? 15 : 3) + 360) % 360 })
          }}
          className="relative h-3 touch-none rounded-full bg-[linear-gradient(to_right,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)] outline-none after:absolute after:inset-x-0 after:-inset-y-2 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-popover"
        >
          <span
            style={{
              left: `${(hsv.h / 360) * 100}%`,
              backgroundColor: `hsl(${hsv.h} 100% 50%)`,
            }}
            className={cn(handle, "top-1/2")}
          />
        </div>
        <div className="flex items-center gap-2">
          <input
            aria-label="Color code"
            dir="ltr"
            value={text ?? hex}
            spellCheck={false}
            onChange={(event) => {
              setText(event.target.value)
              const next = parseHex(event.target.value)
              if (next) {
                setKept(hexToHsv(next))
                setValue(next)
              }
            }}
            onBlur={() => setText(undefined)}
            className="h-9 w-24 rounded-[10px] well px-3 text-sm uppercase tabular-nums outline-none focus-visible:lifted"
          />
          <div className="flex flex-1 justify-end gap-1.5">
            {presets.slice(0, 5).map((color) => (
              <button
                key={color}
                type="button"
                aria-label={color}
                onClick={() => {
                  const next = parseHex(color)
                  if (!next) return
                  setKept(hexToHsv(next))
                  setText(undefined)
                  setValue(next)
                }}
                style={{ backgroundColor: color }}
                className="size-6 rounded-full shadow-[inset_0_0_0_1px_rgb(0_0_0/0.1)] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-popover"
              />
            ))}
          </div>
        </div>
        <p
          aria-live="polite"
          style={{ backgroundColor: hex, color: words }}
          className="rounded-xl px-3.5 py-2.5 text-sm font-medium"
        >
          {Math.max(onWhite, onBlack) >= 4.5
            ? `${words === "#ffffff" ? "White" : "Black"} words are easy to read`
            : "Words are hard to read here"}
        </p>
      </PopoverContent>
    </Popover>
  )
}

export { ColorPicker, type ColorPickerProps }
