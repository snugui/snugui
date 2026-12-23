import * as React from "react"

import { cn } from "cn"

export type SiteLink = { label: string; href: string }

/** The two sizes of titles on a website, so every section fits the next. */
export function SectionTitle({
  as: Tag = "h2",
  large = false,
  className,
  ...props
}: React.ComponentProps<"h2"> & { as?: "h1" | "h2"; large?: boolean }) {
  return (
    <Tag
      className={cn(
        "font-medium text-balance",
        large
          ? "text-[2.75rem] leading-[1] tracking-[-0.055em] md:text-7xl"
          : "text-3xl leading-[1.08] tracking-[-0.04em] md:text-[2.75rem]",
        className
      )}
      {...props}
    />
  )
}

export function SectionText({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-snug="section-text"
      className={cn(
        "text-lg leading-7 text-pretty text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

export const sectionLink =
  "rounded-md text-muted-foreground transition-colors duration-150 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
