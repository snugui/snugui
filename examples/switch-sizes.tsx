"use client"

import { Switch } from "@/components/snug/switch"

export default function Example() {
  return (
    <div className="flex items-center gap-6">
      <Switch size="sm" aria-label="Small" defaultChecked />
      <Switch aria-label="Normal" defaultChecked />
      <Switch aria-label="Turned off" disabled />
    </div>
  )
}
