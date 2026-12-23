"use client"

import { FileUpload } from "@/components/snug/file-upload"

export default function Example() {
  return (
    <FileUpload
      className="w-full max-w-md"
      disabled
      label="Add photos"
      description="You have 10 photos. Take one out first"
      upload={async () => {}}
    />
  )
}
