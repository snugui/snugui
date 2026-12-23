"use client"

import { AspectRatio } from "@/components/snug/aspect-ratio"

export default function Example() {
  return (
    <AspectRatio
      ratio={21 / 9}
      className="w-full max-w-lg overflow-hidden rounded-2xl"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/demo/analytics.svg"
        alt="A chart of active users"
        className="size-full object-cover"
      />
    </AspectRatio>
  )
}
