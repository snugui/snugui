"use client"

import { ClockIcon } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/snug/alert"

export default function Example() {
  return (
    <Alert variant="warning" className="w-full max-w-lg">
      <ClockIcon />
      <AlertTitle>92% of your storage is used</AlertTitle>
      <AlertDescription>
        At this speed it&apos;s full on Thursday.
      </AlertDescription>
    </Alert>
  )
}
