"use client"

import { InitialsAvatar } from "@/components/snug/initials-avatar"
import { MultiSelect } from "@/components/snug/select-field"

const people = [
  { name: "Nina Patel", description: "Product" },
  { name: "Carlos Rodriguez", description: "Support" },
  { name: "Emma Davis", description: "Support" },
  { name: "Finn Dietrich", description: "Engineering" },
  { name: "Aisha Adler", description: "Away until Monday" },
]

export default function Example() {
  return (
    <MultiSelect
      className="w-full max-w-sm"
      label="Who reviews this?"
      placeholder="Pick up to 2 people"
      max={2}
      options={people.map((person) => ({
        value: person.name,
        label: person.name,
        description: person.description,
        leading: (
          <InitialsAvatar
            aria-hidden
            name={person.name}
            className="size-7 text-[10px]"
          />
        ),
      }))}
    />
  )
}
