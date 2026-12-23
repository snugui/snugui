"use client"

import { LikeButton } from "@/components/snug/like-button"

export default function Example() {
  return (
    <div className="flex gap-2">
      <LikeButton size="icon" className="px-0" />
      <LikeButton
        size="icon"
        className="px-0"
        variant="secondary"
        defaultLiked
      />
    </div>
  )
}
