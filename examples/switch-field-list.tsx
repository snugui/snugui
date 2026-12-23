"use client"

import { SwitchField } from "@/components/snug/switch-field"

export default function Example() {
  return (
    <div className="grid w-full max-w-md gap-1">
      <SwitchField
        label="Public profile"
        checkedDescription="Anyone can see it"
        uncheckedDescription="Only your team can see it"
        defaultChecked
      />
      <SwitchField
        label="Product news"
        checkedDescription="Once a month"
        uncheckedDescription="You get none"
      />
      <SwitchField
        label="Two steps to log in"
        checkedDescription="Safer"
        uncheckedDescription="Ask the owner to turn it on"
        disabled
      />
    </div>
  )
}
