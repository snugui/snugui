"use client"

import * as React from "react"
import { ArrowDownIcon, ArrowUpIcon } from "lucide-react"

import { TableHead } from "@/components/snug/table"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

/** A column title you can click to sort. The arrow shows on the sorted one. */
function SortableHead({
  order,
  onSort,
  right = false,
  extra,
  children,
  motion,
  ...props
}: Omit<React.ComponentProps<"th">, "align"> & {
  order?: "up" | "down"
  onSort: () => void
  right?: boolean
  /** Next to the title, like the handle to make a column wider. */
  extra?: React.ReactNode
} & { /** How lively it is. The nearest setting wins. */ motion?: Motion }) {
  const Arrow = order === "down" ? ArrowDownIcon : ArrowUpIcon
  return (
    <TableHead
      aria-sort={
        order ? (order === "up" ? "ascending" : "descending") : undefined
      }
      data-motion={motion}
      {...props}
    >
      <button
        type="button"
        onClick={onSort}
        className={cn(
          "group/sort relative flex h-8 items-center gap-1 rounded-sm transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
          // The whole title cell for a finger, 44 pixels high.
          "pointer-coarse:after:absolute pointer-coarse:after:-inset-x-3 pointer-coarse:after:-inset-y-1.5",
          right && "ms-auto",
          order && "font-medium text-foreground"
        )}
      >
        {children}
        <Arrow
          aria-hidden
          className={cn(
            "size-3 transition-opacity",
            // Right-aligned titles keep the arrow outside, so they still line up.
            // It fits in the space of the cell, or the table would scroll.
            right && "absolute start-full",
            !order &&
              "opacity-0 group-hover/sort:opacity-50 group-focus-visible/sort:opacity-50"
          )}
        />
      </button>
      {extra}
    </TableHead>
  )
}

export { SortableHead }
