"use client"

import { CopyIcon, PencilIcon } from "lucide-react"

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/snug/context-menu"

export default function Example() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="grid h-32 w-full max-w-sm place-items-center rounded-2xl bg-foreground/4 text-sm text-muted-foreground select-none">
        Right-click here, or press and hold
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuItem>
          <PencilIcon /> Rename
        </ContextMenuItem>
        <ContextMenuItem>
          <CopyIcon /> Make a copy
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
