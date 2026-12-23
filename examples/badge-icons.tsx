"use client"

import { CheckIcon, ClockIcon, TruckIcon } from "lucide-react"

import { Badge } from "@/components/snug/badge"

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Badge variant="positive">
        <CheckIcon data-icon="inline-start" /> Paid
      </Badge>
      <Badge variant="warning">
        <ClockIcon data-icon="inline-start" /> Due soon
      </Badge>
      <Badge variant="outline">
        <TruckIcon data-icon="inline-start" /> On its way
      </Badge>
    </div>
  )
}
