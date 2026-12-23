import * as React from "react"

import type { Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"
import { cn } from "cn"

function Card({
  className,
  size = "default",
  look,
  motion,
  ...props
}: React.ComponentProps<"div"> & {
  size?: "default" | "sm"
  look?: Look
  motion?: Motion
}) {
  return (
    <div
      data-snug="card"
      data-look={look}
      data-motion={motion}
      data-size={size}
      className={cn(
        "group/card flex flex-col gap-(--card-spacing) overflow-hidden surface py-(--card-spacing) text-sm text-card-foreground [--card-spacing:--spacing(5)] has-data-[snug=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] data-[size=sm]:has-data-[snug=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-snug="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-(--look-pad,var(--card-spacing)) has-data-[snug=card-action]:grid-cols-[1fr_auto] has-data-[snug=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-snug="card-title"
      className={cn(
        "font-heading text-base leading-snug font-medium group-data-[size=sm]/card:text-sm",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-snug="card-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-snug="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-snug="card-content"
      className={cn("px-(--look-pad,var(--card-spacing))", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-snug="card-footer"
      className={cn(
        "flex items-center border-t border-foreground/7 px-(--look-pad,var(--card-spacing)) py-4",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
