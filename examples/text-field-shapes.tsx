"use client"

import { DatePicker } from "@/components/snug/date-picker"
import { PasswordInput } from "@/components/snug/password-input"
import { SelectField } from "@/components/snug/select-field"
import { TextField } from "@/components/snug/text-field"
import { fieldShapes } from "@/components/snug/lib/look"

const plans = [
  { value: "free", label: "Free" },
  { value: "team", label: "Team" },
]

/** Put data-field on your html tag, and the whole app has that shape. */
export default function Example() {
  return (
    <div className="grid w-full max-w-4xl gap-x-10 gap-y-12 md:grid-cols-2">
      {fieldShapes.map((shape) => (
        <section key={shape} data-field={shape} className="grid content-start gap-4">
          <h3 className="text-sm text-muted-foreground capitalize">{shape}</h3>
          <TextField label="Name" defaultValue="Maya Lind" />
          <TextField label="Email" placeholder="you@home.com" />
          <SelectField label="Plan" options={plans} />
          <DatePicker label="Start" defaultValue="2027-02-12" />
          <PasswordInput label="Password" />
        </section>
      ))}
    </div>
  )
}
