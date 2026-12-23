"use client"

import { Button } from "@/components/snug/button"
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
        Open ticket
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Ticket 1042</SheetTitle>
          <SheetDescription>Emma Davis, opened 2 hours ago</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  )
}
