"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/snug/select"

const orders = [
  { value: "new", label: "Newest first" },
  { value: "old", label: "Oldest first" },
]

export default function Example() {
  return (
    <Select items={orders} defaultValue="new">
      <SelectTrigger size="sm" aria-label="Order">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {orders.map((one) => (
          <SelectItem key={one.value} value={one.value}>
            {one.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
