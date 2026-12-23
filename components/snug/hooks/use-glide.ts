import * as React from "react"

import { isLively } from "@/components/snug/lib/motion"

/**
 * Lets the rows of a list glide to their new place when the order changes, so
 * people see what went where. Give each row a data-glide with its own id.
 */
export function useGlide<T extends HTMLElement>() {
  const box = React.useRef<T>(null)
  const places = React.useRef(new Map<string, number>())
  React.useLayoutEffect(() => {
    const list = box.current
    if (!list) return
    const top = list.getBoundingClientRect().top
    const next = new Map<string, number>()
    const lively = isLively(list)
    for (const row of list.querySelectorAll<HTMLElement>("[data-glide]")) {
      const id = row.dataset.glide!
      // Without the moves that are still running, or it would jump.
      row.getAnimations().forEach((one) => one.id === "glide" && one.cancel())
      const now = row.getBoundingClientRect().top - top
      next.set(id, now)
      const before = places.current.get(id)
      if (!lively || !places.current.size || before === now) continue
      const move = row.animate(
        before === undefined
          ? [{ opacity: 0, transform: "scale(0.98)" }, {}]
          : [{ transform: `translateY(${before - now}px)` }, {}],
        { duration: 320, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      )
      move.id = "glide"
    }
    places.current = next
  })
  return box
}
