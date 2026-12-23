"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/snug/avatar"

export default function Example() {
  return (
    <div className="flex items-center gap-4">
      <Avatar shape="square" size="sm">
        <AvatarFallback>FN</AvatarFallback>
      </Avatar>
      <Avatar shape="square">
        <AvatarFallback className="bg-primary text-primary-foreground">
          O
        </AvatarFallback>
      </Avatar>
      <Avatar shape="square" size="lg">
        <AvatarImage src="/demo/vase.svg" alt="Studio Maya" />
        <AvatarFallback>SM</AvatarFallback>
      </Avatar>
    </div>
  )
}
