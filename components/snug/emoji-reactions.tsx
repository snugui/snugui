"use client"

import * as React from "react"
import { SmilePlusIcon } from "lucide-react"

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/snug/popover"
import { AnimatedNumber } from "@/components/snug/animated-number"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type EmojiReaction = {
  emoji: string
  /** Everyone who gave it, you as "You". */
  users: string[]
}

type EmojiReactionsProps = Omit<React.ComponentProps<"div">, "children"> & {
  value: EmojiReaction[]
  /** Adds yours, or takes it back. */
  onReact: (face: string) => void
  options?: { emoji: string; name: string }[]
}

const usual = [
  { emoji: "👍", name: "Yes" },
  { emoji: "❤️", name: "Love it" },
  { emoji: "😂", name: "Funny" },
  { emoji: "🎉", name: "Hooray" },
  { emoji: "👀", name: "Looking" },
  { emoji: "🙏", name: "Thank you" },
]
const names = (who: string[]) =>
  who.length < 4
    ? who.join(", ").replace(/, ([^,]*)$/, " and $1")
    : `${who.slice(0, 2).join(", ")} and ${who.length - 2} more`

/** A quick answer without writing one. Point at it to see who it was. */
function EmojiReactions({
  value,
  onReact,
  options = usual,
  className,
  motion,
  ...props
}: EmojiReactionsProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const [open, setOpen] = React.useState(false)
  const pill =
    "flex h-8 items-center gap-1.5 rounded-full bg-foreground/5 px-2.5 text-sm transition-[background-color,box-shadow] duration-150 outline-none hover:bg-foreground/9 focus-visible:ring-2 focus-visible:ring-ring"
  return (
    <div
      data-snug="emoji-reactions"
      className={cn("flex flex-wrap gap-1.5", className)}
      data-motion={motion}
      {...props}
    >
      {value
        .filter((one) => one.users.length)
        .map((one) => {
          const mine = one.users.includes("You")
          const name = options.find((known) => known.emoji === one.emoji)?.name
          return (
            <button
              key={one.emoji}
              type="button"
              title={names(one.users)}
              aria-pressed={mine}
              onClick={() => onReact(one.emoji)}
              className={cn(
                pill,
                "animate-in duration-200 fade-in-0 zoom-in-90 motion-reduce:animate-none",
                mine &&
                  "bg-foreground/10 font-medium shadow-[inset_0_0_0_1.5px_var(--foreground)]"
              )}
            >
              <span aria-hidden>{one.emoji}</span>
              <AnimatedNumber value={one.users.length} />
              <span className="sr-only">
                , {name ?? one.emoji}, from {names(one.users)}
              </span>
            </button>
          )
        })}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          aria-label="React"
          className={cn(pill, "text-muted-foreground [&_svg]:size-4")}
        >
          <SmilePlusIcon />
        </PopoverTrigger>
        <PopoverContent
          side="top"
          className="w-auto flex-row gap-0.5 rounded-full p-1.5"
        >
          {options.map((one) => (
            <button
              key={one.emoji}
              type="button"
              title={one.name}
              aria-label={one.name}
              onClick={() => {
                onReact(one.emoji)
                setOpen(false)
              }}
              className="grid size-10 place-items-center rounded-full text-xl transition-[background-color,scale] duration-150 outline-none hover:scale-115 hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
            >
              <span aria-hidden>{one.emoji}</span>
            </button>
          ))}
        </PopoverContent>
      </Popover>
    </div>
  )
}

export { EmojiReactions, type EmojiReaction, type EmojiReactionsProps }
