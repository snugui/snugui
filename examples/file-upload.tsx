"use client"

import { FileUpload } from "@/components/snug/file-upload"

export default function Example() {
  return (
    <FileUpload
      className="w-full max-w-md"
      label="Add photos"
      description="Drop them here. PNG or JPG, up to 5 MB"
      accept="image/png,image/jpeg"
      maxSize={5_000_000}
      upload={async (_file, onProgress, signal) => {
        // Send _file to your own server here.
        for (let part = 1; part <= 10 && !signal.aborted; part++) {
          await new Promise((resolve) => setTimeout(resolve, 150))
          onProgress(part / 10)
        }
      }}
    />
  )
}
