"use client"

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/snug/hover-card"
import { InitialsAvatar } from "@/components/snug/initials-avatar"

export default function Example() {
  return (
    <HoverCard>
      <HoverCardTrigger
        href="#nina"
        className="text-sm font-medium underline decoration-foreground/25 underline-offset-4"
      >
        Nina Patel
      </HoverCardTrigger>
      <HoverCardContent className="w-64">
        <div className="flex items-center gap-3">
          <InitialsAvatar name="Nina Patel" />
          <div>
            <div className="font-medium">Nina Patel</div>
            <div className="text-muted-foreground">Customer since March</div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
