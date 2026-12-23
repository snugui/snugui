"use client"

import { toast } from "sonner"

import { Bubble, BubbleContent, BubbleGroup } from "@/components/snug/bubble"
import { Button } from "@/components/snug/button"
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/snug/sheet"
import { TextareaField } from "@/components/snug/textarea-field"

export default function Example() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="secondary" />}>
        Open ticket
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>The export is stuck</SheetTitle>
          <SheetDescription>Emma Davis, 2 hours ago</SheetDescription>
        </SheetHeader>
        <SheetBody>
          <BubbleGroup>
            <Bubble variant="secondary">
              <BubbleContent>
                It stays at 90% since this morning. We need the file for a
                meeting at three.
              </BubbleContent>
            </Bubble>
            <Bubble align="end">
              <BubbleContent>
                I found it. One invoice has no date. Give me ten minutes.
              </BubbleContent>
            </Bubble>
          </BubbleGroup>
        </SheetBody>
        <SheetFooter>
          <TextareaField label="Answer" />
          <SheetClose render={<Button />} onClick={() => toast("Sent to Emma")}>
            Send
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
