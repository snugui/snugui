"use client"

import * as React from "react"
import { useCommandState } from "cmdk"

import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/snug/command"

type CommandMenuItem = {
  label: string
  icon?: React.ReactNode
  /** In quieter words after the label. */
  description?: string
  /** Shown on the right, e.g. "⌘N". */
  keys?: string
  /** Other words people may look for. */
  also?: string[]
  onSelect: () => void
}

type CommandMenuProps = {
  groups: { name: string; items: CommandMenuItem[] }[]
  open: boolean
  onOpenChange: (open: boolean) => void
  placeholder?: string
  /** Opens with ⌘K or Ctrl K. */
  shortcut?: boolean
}

/** Names count more than descriptions, and the start more than the middle. */
function score(value: string, search: string, also: string[] = []) {
  const [, label = "", place] = value.split("\n")
  // Two that fit just as well stay in the order you gave.
  const rank = (how: number) => how - Number(place) / 1e6
  const wanted = search.trim().toLowerCase()
  const title = label.toLowerCase()
  if (title === wanted) return rank(1)
  if (title.startsWith(wanted)) return rank(0.9)
  if (title.includes(wanted)) return rank(0.8)
  const words = also.map((word) => word.toLowerCase())
  if (words.some((word) => word.startsWith(wanted))) return rank(0.5)
  // The first letters, so "np" finds "New project".
  if (title.replace(/(\S)\S*\s*/g, "$1").startsWith(wanted)) return rank(0.4)
  // Several words in any order, each of them somewhere.
  const all = [title, ...words].join(" ")
  return wanted.split(/\s+/).every((word) => all.includes(word)) ? rank(0.3) : 0
}

/** Says how many there are, to people who can't see the list. */
function Count() {
  const text = useCommandState(({ search, filtered }) =>
    search ? `${filtered.count} found` : ""
  )
  return (
    <span role="status" className="sr-only">
      {text}
    </span>
  )
}

/** Go anywhere and do anything from the keyboard. */
function CommandMenu({
  groups,
  open,
  onOpenChange,
  placeholder = "Where to?",
  shortcut = true,
}: CommandMenuProps) {
  const toggle = React.useEffectEvent(() => onOpenChange(!open))
  React.useEffect(() => {
    if (!shortcut) return
    const listen = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey))
        return
      // Somebody has used it already, like a text editor for a link.
      if (event.defaultPrevented) return
      event.preventDefault()
      toggle()
    }
    document.addEventListener("keydown", listen)
    return () => document.removeEventListener("keydown", listen)
  }, [shortcut])

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Command menu"
      description="Type to find a page or something to do"
    >
      {/* Ctrl and K closes the menu again, and doesn't go one line up. */}
      <Command loop filter={score} vimBindings={false}>
        <CommandInput placeholder={placeholder} />
        <Count />
        <CommandList>
          <CommandEmpty>Nothing by that name</CommandEmpty>
          {groups.map((group) => (
            <CommandGroup key={group.name} heading={group.name}>
              {group.items.map((item, index) => (
                <CommandItem
                  key={index}
                  // The number keeps two with the same name apart.
                  value={`${group.name}\n${item.label}\n${index}`}
                  keywords={item.also}
                  onSelect={() => {
                    onOpenChange(false)
                    item.onSelect()
                  }}
                >
                  {item.icon}
                  <span className="truncate font-medium">{item.label}</span>
                  {item.description && (
                    <span className="truncate text-muted-foreground">
                      {item.description}
                    </span>
                  )}
                  {item.keys && <CommandShortcut>{item.keys}</CommandShortcut>}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </Command>
    </CommandDialog>
  )
}

export { CommandMenu, type CommandMenuItem, type CommandMenuProps }
