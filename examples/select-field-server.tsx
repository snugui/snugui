"use client"

import { MultiSelect, SelectField } from "@/components/snug/select-field"

const first = ["Emma", "Nina", "Finn", "Carlos", "Maya", "Aisha", "Hugo"]
const last = ["Adler", "Bianchi", "Costa", "Davis", "Evans", "Fischer"]
const people = first.flatMap((one) =>
  last.map((two) => ({ value: `${one}-${two}`, label: `${one} ${two}` }))
)

/** Your own server goes here. It sends the first few that fit. */
async function findPeople(text: string, signal: AbortSignal) {
  await new Promise((resolve) => setTimeout(resolve, 400))
  signal.throwIfAborted()
  return people
    .filter((one) => one.label.toLowerCase().includes(text.toLowerCase()))
    .slice(0, 20)
}

export default function Example() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <SelectField
        label="Owner"
        loadOptions={findPeople}
        // Picked before, so its name is known without asking.
        options={[{ value: "Nina-Costa", label: "Nina Costa" }]}
        defaultValue="Nina-Costa"
      />
      <MultiSelect
        label="Followers"
        placeholder="Nobody yet"
        loadOptions={findPeople}
      />
    </div>
  )
}
