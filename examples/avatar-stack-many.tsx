"use client"

import { AvatarStack } from "@/components/snug/avatar-stack"

export default function Example() {
  return (
    <AvatarStack
      max={4}
      people={[
        "Maya Johnson",
        "Nina Patel",
        "Emma Davis",
        "Finn Dietrich",
        "Hugo Bianchi",
        "Aisha Adler",
        "Diego Fischer",
      ]}
    />
  )
}
