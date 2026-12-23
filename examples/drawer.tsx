"use client"

import { Button } from "@/components/snug/button"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/snug/drawer"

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
        <div className="h-32" />
      </DrawerContent>
    </Drawer>
  )
}
