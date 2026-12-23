"use client"

import { Button } from "@/components/snug/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/snug/dialog"
import { TextField } from "@/components/snug/text-field"

export default function Example() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary" />}>
        Invite someone
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Invite someone</DialogTitle>
          <DialogDescription>
            They can see projects, but not your billing.
          </DialogDescription>
        </DialogHeader>
        <TextField label="Email" type="email" placeholder="name@home.com" />
        <DialogFooter>
          <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
          <DialogClose render={<Button />}>Send invite</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
