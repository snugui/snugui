"use client"

import * as React from "react"

import { Checkbox } from "@/components/snug/checkbox"
import { Label } from "@/components/snug/label"

export default function Example() {
  const [on, setOn] = React.useState(["Read"])
  const all = ["Read", "Write", "Delete"]
  return (
    <div className="grid gap-3 text-sm">
      <Label>
        <Checkbox
          checked={on.length === all.length}
          indeterminate={on.length > 0 && on.length < all.length}
          onCheckedChange={(yes) => setOn(yes ? all : [])}
        />{" "}
        All permissions
      </Label>
      {all.map((name) => (
        <Label key={name} className="ms-7">
          <Checkbox
            checked={on.includes(name)}
            onCheckedChange={(yes) =>
              setOn((list) =>
                yes ? [...list, name] : list.filter((one) => one !== name)
              )
            }
          />{" "}
          {name}
        </Label>
      ))}
    </div>
  )
}
