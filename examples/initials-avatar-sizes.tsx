"use client"

import { InitialsAvatar } from "@/components/snug/initials-avatar"

export default function Example() {
  return (
    <div className="flex items-center gap-4">
      <InitialsAvatar name="Maya Johnson" className="size-7 text-[10px]" />
      <InitialsAvatar name="Finn Dietrich" />
      <InitialsAvatar name="Emma Davis" className="size-14 text-lg" />
    </div>
  )
}
