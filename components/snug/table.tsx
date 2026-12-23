"use client"

import * as React from "react"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

function Table({
  className,
  height,
  onScroll,
  motion,
  ...props
}: React.ComponentProps<"table"> & {
  /** The tallest it gets, like 400. After that it scrolls, and the titles stay. */
  height?: number | string
} & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  return (
    <div
      data-snug="table-container"
      onScroll={onScroll as React.UIEventHandler}
      style={{ maxHeight: height }}
      className={cn(
        "relative w-full overflow-x-auto",
        height !== undefined &&
          "overflow-y-auto overscroll-contain [&_thead_th]:sticky [&_thead_th]:top-0 [&_thead_th]:z-10 [&_thead_th]:bg-(--look-ground,var(--card))"
      )}
    >
      <table
        data-snug="table"
        className={cn("w-full caption-bottom text-sm", className)}
        data-motion={motion}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return <thead data-snug="table-header" className={className} {...props} />
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody data-snug="table-body" className={className} {...props} />
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-snug="table-footer"
      className={cn(
        "border-t bg-foreground/3 font-medium [&>tr]:last:border-b-0",
        className
      )}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-snug="table-row"
      className={cn(
        "group/row [&>td]:transition-colors [&>td]:duration-150 hover:[&>td]:bg-foreground/[0.03] has-[[data-popup-open]]:[&>td]:bg-foreground/[0.03] data-[state=selected]:[&>td]:bg-foreground/5 motion-reduce:[&>td]:transition-none [&>td:first-child]:rounded-s-xl [&>td:last-child]:rounded-e-xl",
        className
      )}
      {...props}
    />
  )
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-snug="table-head"
      className={cn(
        "h-11 px-3 text-start align-middle text-xs font-normal whitespace-nowrap text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-snug="table-cell"
      className={cn("h-12 px-3 py-1 align-middle whitespace-nowrap", className)}
      {...props}
    />
  )
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-snug="table-caption"
      className={cn("mt-4 text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}
