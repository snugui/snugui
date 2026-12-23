"use client"

import * as React from "react"
import { ArrowUpIcon } from "lucide-react"

import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type ScrollToTopProps = Omit<React.ComponentProps<"button">, "children"> & {
  /** Scrolls this instead of the page. */
  of?: React.RefObject<HTMLElement | null>
}

/** Back to the top. The ring shows how much you've read. */
function ScrollToTop({
  of,
  className,
  motion,
  ...props
}: ScrollToTopProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const [part, setPart] = React.useState(0)
  React.useEffect(() => {
    const box = of?.current ?? document.documentElement
    const from = of?.current ?? window
    const look = () =>
      setPart(box.scrollTop / Math.max(1, box.scrollHeight - box.clientHeight))
    look()
    from.addEventListener("scroll", look, { passive: true })
    return () => from.removeEventListener("scroll", look)
  }, [of])
  const shown = part > 0.08
  return (
    <button
      type="button"
      data-snug="scroll-to-top"
      aria-label="Back to the top"
      inert={!shown}
      onClick={() =>
        (of?.current ?? window).scrollTo({
          top: 0,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
        })
      }
      className={cn(
        "relative grid size-11 place-items-center rounded-full lifted transition-[opacity,translate] duration-300 ease-snug outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
        !shown && "translate-y-3 opacity-0",
        className
      )}
      data-motion={motion}
      {...props}
    >
      <svg
        aria-hidden
        viewBox="0 0 44 44"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        className="absolute inset-0 -rotate-90"
      >
        <circle
          cx="22"
          cy="22"
          r="20"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset={1 - Math.min(1, part)}
          className="stroke-foreground"
        />
      </svg>
      <ArrowUpIcon className="size-4.5" />
    </button>
  )
}

export { ScrollToTop, type ScrollToTopProps }
