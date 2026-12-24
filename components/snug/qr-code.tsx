import * as React from "react"

import { makeQr } from "@/components/snug/lib/qr"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type QrCodeProps = Omit<React.ComponentProps<"svg">, "children"> & {
  /** A link or any text, up to about 200 letters. */
  value: string
  /** Said to screen readers, e.g. "Opens the menu". */
  label: string
}

/** Made right here, so no other service learns what is in it. */
function QrCode({
  value,
  label,
  className,
  motion,
  ...props
}: QrCodeProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const dots = makeQr(value)
  if (!dots)
    return (
      <p
        data-snug="qr-code"
        role="alert"
        className={cn("text-sm text-negative", className)}
      >
        That&apos;s too long for a code
      </p>
    )
  const size = dots.length
  const eye = (x: number, y: number) =>
    (x < 7 && y < 7) || (x >= size - 7 && y < 7) || (x < 7 && y >= size - 7)
  return (
    <svg
      data-snug="qr-code"
      role="img"
      aria-label={label}
      // The white edge scanners need is four dots wide.
      viewBox={`-4 -4 ${size + 8} ${size + 8}`}
      // Phones need dark on light, so it stays like this in dark mode too.
      className={cn("size-44 rounded-2xl bg-white text-black", className)}
      data-motion={motion}
      {...props}
    >
      <path
        fill="currentColor"
        d={dots
          .flatMap((row, y) =>
            row.map((on, x) =>
              on && !eye(x, y)
                ? `M${x + 0.06} ${y + 0.5}a.44.44 0 1 0 .88 0a.44.44 0 1 0-.88 0`
                : ""
            )
          )
          .join("")}
      />
      {[
        [0, 0],
        [size - 7, 0],
        [0, size - 7],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect
            x={x! + 0.5}
            y={y! + 0.5}
            width="6"
            height="6"
            rx="1.6"
            fill="none"
            stroke="currentColor"
          />
          <rect
            x={x! + 2}
            y={y! + 2}
            width="3"
            height="3"
            rx="0.9"
            fill="currentColor"
          />
        </g>
      ))}
    </svg>
  )
}

export { QrCode, type QrCodeProps }
