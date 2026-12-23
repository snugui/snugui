"use client"

import { Button } from "@/components/snug/button"
import { ChipGroup } from "@/components/snug/chip-group"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/snug/sheet"

export default function Example() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="secondary" />}>
        Filters
      </SheetTrigger>
      <SheetContent side="bottom">
        <SheetHeader>
          <SheetTitle>Filters</SheetTitle>
          <SheetDescription>Show only what you need</SheetDescription>
        </SheetHeader>
        <div className="px-6 pb-8">
          <ChipGroup
            label="Label"
            options={["Bug", "Design", "Docs", "Urgent"]}
          />
        </div>
      </SheetContent>
    </Sheet>
  )
}
