"use client"

import {
  HouseIcon,
  InboxIcon,
  MenuIcon,
  SettingsIcon,
  UsersIcon,
} from "lucide-react"

import { Button } from "@/components/snug/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/snug/sheet"

const links = [
  { name: "Home", icon: HouseIcon },
  { name: "Inbox", icon: InboxIcon },
  { name: "Customers", icon: UsersIcon },
  { name: "Settings", icon: SettingsIcon },
]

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
        <nav aria-label="Orbit" className="grid gap-0.5 px-3">
          {links.map(({ name, icon: Icon }) => (
            <SheetClose
              key={name}
              nativeButton={false}
              render={<a href={`#${name.toLowerCase()}`} />}
              className="flex h-11 items-center gap-3 rounded-xl px-3 font-medium outline-none hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Icon className="size-4 text-muted-foreground" />
              {name}
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
