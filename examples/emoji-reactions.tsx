"use client"

import * as React from "react"

import {
  type EmojiReaction,
  EmojiReactions,
} from "@/components/snug/emoji-reactions"

export default function Example() {
  const [value, setValue] = React.useState<EmojiReaction[]>([
    { emoji: "❤️", users: ["Emma", "Nina", "You"] },
    { emoji: "🎉", users: ["Finn"] },
  ])
  return (
    <EmojiReactions
      value={value}
      onReact={(emoji) =>
        setValue((all) => {
          const one = all.find((known) => known.emoji === emoji)
          if (!one) return [...all, { emoji, users: ["You"] }]
          const users = one.users.includes("You")
            ? one.users.filter((name) => name !== "You")
            : [...one.users, "You"]
          return all.map((known) =>
            known.emoji === emoji ? { emoji, users } : known
          )
        })
      }
    />
  )
}
