"use client"

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/snug/resizable"

export default function Example() {
  return (
    <div className="h-44 w-full max-w-lg overflow-hidden rounded-2xl bg-foreground/4">
      <ResizablePanelGroup>
        <ResizablePanel defaultSize="35%" minSize="20%">
          <div className="p-5 text-sm font-medium">Files</div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel minSize="30%">
          <div className="p-5 text-sm text-muted-foreground">
            Drag the line to make more room.
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}
