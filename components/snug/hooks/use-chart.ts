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

/**
 * Which mark is being read, by pointer or by arrow keys. With `say` it is a
 * slider for screen readers, and every mark is read out in those words.
 */
export function useCursor(
  count: number,
  start = count - 1,
  say?: (index: number) => string
) {
  const [picked, setActive] = React.useState<number | null>(null)
  const active = picked !== null && picked < count ? picked : null
  const now = active ?? Math.max(0, start)

  return {
    active,
    setActive,
    keyboard: {
      // Time runs from left to right on charts, in every language.
      dir: "ltr" as const,
      tabIndex: 0,
      ...(say && {
        role: "slider",
        "aria-valuemin": 1,
        "aria-valuemax": count,
        "aria-valuenow": now + 1,
        "aria-valuetext": say(now),
      }),
      onFocus: (event: React.FocusEvent) => {
        if (event.target.matches(":focus-visible"))
          setActive((old) => old ?? start)
      },
      onBlur: () => setActive(null),
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key === "Escape" && active !== null) {
          // Only lets go of the mark. The dialog around it stays open.
          event.stopPropagation()
          return setActive(null)
        }
        const by = (steps: number) => (active === null ? start : now + steps)
        const leap = Math.max(1, Math.round(count / 10))
        const next = {
          ArrowLeft: by(-1),
          ArrowRight: by(1),
          PageDown: by(-leap),
          PageUp: by(leap),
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

/** Reads evenly spaced values at any place from 0, the start, to 1, the end. */
export function readAt(line: number[], share: number) {
  const at = Math.min(1, Math.max(0, share)) * (line.length - 1)
  const i = Math.floor(at)
  const value = line[i] ?? 0
  return value + ((line[i + 1] ?? value) - value) * (at - i)
}

/** Glides from the old lines to the new ones when the numbers change. */
export function useGlide(
  target: number[][],
  ref: React.RefObject<HTMLElement | null>
) {
  const [shape, setShape] = React.useState(target)
  const latest = React.useRef(target)

  React.useEffect(() => {
    if (latest.current === target) return
    // Two ranges rarely have as many points, so the old line is read again at
    // the places of the new one.
    const from = target.map((line, l) =>
      line.map((_, i) => readAt(latest.current[l]!, i / (line.length - 1)))
    )
    const still =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      ref.current?.closest<HTMLElement>("[data-motion]")?.dataset.motion ===
        "off"
    const length = still ? 0 : 420
    const begin = performance.now()
    let frame = requestAnimationFrame(function step(now) {
      const time = length ? Math.min(1, (now - begin) / length) : 1
      const left = (1 - Math.max(0, time)) ** 3
      latest.current =
        time === 1
          ? target
          : target.map((line, l) =>
              line.map((to, i) => to + (from[l]![i]! - to) * left)
            )
      setShape(latest.current)
      if (time < 1) frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
  }, [target, ref])

  return shape
}
