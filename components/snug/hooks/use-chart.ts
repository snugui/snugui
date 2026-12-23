import * as React from "react"

/** The element's width in whole pixels, so marks can sit exactly on the grid. */
export function useWidth() {
  const ref = React.useRef<HTMLDivElement>(null)
  const [width, setWidth] = React.useState(0)
  React.useEffect(() => {
    if (!ref.current) return
    const observer = new ResizeObserver(([entry]) =>
      setWidth(Math.floor(entry!.contentRect.width))
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return [ref, width] as const
}

/** Which mark is being read, by pointer or by arrow keys. */
export function useCursor(count: number, start = count - 1) {
  const [picked, setActive] = React.useState<number | null>(null)
  const active = picked !== null && picked < count ? picked : null

  return {
    active,
    setActive,
    keyboard: {
      // Time runs from left to right on charts, in every language.
      dir: "ltr" as const,
      tabIndex: 0,
      onBlur: () => setActive(null),
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key === "Escape") return setActive(null)
        const next = {
          ArrowLeft: (active ?? start) - (active === null ? 0 : 1),
          ArrowRight: (active ?? start) + (active === null ? 0 : 1),
          Home: 0,
          End: count - 1,
        }[event.key]
        if (next === undefined) return
        event.preventDefault()
        setActive(Math.min(count - 1, Math.max(0, next)))
      },
    },
  }
}

/** Glides from the old shape to the new one when the numbers change. */
export function useGlide(target: number[]) {
  const [shape, setShape] = React.useState(target)
  const latest = React.useRef(target)

  React.useEffect(() => {
    const from = latest.current
    if (from === target) return
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const length = calm || from.length !== target.length ? 0 : 420
    const begin = performance.now()
    let frame = requestAnimationFrame(function step(now) {
      const time = length ? Math.min(1, (now - begin) / length) : 1
      const ease = 1 - (1 - Math.max(0, time)) ** 3
      latest.current =
        time === 1
          ? target
          : target.map((to, i) => from[i]! + (to - from[i]!) * ease)
      setShape(latest.current)
      if (time < 1) frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
  }, [target])

  return shape.length === target.length ? shape : target
}
