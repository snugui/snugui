"use client"

import { Marquee } from "@/components/snug/marquee"

export default function Example() {
  return (
    <Marquee back seconds={50} className="w-full max-w-2xl [--gap:0.75rem]">
      {["dashboard", "chat", "workflow", "analytics"].map((name) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={name}
          src={`/demo/${name}.svg`}
          alt={`The ${name}`}
          className="size-40 rounded-2xl object-cover"
        />
      ))}
    </Marquee>
  )
}
