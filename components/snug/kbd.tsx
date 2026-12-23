"use client"

import * as React from "react"
import { cn } from "cn"

import type { Motion } from "@/components/snug/lib/motion"

const signs: Record<string, string> = {
  "⌘": "meta",
  "⌃": "control",
  "⇧": "shift",
  "⌥": "alt",
  "↵": "enter",
  "↑": "arrowup",
  "↓": "arrowdown",
  "←": "arrowleft",
  "→": "arrowright",
  esc: "escape",
  ctrl: "control",
  space: " ",
}

// One listener for all keys on the page, however many there are.
const caps = new Map<HTMLElement, string[]>()
const listen = (event: KeyboardEvent) => {
  for (const [cap, keys] of caps)
    if (keys.includes(event.key.toLowerCase()))
      cap.toggleAttribute("data-down", event.type === "keydown")
}
// The Mac never tells when a letter comes up while ⌘ is still held.
const release = (event?: Event) => {
  if (event instanceof KeyboardEvent && event.key !== "Meta") return
  for (const cap of caps.keys()) cap.removeAttribute("data-down")
}

/** A key. It goes down on the screen when you press the real one. */
function Kbd({
  className,
  children,
  motion,
  ...props
}: React.ComponentProps<"kbd"> & {
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
}) {
  const own = React.useRef<HTMLElement>(null)
  React.useEffect(() => {
    const cap = own.current
    if (!cap) return
    const keys = [...(cap.textContent ?? "").matchAll(/[⌘⌃⇧⌥]|[^⌘⌃⇧⌥]+/g)].map(
      ([key]) => signs[key.toLowerCase()] ?? key.toLowerCase()
    )
    if (!caps.size) {
      addEventListener("keydown", listen, true)
      addEventListener("keyup", listen, true)
      addEventListener("keyup", release, true)
      addEventListener("blur", release)
    }
    caps.set(cap, keys)
    return () => {
      caps.delete(cap)
      if (caps.size) return
      removeEventListener("keydown", listen, true)
      removeEventListener("keyup", listen, true)
      removeEventListener("keyup", release, true)
      removeEventListener("blur", release)
    }
  }, [children])
  return (
    <kbd
      ref={own}
      data-snug="kbd"
      data-motion={motion}
      className={cn(
        "pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-[6px] bg-foreground/7 px-1.5 font-sans text-xs font-medium text-foreground/75 select-none in-data-[snug=tooltip-content]:bg-primary-foreground/18 in-data-[snug=tooltip-content]:text-primary-foreground [&_svg:not([class*='size-'])]:size-3",
        className
      )}
      {...props}
    >
      {children}
    </kbd>
  )
}

function KbdGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <kbd
      data-snug="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  )
}

export { Kbd, KbdGroup }
