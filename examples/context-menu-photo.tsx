"use client"

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/snug/context-menu"

export default function Example() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="block size-56 overflow-hidden rounded-2xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/demo/workflow.svg"
          alt="A diagram of a workflow. Right-click for more"
          className="size-full object-cover"
        />
      </ContextMenuTrigger>
      <ContextMenuContent className="w-44">
        <ContextMenuItem>Make it the cover</ContextMenuItem>
        <ContextMenuItem>Download</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
