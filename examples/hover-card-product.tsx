"use client"

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/snug/hover-card"

export default function Example() {
  return (
    <p className="text-center">
      Emma merged{" "}
      <HoverCard>
        <HoverCardTrigger
          render={
            <a
              href="#pr-214"
              className="font-medium underline underline-offset-4"
            />
          }
        >
          new billing page
        </HoverCardTrigger>
        <HoverCardContent className="w-60">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/demo/dashboard.svg"
            alt=""
            className="h-32 w-full rounded-xl object-cover"
          />
          <p className="mt-3 font-medium">New billing page</p>
          <p className="text-muted-foreground">12 files changed, 3 reviews</p>
        </HoverCardContent>
      </HoverCard>{" "}
      yesterday.
    </p>
  )
}
