import * as React from "react"

type AnyRef<T> = React.Ref<T> | undefined

/** Puts a part in a ref. What comes back takes it out again. */
function fill<T>(ref: AnyRef<T>, part: T) {
  if (typeof ref === "function") {
    const end = ref(part)
    return typeof end === "function" ? end : () => void ref(null)
  }
  if (ref) ref.current = part
  return () => {
    if (ref) ref.current = null
  }
}

/** Two refs for one part: the one a field needs itself, and yours. */
export const useBothRefs = <T>(own: AnyRef<T>, yours: AnyRef<T>) =>
  React.useCallback(
    (part: T | null) => {
      if (!part) return
      const ends = [fill(own, part), fill(yours, part)]
      return () => ends.forEach((end) => end())
    },
    [own, yours]
  )

/**
 * React only does this for inputs and buttons. This one is for the rest: a
 * switch, a slider, a group. It runs so early that a dialog, which moves the
 * focus itself when it opens, sees that someone was first.
 */
export function useAutoFocus(
  ref: React.RefObject<HTMLElement | null>,
  autoFocus = false
) {
  React.useLayoutEffect(() => {
    const part = ref.current
    if (!autoFocus || !part) return
    part.focus()
    if (part.contains(document.activeElement)) return
    // A slider hides its handle until it has been measured.
    const frame = requestAnimationFrame(() => part.focus())
    return () => cancelAnimationFrame(frame)
  }, [ref, autoFocus])
}

/** The best one first. */
const choices = [
  "input:checked",
  ":is(input:not([type=hidden]), textarea, select)",
  "button",
]

/** The picked choice in a group, or the first one that can be pressed. */
const choiceIn = (group: HTMLElement) =>
  choices
    .map((one) => group.querySelector<HTMLElement>(`${one}:enabled`))
    .find((one) => one !== null)

/** Puts the cursor in a field, or in the right choice when it is a group. */
export const focusIn = (part: HTMLElement) =>
  ((part.tabIndex < 0 && choiceIn(part)) || part).focus()

/**
 * For the outer element of a group. It can't hold the cursor itself, so its
 * `focus()` goes to the picked choice, or to the first one that can be pressed.
 */
export function useGroupRef(yours: AnyRef<HTMLElement>, autoFocus?: boolean) {
  const group = React.useRef<HTMLElement>(null)
  const own = React.useCallback((part: HTMLElement | null) => {
    group.current = part
    if (part) part.focus = (options) => choiceIn(part)?.focus(options)
  }, [])
  useAutoFocus(group, autoFocus)
  return useBothRefs(own, yours)
}

/**
 * For the outer element of a slider. It makes its handle by itself, and a new
 * one after a reset of the form, so your `ref` and `id` go on it from here.
 */
export function useHandleRef({
  id,
  ref,
  autoFocus,
}: {
  id?: string
  ref?: React.Ref<HTMLInputElement>
  autoFocus?: boolean
}) {
  const handle = React.useRef<HTMLInputElement>(null)
  useAutoFocus(handle, autoFocus)
  const both = useBothRefs(handle, ref)
  return React.useCallback(
    (slider: HTMLElement | null) => {
      const input = slider?.querySelector("input")
      if (!input) return
      if (id) input.id = id
      return both(input)
    },
    [both, id]
  )
}
