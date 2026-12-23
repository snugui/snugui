"use client"

import { FileUpload } from "@/components/snug/file-upload"

export default function Example() {
  return (
    <FileUpload
      className="w-full max-w-md"
      label="Add your logo"
      description="One PNG, up to 1 MB"
      accept="image/png"
      maxFiles={1}
      maxSize={1_000_000}
      upload={async (_, onProgress) => {
        await new Promise((resolve) => setTimeout(resolve, 600))
        onProgress(1)
      }}
    />
  )
}
