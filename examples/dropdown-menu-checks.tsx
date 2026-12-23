"use client"

import * as React from "react"

import { Button } from "@/components/snug/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/snug/dropdown-menu"

export default function Example() {
  const [shown, setShown] = React.useState(["Plan"])
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="secondary" />}>
        Show
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        {["Plan", "Company", "Last seen"].map((name) => (
          <DropdownMenuCheckboxItem
            key={name}
            checked={shown.includes(name)}
            onCheckedChange={(on) =>
              setShown((all) =>
                on ? [...all, name] : all.filter((one) => one !== name)
              )
            }
          >
            {name}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
