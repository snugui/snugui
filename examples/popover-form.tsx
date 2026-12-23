"use client"

import { CurrencyInput } from "@/components/snug/currency-input"
import { Button } from "@/components/snug/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/snug/popover"

export default function Example() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="secondary" />}>
        Set a budget
      </PopoverTrigger>
      <PopoverContent className="w-72">
        <CurrencyInput label="Monthly budget" defaultValue={48} />
        <Button className="w-full">Save</Button>
      </PopoverContent>
    </Popover>
  )
}
