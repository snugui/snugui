"use client"

import { CopyButton } from "@/components/snug/copy-button"

export default function Example() {
  return (
    <div className="flex items-center gap-4">
      <CopyButton text="npm install orbit">Copy code</CopyButton>
      <CopyButton text="npm install orbit" />
      <CopyButton text="npm install orbit" variant="secondary" size="default">
        Copy link
      </CopyButton>
    </div>
  )
}
