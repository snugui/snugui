"use client"

import { CircleAlertIcon } from "lucide-react"

import { Alert, AlertTitle } from "@/components/snug/alert"

export default function Example() {
  return (
    <Alert variant="destructive" className="w-full max-w-lg">
      <CircleAlertIcon />
      <AlertTitle>You&apos;re offline. Nothing gets lost</AlertTitle>
    </Alert>
  )
}
