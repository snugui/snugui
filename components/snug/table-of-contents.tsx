"use client"

import * as React from "react"

import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type TableOfContentsProps = Omit<React.ComponentProps<"nav">, "children"> & {
  title?: string
  /** The ids are the ones on your headings. */
  parts: { id: string; title: string; inside?: boolean }[]
}

/** Where am I in this long text? Follows while you read. */
function TableOfContents({
  title = "On this page",
  parts,
  className,
  motion,
  ...props
}: TableOfContentsProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const [at, setAt] = React.useState(parts[0]?.id)
  const ids = parts.map((part) => part.id).join(" ")
  React.useEffect(() => {
    const heads = ids
      .split(" ")
      .flatMap((id) => document.getElementById(id) ?? [])
    const look = () => {
      // The last heading that went past the upper third is the one you read.
      const passed = heads.filter(
        (head) => head.getBoundingClientRect().top < innerHeight / 3
      )
      const now = passed[passed.length - 1] ?? heads[0]
      if (now) setAt(now.id)
    }
    look()
    addEventListener("scroll", look, { passive: true, capture: true })
    addEventListener("resize", look)
    return () => {
      removeEventListener("scroll", look, { capture: true })
      removeEventListener("resize", look)
    }
  }, [ids])
  return (
    <nav
      data-snug="table-of-contents"
      aria-label={title}
      className={cn("text-sm", className)}
      data-motion={motion}
      {...props}
    >
      <p className="mb-3 font-medium">{title}</p>
      <ul className="border-s border-foreground/8">
        {parts.map((part) => (
          <li key={part.id} className="relative">
            <span
              aria-hidden
              className={cn(
                "absolute inset-y-1 -start-px w-0.5 rounded-full bg-foreground transition-[scale,opacity] duration-300 ease-snug motion-reduce:transition-none",
                part.id !== at && "scale-y-0 opacity-0"
              )}
            />
            <a
              href={`#${part.id}`}
              aria-current={part.id === at ? "location" : undefined}
              className={cn(
                "block rounded-md py-1.5 ps-4 leading-5 text-muted-foreground transition-colors duration-200 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
                part.inside && "ps-7",
                part.id === at && "text-foreground"
              )}
            >
              {part.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export { TableOfContents, type TableOfContentsProps }
