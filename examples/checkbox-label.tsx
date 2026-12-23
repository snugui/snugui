"use client"

import { Checkbox } from "@/components/snug/checkbox"
import { Label } from "@/components/snug/label"

export default function Example() {
  return (
    <div className="grid gap-3 text-sm">
      <Label>
        <Checkbox defaultChecked /> Send me product news once a month
      </Label>
      <Label>
        <Checkbox /> Remember me on this device
      </Label>
      <Label>
        <Checkbox disabled /> Log in with SSO (Team plan)
      </Label>
    </div>
  )
}
