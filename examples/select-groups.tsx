"use client"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/snug/select"

const sizes = [
  { value: "s", label: "Small" },
  { value: "m", label: "Medium" },
  { value: "xl", label: "Extra large" },
]

export default function Example() {
  return (
    <Select items={sizes}>
      <SelectTrigger aria-label="Size" className="w-44">
        <SelectValue placeholder="Pick a size" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Here now</SelectLabel>
          <SelectItem value="s">Small</SelectItem>
          <SelectItem value="m">Medium</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Back in July</SelectLabel>
          <SelectItem value="xl" disabled>
            Extra large
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
