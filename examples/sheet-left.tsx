"use client"

import { MenuIcon } from "lucide-react"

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
      <SheetTrigger
        render={
          <Button variant="secondary" size="icon" aria-label="Open the menu" />
        }
      >
        <MenuIcon />
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Orbit</SheetTitle>
          <SheetDescription>5 people, Pro plan</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  )
}
