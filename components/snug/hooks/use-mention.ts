import * as React from "react"
import { flushSync } from "react-dom"

type Named = { name: string }

const safe = (name: string) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
/** The whole name, so "@Annabel" isn't "@Ann". */
const whole = (name: string) => `@${safe(name)}(?![\\p{L}\\p{N}])`
/** The longest first, so "@Ann Lee" isn't "@Ann" either. */
const anyOf = (all: Named[]) =>
  all
    .map((one) => one.name)
    .toSorted((one, two) => two.length - one.length)
    .map(whole)
    .join("|")

/** Everyone who is named after an "@", in the order of your list. */
export function findMentioned<Item extends Named>(text: string, all: Item[]) {
  if (!all.length) return []
  const found = new Set(text.match(new RegExp(anyOf(all), "gu")))
  return all.filter((one) => found.has(`@${one.name}`))
}

/**
 * Finds what someone means after an "@" or a "/" in a text, and writes it for
 * them. Give what you get in `field` to the textarea.
 */
export function useMention<Item extends Named>({
  value,
  onChange,
  mentions,
  commands = [],
}: {
  value: string
  onChange: (value: string) => void
  /** After an @, anywhere. */
  mentions: Item[]
  /** After a /, only as the first thing. */
  commands?: Item[]
}) {
  const listId = React.useId()
  const input = React.useRef<HTMLTextAreaElement>(null)
  // Where the cursor is. Nothing when the list was closed.
  const [spot, setSpot] = React.useState<number>()
  const [at, setAt] = React.useState(0)

  const before = spot === undefined ? "" : value.slice(0, spot)
  const command = /^\/([\p{L}\p{N}-]*)$/u.exec(before)?.[1]
  const asked =
    command ?? /(?:^|\s)@([\p{L}\p{N}._-]*(?: \p{L}*)?)$/u.exec(before)?.[1]
  const isCommand = command !== undefined
  const typed = (asked ?? "").toLowerCase()
  const fits = (one: Named) => one.name.toLowerCase().includes(typed)
  // "@e" means Emma before it means june-report.
  const starts = (one: Named) =>
    Number(
      one.name
        .toLowerCase()
        .split(/[\s._-]/)
        .some((word) => word.startsWith(typed))
    )
  const found: Item[] =
    asked === undefined
      ? []
      : (isCommand ? commands.filter(fits) : mentions.filter(fits))
          .toSorted((one, two) => starts(two) - starts(one))
          .slice(0, 6)
  const current = Math.min(at, Math.max(0, found.length - 1))

  /** Puts the whole name in the place of what was typed. */
  const pick = (one: Named) => {
    if (spot === undefined || asked === undefined) return
    const start = spot - asked.length
    // Right away, or the next letters of a fast typer land in the wrong place.
    flushSync(() => {
      onChange(`${value.slice(0, start)}${one.name} ${value.slice(spot)}`)
      setSpot(undefined)
    })
    const end = start + one.name.length + 1
    input.current?.focus()
    input.current?.setSelectionRange(end, end)
  }

  // Every second part is a name, so it can have a color.
  const names = [
    ...commands.map((one) => `^/${safe(one.name)}(?=\\s|$)`),
    ...(mentions.length ? [anyOf(mentions)] : []),
  ]
  const parts = names.length
    ? value.split(new RegExp(`(${names.join("|")})`, "u"))
    : [value]

  return {
    listId,
    found,
    current,
    isCommand,
    parts,
    pick,
    point: setAt,
    close: () => setSpot(undefined),
    mentioned: findMentioned(value, mentions),
    field: {
      ref: input,
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-expanded": found.length > 0,
      "aria-controls": listId,
      "aria-activedescendant": found.length
        ? `${listId}-${current}`
        : undefined,
      onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        onChange(event.target.value)
        setSpot(event.target.selectionStart)
        setAt(0)
      },
      onSelect: (event: React.SyntheticEvent<HTMLTextAreaElement>) =>
        setSpot(event.currentTarget.selectionStart),
      onBlur: () => setSpot(undefined),
      onKeyDown: (event: React.KeyboardEvent) => {
        // In some languages, Enter only picks a word.
        if (!found.length || event.nativeEvent.isComposing) return
        const move = { ArrowDown: 1, ArrowUp: -1 }[event.key]
        if (move) setAt((current + move + found.length) % found.length)
        else if (event.key === "Enter" || event.key === "Tab")
          pick(found[current]!)
        else if (event.key === "Escape") {
          event.stopPropagation()
          setSpot(undefined)
        } else return
        event.preventDefault()
      },
    },
  } as const
}
