"use client"

import { toast } from "sonner"

import { LikeButton } from "@/components/snug/like-button"

export default function Example() {
  return (
    <LikeButton
      others={12}
      variant="secondary"
      onLike={async () => {
        await new Promise((resolve) => setTimeout(resolve, 900))
        toast("You're offline. Try again later")
        throw new Error()
      }}
    />
  )
}
