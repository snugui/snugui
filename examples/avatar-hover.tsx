"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/snug/avatar"
import { Button } from "@/components/snug/button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/snug/hover-card"

export default function Example() {
  return (
    <HoverCard>
      <HoverCardTrigger
        href="#maya"
        className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <Avatar>
          <AvatarImage src="/demo/avatar.svg" alt="Maya Johnson" />
          <AvatarFallback>MJ</AvatarFallback>
        </Avatar>
      </HoverCardTrigger>
      <HoverCardContent className="w-72">
        <div className="flex items-start justify-between">
          <Avatar size="lg">
            <AvatarImage src="/demo/avatar.svg" alt="" />
            <AvatarFallback>MJ</AvatarFallback>
          </Avatar>
          <Button size="sm" variant="secondary">
            Write
          </Button>
        </div>
        <p className="mt-3 text-base font-medium tracking-[-0.01em]">
          Maya Johnson
        </p>
        <p className="text-muted-foreground">Designs Orbit, from Lisbon</p>
        <p className="mt-3 text-pretty text-muted-foreground">
          It is 14:20 there. Usually answers in an hour.
        </p>
      </HoverCardContent>
    </HoverCard>
  )
}
