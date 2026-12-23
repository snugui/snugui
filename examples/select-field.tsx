"use client"

import { InitialsAvatar } from "@/components/snug/initials-avatar"
import { SelectField } from "@/components/snug/select-field"

const people = [
  { name: "Nina Patel", description: "Free this week" },
  { name: "Carlos Rodriguez", description: "2 things to do" },
  { name: "Emma Davis", description: "Away until Monday" },
]

export default function Example() {
  return (
    <SelectField
      className="w-full max-w-sm"
      label="Who looks after this?"
      placeholder="Pick a person"
      options={people.map((person) => ({
        value: person.name,
        label: person.name,
        description: person.description,
        leading: (
          <InitialsAvatar name={person.name} className="size-7 text-[10px]" />
        ),
      }))}
    />
  )
}
