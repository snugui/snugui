import { ChevronRightIcon } from "lucide-react"

import { AvatarStack } from "@/components/snug/avatar-stack"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/snug/item"

export default function Example() {
  return (
    <Item
      variant="outline"
      className="max-w-md"
      render={<a href="#engineering" />}
    >
      <ItemMedia className="translate-y-0! self-center!">
        <AvatarStack people={["Nina Patel", "Emma Davis", "Finn Dietrich"]} />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Engineering</ItemTitle>
        <ItemDescription>3 people, 12 open issues</ItemDescription>
      </ItemContent>
      <ItemActions>
        <ChevronRightIcon className="size-4 text-muted-foreground" />
      </ItemActions>
    </Item>
  )
}
