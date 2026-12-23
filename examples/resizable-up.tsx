"use client"

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/snug/resizable"

export default function Example() {
  return (
    <div className="h-64 w-full max-w-sm overflow-hidden rounded-2xl bg-foreground/4">
      <ResizablePanelGroup orientation="vertical">
        <ResizablePanel defaultSize="60%" minSize="25%">
          <div className="p-5 text-sm font-medium">The editor</div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel minSize="25%">
          <div className="p-5 text-sm text-muted-foreground">The terminal</div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}
