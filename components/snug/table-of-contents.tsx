"use client"

import * as React from "react"

import { cn } from "cn"
import { Link } from "@/components/snug/link"
import type { Motion } from "@/components/snug/lib/motion"

type TableOfContentsProps = Omit<React.ComponentProps<"nav">, "children"> & {
  title?: string
  /** The ids are the ones on your headings. */
  parts: { id: string; title: string; inside?: boolean }[]
}

/** What scrolls the text, a box around it or the whole page. */
function boxAround(head: Element) {
  let box = head.parentElement
  while (
    box &&
    (box.scrollHeight <= box.clientHeight ||
      !/auto|scroll/.test(getComputedStyle(box).overflowY))
  )
    box = box.parentElement
  return box ?? document.documentElement
}

/** The heading people are reading under. */
function headingAt(heads: HTMLElement[]) {
  const [first, last] = [heads[0], heads[heads.length - 1]]
  if (!first || !last) return
  const box = boxAround(first)
  const page = box === document.documentElement
  const topOf = (one: Element) => one.getBoundingClientRect().top
  // The last heading that went past the upper third is the one you read.
  let line = (page ? 0 : topOf(box)) + box.clientHeight / 3
  // The end of a text never gets up there. So on the last stretch the line
  // comes down to meet it, and every short part at the end has its turn.
  const left = box.scrollHeight - box.clientHeight - box.scrollTop
  if (box.scrollTop > 0)
    line = Math.max(line, topOf(last) - 2 * Math.max(0, left - 1))
  return heads.findLast((head) => topOf(head) <= line) ?? first
}

/** What people do to scroll on by themselves, and the end of a jump. */
const letsGo = ["wheel", "touchmove", "pointerdown", "keydown", "scrollend"]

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
  // The line you press stays marked, wherever the jump can take you.
  const pressed = React.useRef(false)
  const ids = parts.map((part) => part.id).join(" ")
  React.useEffect(() => {
    const heads = ids
      .split(" ")
      .flatMap((id) => document.getElementById(id) ?? [])
    const look = () => {
      const now = pressed.current ? undefined : headingAt(heads)
      if (now) setAt(now.id)
    }
    const follow = (event: Event) => {
      // A menu or some code that scrolls by itself says nothing about the text.
      const box = event.target
      if (box instanceof Node && heads[0] && !box.contains(heads[0])) return
      look()
    }
    const go = () => {
      pressed.current = false
    }
    const quiet = { passive: true, capture: true }
    look()
    addEventListener("scroll", follow, quiet)
    addEventListener("resize", look)
    letsGo.forEach((name) => addEventListener(name, go, quiet))
    return () => {
      removeEventListener("scroll", follow, quiet)
      removeEventListener("resize", look)
      letsGo.forEach((name) => removeEventListener(name, go, quiet))
    }
  }, [ids])
  const press = (event: React.MouseEvent, id: string) => {
    // That opens a new tab, and nothing moves here.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    pressed.current = true
    setAt(id)
    // The keyboard goes on from the heading, not from the list.
    const head = document.getElementById(id)
    if (!head) return
    if (head.tabIndex < 0) head.tabIndex = -1
    head.focus({ preventScroll: true })
  }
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
            <Link
              href={`#${part.id}`}
              onClick={(event) => press(event, part.id)}
              aria-current={part.id === at ? "location" : undefined}
              className={cn(
                "block rounded-md py-1.5 ps-4 leading-5 text-muted-foreground transition-colors duration-200 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
                part.inside && "ps-7",
                part.id === at && "text-foreground"
              )}
            >
              {part.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export { TableOfContents, type TableOfContentsProps }
