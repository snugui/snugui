"use client"

import { Button } from "@/components/snug/button"
import { InitialsAvatar } from "@/components/snug/initials-avatar"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/snug/item"

export default function Example() {
  return (
    <ItemGroup className="w-full max-w-md">
      {[
        { name: "Emma Davis", note: "Admin, active now" },
        { name: "Nina Patel", note: "Member, active yesterday" },
      ].map((one) => (
        <Item key={one.name} role="listitem" variant="muted">
          <ItemMedia>
            <InitialsAvatar name={one.name} />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{one.name}</ItemTitle>
            <ItemDescription>{one.note}</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button size="sm" variant="secondary">
              Open
            </Button>
          </ItemActions>
        </Item>
      ))}
    </ItemGroup>
  )
}
