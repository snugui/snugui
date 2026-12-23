"use client"

import { Label } from "@/components/snug/label"
import { RadioGroup, RadioGroupItem } from "@/components/snug/radio-group"

export default function Example() {
  return (
    <RadioGroup
      defaultValue="wait"
      aria-label="When a build fails"
      className="w-full max-w-sm"
    >
      {[
        {
          value: "wait",
          label: "Stop everything",
          note: "Nothing goes live until it is fixed",
        },
        {
          value: "split",
          label: "Skip and go on",
          note: "The rest goes live, and you get a message",
        },
      ].map((one) => (
        <Label key={one.value} className="items-start">
          <RadioGroupItem value={one.value} />
          <span className="-mt-0.5 leading-5">
            <span className="block">{one.label}</span>
            <span className="block font-normal text-muted-foreground">
              {one.note}
            </span>
          </span>
        </Label>
      ))}
    </RadioGroup>
  )
}
