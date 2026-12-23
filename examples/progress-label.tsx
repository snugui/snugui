"use client"

import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/snug/progress"

export default function Example() {
  return (
    <Progress className="w-full max-w-xs" value={42}>
      <ProgressLabel>Sending 12 photos</ProgressLabel>
      <ProgressValue />
    </Progress>
  )
}
