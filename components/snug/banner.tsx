"use client"

import * as React from "react"
import { XIcon } from "lucide-react"

import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type BannerProps = Omit<React.ComponentProps<"div">, "children"> & {
  children: React.ReactNode
  /** A short link at the end. */
  action?: React.ReactNode
  tone?: "calm" | "strong" | "bad"
  /** Shows a cross. Remember the answer, so nobody sees it twice. */
  onClose?: () => void
}

/** One line on top of the whole page. Only for things everyone must know. */
function Banner({
  children,
  action,
  tone = "calm",
  onClose,
  className,
  motion,
  ...props
}: BannerProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  return (
    <div
      data-snug="banner"
      role={tone === "bad" ? "alert" : "region"}
      aria-label={tone === "bad" ? undefined : "News"}
      className={cn(
        "relative flex min-h-11 w-full items-center justify-center gap-x-3 px-12 py-2.5 text-center text-sm text-pretty [&_a]:font-medium [&_a]:whitespace-nowrap [&_a]:underline [&_a]:underline-offset-4",
        tone === "calm" && "bg-foreground/5",
        tone === "strong" && "bg-primary text-primary-foreground",
        tone === "bad" &&
          "bg-[color-mix(in_oklab,var(--negative-fill)_14%,var(--background))] text-negative",
        className
      )}
      data-motion={motion}
      {...props}
    >
      <p>
        {children} {action}
      </p>
      {onClose && (
        <button
          type="button"
          aria-label="Close this message"
          onClick={onClose}
          className="absolute end-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg opacity-70 transition-opacity duration-150 outline-none hover:opacity-100 focus-visible:ring-2 focus-visible:ring-current [&_svg]:size-4"
        >
          <XIcon />
        </button>
      )}
    </div>
  )
}

export { Banner, type BannerProps }
