"use client"

import * as React from "react"
import { DownloadIcon } from "lucide-react"

import { Button } from "@/components/snug/button"
import { SliderField } from "@/components/snug/slider-field"

const kinds = [
  { variant: "default", text: "Uploading" },
  { variant: "secondary", text: "Downloading" },
  { variant: "ghost", text: "Importing" },
  { variant: "destructive", text: "Deleting" },
] as const

export default function Example() {
  const [progress, setProgress] = React.useState(40)
  const busy = { loading: true, progress }
  return (
    <div className="grid w-full max-w-xl gap-8">
      <SliderField
        label="Done"
        value={progress}
        onValueChange={setProgress}
        formatValue={(value) => `${value}%`}
      />
      <div className="flex flex-wrap items-center justify-center gap-3">
        {kinds.map(({ variant, text }) => (
          <Button key={variant} variant={variant} loadingText={text} {...busy}>
            {text}
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button size="lg" loadingText="Publishing" {...busy}>
          Publish
        </Button>
        <Button size="sm" loadingText="Saving" {...busy}>
          Save
        </Button>
        <Button size="xs" variant="secondary" loadingText="Saving" {...busy}>
          Save
        </Button>
        {/* Too small for a number, so it only fills up. */}
        <Button size="icon" variant="secondary" aria-label="Download" {...busy}>
          <DownloadIcon />
        </Button>
      </div>
    </div>
  )
}
