import * as React from "react"

import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

const hues = [300, 65, 230, 185, 350]

/** The same name always gets the same soft color. */
function hueFor(name: string) {
  const sum = [...name].reduce(
    (all, letter) => (all * 33 + letter.charCodeAt(0)) % 1009,
    7
  )
  return hues[sum % hues.length]
}

/** Stands in for a photo. Hidden from screen readers, as the name is beside it. */
function InitialsAvatar({
  name,
  className,
  style,
  motion,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & { name: string } & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const words = name.trim().split(/\s+/)
  const letters = [words[0], words.length > 1 ? words[words.length - 1] : ""]
  return (
    <span
      data-snug="initials-avatar"
      aria-hidden
      style={{ "--hue": hueFor(name), ...style } as React.CSSProperties}
      className={cn(
        "grid size-9 shrink-0 place-items-center rounded-full bg-[oklch(0.945_0.03_var(--hue))] text-xs font-medium text-[oklch(0.45_0.08_var(--hue))] select-none dark:bg-[oklch(0.34_0.05_var(--hue))] dark:text-[oklch(0.86_0.07_var(--hue))]",
        className
      )}
      data-motion={motion}
      {...props}
    >
      {letters.map((word) => [...word!][0]?.toUpperCase()).join("")}
    </span>
  )
}

export { InitialsAvatar }
