"use client"

import { DownloadIcon, EllipsisIcon, PlusIcon, SearchIcon } from "lucide-react"

import { Button } from "@/components/snug/button"

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button>
        <PlusIcon data-icon="inline-start" /> New project
      </Button>
      <Button variant="secondary">
        <DownloadIcon data-icon="inline-start" /> Download
      </Button>
      <Button variant="ghost" size="icon" aria-label="Search">
        <SearchIcon />
      </Button>
      <Button variant="secondary" size="icon" aria-label="More">
        <EllipsisIcon />
      </Button>
    </div>
  )
}
