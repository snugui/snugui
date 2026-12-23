import * as React from "react"

import { useBothRefs } from "@/components/snug/hooks/use-focus"

/**
 * Runs when the form around an element is reset. Put what it gives you on the
 * `ref` of that element. Works for a reset button, for `form.reset()`, and
 * after a server action.
 */
export function useFormReset(onReset: () => void) {
  const latest = React.useRef(onReset)
  React.useEffect(() => {
    latest.current = onReset
  })
  return React.useCallback((element: HTMLElement | null) => {
    const form = element?.closest("form")
    if (!form) return
    // The browser clears its own inputs right after this event, so wait.
    const listen = (event: Event) =>
      setTimeout(() => !event.defaultPrevented && latest.current())
    form.addEventListener("reset", listen)
    return () => form.removeEventListener("reset", listen)
  }, [])
}

/**
 * Starts a part over when its form is reset. Give it the number as its key, and
 * the ref. Yours goes in here, so both get the part.
 */
export function useResetKey<Part extends HTMLElement>(yours?: React.Ref<Part>) {
  const [round, setRound] = React.useState(0)
  const own = useFormReset(() => setRound(round + 1))
  return [round, useBothRefs<Part>(own, yours)] as const
}

/**
 * Works both ways: you keep the value, or the component keeps it for you. Put
 * the third thing on the outer element, so a reset of the form reaches it.
 */
export function useValue<T>(
  given: T | undefined,
  first: T,
  onChange?: (value: T) => void,
  /** Clears what else the component remembers, like half typed words. */
  onReset?: () => void,
  /** Also clears it when your code changes the value, and not the person. */
  follow = false
) {
  const [own, setOwn] = React.useState(first)
  // What your code gave last, and what the person said last.
  const [known, setKnown] = React.useState({ given, said: given })
  if (follow && !Object.is(given, known.given)) {
    setKnown({ given, said: given })
    if (!Object.is(given, known.said)) onReset?.()
  }
  const value = given === undefined ? own : given
  const root = useFormReset(() => {
    onReset?.()
    if (given !== undefined) return
    setOwn(first)
    onChange?.(first)
  })
  return [
    value,
    (next: T) => {
      if (follow) setKnown((now) => ({ ...now, said: next }))
      if (given === undefined) setOwn(next)
      onChange?.(next)
    },
    root,
  ] as const
}
