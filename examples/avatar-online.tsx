"use client"

import { Avatar, AvatarBadge, AvatarFallback } from "@/components/snug/avatar"

export default function Example() {
  return (
    <Avatar size="lg">
      <AvatarFallback>NP</AvatarFallback>
      <AvatarBadge
        className="bg-(--positive-fill)"
        role="img"
        aria-label="Here now"
      />
    </Avatar>
  )
}
