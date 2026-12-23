"use client"

import { SwitchField } from "@/components/snug/switch-field"

export default function Example() {
  return (
    <div className="w-full max-w-md divide-y divide-foreground/7">
      <SwitchField
        label="Weekly summary"
        checkedDescription="Arrives on Mondays at 9 in the morning"
        uncheckedDescription="You won't get one"
        defaultChecked
      />
      <SwitchField
        label="Let people find you"
        checkedDescription="Anyone can open your page"
        uncheckedDescription="Only people with the link can open your page"
      />
    </div>
  )
}
