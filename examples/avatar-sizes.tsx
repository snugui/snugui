"use client"

import { Avatar, AvatarFallback } from "@/components/snug/avatar"

export default function Example() {
  return (
    <div className="flex items-center gap-4">
      <Avatar size="sm">
        <AvatarFallback>EM</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>EM</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>EM</AvatarFallback>
      </Avatar>
    </div>
  )
}
