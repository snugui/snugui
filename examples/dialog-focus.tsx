"use client"

import { Button } from "@/components/snug/button"
import { DatePicker } from "@/components/snug/date-picker"
import {
  Dialog,
  DialogClose,
  DialogContent,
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
        Plan the update
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            <label htmlFor="send-on">When does it go out?</label>
          </DialogTitle>
        </DialogHeader>
        <div className="grid gap-2">
          {/* Filled in already, so people start at the day. */}
          <TextField label="Subject" defaultValue="What we made in June" />
          <DatePicker id="send-on" autoFocus label="Day" today="2026-06-16" />
        </div>
        <DialogFooter>
          <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
          <DialogClose render={<Button />}>Plan it</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
