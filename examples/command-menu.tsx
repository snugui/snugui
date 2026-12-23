"use client"

import * as React from "react"
import { HouseIcon, PlusIcon, SettingsIcon, UsersIcon } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/snug/button"
import { CommandMenu } from "@/components/snug/command-menu"
import { Kbd } from "@/components/snug/kbd"

export default function Example() {
  const [open, setOpen] = React.useState(false)
  const go = (name: string) => () => toast(`${name} would open`)
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Where to? <Kbd>⌘K</Kbd>
      </Button>
      <CommandMenu
        open={open}
        onOpenChange={setOpen}
        groups={[
          {
            name: "Go to",
            items: [
              { label: "Home", icon: <HouseIcon />, onSelect: go("Home") },
              {
                label: "Customers",
                icon: <UsersIcon />,
                also: ["people"],
                onSelect: go("Customers"),
              },
              {
                label: "Settings",
                icon: <SettingsIcon />,
                keys: "⌘,",
                onSelect: go("Settings"),
              },
            ],
          },
          {
            name: "Do",
            items: [
              {
                label: "New project",
                icon: <PlusIcon />,
                keys: "⌘N",
                onSelect: go("New project"),
              },
            ],
          },
        ]}
      />
    </>
  )
}
