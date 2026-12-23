import type { KeyboardEvent } from "react"

/** Is the page, or this part of it, read from right to left? */
export const isRtl = (element: Element) =>
  getComputedStyle(element).direction === "rtl"

/**
 * The key that was pressed, from the reader's side. In Arabic and Hebrew the
 * left arrow goes on, so there it is called "ArrowRight".
 */
export function readKey(event: KeyboardEvent) {
  const other = { ArrowLeft: "ArrowRight", ArrowRight: "ArrowLeft" }[event.key]
  return other && isRtl(event.currentTarget) ? other : event.key
}
