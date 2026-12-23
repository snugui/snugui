"use client"

import * as React from "react"
import { toast } from "sonner"

import { Button } from "@/components/snug/button"
import { DateRangePicker } from "@/components/snug/date-range-picker"
import { SelectField } from "@/components/snug/select-field"
import { TextField } from "@/components/snug/text-field"

// This can be a server action. Every field with a name is in the data.
async function askForLeave(_: { name?: string }, data: FormData) {
  await new Promise((resolve) => setTimeout(resolve, 600))
  if (!data.get("name")) return { name: "Who is it for?" }
  toast(`${data.get("kind")}, from ${data.get("days.from") ?? "any day"}`)
  return {}
}

export default function Example() {
  const [problems, action, busy] = React.useActionState(askForLeave, {})
  return (
    <form action={action} className="grid w-full max-w-md gap-2">
      <TextField label="Name" name="name" error={problems.name} />
      <SelectField
        label="Kind"
        name="kind"
        defaultValue="Holiday"
        options={["Holiday", "Sick leave", "Moving"].map((label) => ({
          value: label,
          label,
        }))}
      />
      <DateRangePicker label="Days" name="days" />
      <Button type="submit" loading={busy} className="mt-2 justify-self-start">
        Ask for it
      </Button>
    </form>
  )
}
