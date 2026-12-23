"use client"

import { UserPlusIcon } from "lucide-react"

import { Marker, MarkerContent, MarkerIcon } from "@/components/snug/marker"

export default function Example() {
  return (
    <div className="grid w-full max-w-md gap-4">
      <Marker>
        <MarkerIcon>
          <UserPlusIcon />
        </MarkerIcon>
        <MarkerContent>Nina joined</MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerContent>Everything above is from last week</MarkerContent>
      </Marker>
    </div>
  )
}
