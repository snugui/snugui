"use client"

import { Button } from "@/components/snug/button"
import { CopyInput } from "@/components/snug/copy-input"
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/snug/drawer"
import { SwitchField } from "@/components/snug/switch-field"

export default function Example() {
  return (
    <Drawer showSwipeHandle>
      <DrawerTrigger render={<Button variant="secondary" />}>
        Share
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Share this dashboard</DrawerTitle>
          <DrawerDescription>Pull it down to close</DrawerDescription>
        </DrawerHeader>
        <DrawerBody className="mx-auto grid w-full max-w-md gap-2 pb-8">
          <CopyInput label="Link" value="orbit.example/s/k7f2q" />
          <SwitchField
            label="Anyone can open it"
            defaultChecked
            checkedDescription="They only need the link."
            uncheckedDescription="Only people in Orbit."
          />
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  )
}
