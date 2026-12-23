import * as React from "react"

import { InitialsAvatar } from "@/components/snug/initials-avatar"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type AvatarStackProps = Omit<React.ComponentProps<"span">, "children"> & {
  /** Names, in the order to show them. */
  people: string[]
  /** How many faces to show before counting the rest. */
  max?: number
}

/** A small stack of people. Hidden from screen readers: name them beside it. */
function AvatarStack({
  people,
  max = 4,
  className,
  motion,
  ...props
}: AvatarStackProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  // One more face takes the same room as "+1", so just show the face.
  const shown = people.length <= max + 1 ? people : people.slice(0, max)
  const rest = people.length - shown.length
  const ring =
    "-ms-1.5 size-8 text-[10px] ring-[2.5px] ring-(--look-ground,var(--card)) first:ms-0"
  return (
    <span
      data-snug="avatar-stack"
      aria-hidden
      className={cn("flex", className)}
      data-motion={motion}
      {...props}
    >
      {shown.map((name, index) => (
        <InitialsAvatar key={`${name}-${index}`} name={name} className={ring} />
      ))}
      {rest > 0 && (
        <span
          className={cn(
            "grid shrink-0 place-items-center rounded-full bg-[color-mix(in_oklab,var(--foreground)_8%,var(--background))] font-medium text-muted-foreground tabular-nums",
            ring
          )}
        >
          +{rest}
        </span>
      )}
    </span>
  )
}

export { AvatarStack, type AvatarStackProps }
