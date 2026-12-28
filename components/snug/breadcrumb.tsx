import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "cn"
import { ChevronRightIcon, MoreHorizontalIcon } from "lucide-react"
import type { Motion } from "@/components/snug/lib/motion"

function Breadcrumb({
  className,
  motion,
  ...props
}: React.ComponentProps<"nav"> & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  return (
    <nav
      aria-label="breadcrumb"
      data-snug="breadcrumb"
      className={cn(className)}
      data-motion={motion}
      {...props}
    />
  )
}

function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-snug="breadcrumb-list"
      className={cn(
        // On a touch screen a second line stays clear of the first one.
        "flex flex-wrap items-center gap-2 text-sm wrap-break-word text-muted-foreground pointer-coarse:gap-y-6",
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-snug="breadcrumb-item"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  )
}

function BreadcrumbLink({
  className,
  render,
  ...props
}: useRender.ComponentProps<"a">) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        className: cn(
          "relative -mx-1.5 -my-1 rounded-md px-1.5 py-1 transition-colors outline-none hover:bg-foreground/5 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
          // A finger gets 44 pixels. A short word grows to the sides too, but only
          // up to half of the way to the next one.
          "pointer-coarse:after:absolute pointer-coarse:after:inset-x-[clamp(-9px,calc(50%-1.375rem),0px)] pointer-coarse:after:-inset-y-2",
          className
        ),
      },
      props
    ),
    render,
    state: {
      snug: "breadcrumb-link",
    },
  })
}

function BreadcrumbPage({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-snug="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn("font-medium text-foreground", className)}
      {...props}
    />
  )
}

function BreadcrumbSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-snug="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn("opacity-50 [&>svg]:size-3.5", className)}
      {...props}
    >
      {children ?? <ChevronRightIcon />}
    </li>
  )
}

function BreadcrumbEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-snug="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cn(
        "flex size-5 items-center justify-center [&>svg]:size-4",
        className
      )}
      {...props}
    >
      <MoreHorizontalIcon />
      <span className="sr-only">More</span>
    </span>
  )
}

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
}
