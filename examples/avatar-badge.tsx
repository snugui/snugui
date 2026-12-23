"use client"

import { CheckIcon, CrownIcon } from "lucide-react"

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/snug/avatar"

export default function Example() {
  return (
    <div className="flex items-center gap-5">
      <Avatar size="lg">
        <AvatarImage src="/demo/avatar.svg" alt="Maya Johnson" />
        <AvatarFallback>MJ</AvatarFallback>
        <AvatarBadge
          role="img"
          aria-label="Owner"
          className="-end-0.5 -bottom-0.5 size-5! [&>svg]:size-3!"
        >
          <CrownIcon />
        </AvatarBadge>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>NP</AvatarFallback>
        <AvatarBadge
          role="img"
          aria-label="Checked"
          className="-end-0.5 -bottom-0.5 size-5! bg-foreground text-background [&>svg]:size-3!"
        >
          <CheckIcon strokeWidth={3} />
        </AvatarBadge>
      </Avatar>
    </div>
  )
}
