"use client"

import { InfoIcon } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/snug/alert"

export default function Example() {
  return (
    <Alert className="w-full max-w-lg">
      <InfoIcon />
      <AlertTitle>We&apos;re updating on Friday</AlertTitle>
      <AlertDescription>Orbit is read-only from 6 to 7 am.</AlertDescription>
    </Alert>
  )
}
