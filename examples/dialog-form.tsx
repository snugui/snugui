"use client"

import { Button } from "@/components/snug/button"
import { DateRangePicker } from "@/components/snug/date-range-picker"
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/snug/dialog"
import { MultiSelect, SelectField } from "@/components/snug/select-field"
import { TextField } from "@/components/snug/text-field"

const pick = (labels: string[]) =>
  labels.map((label) => ({ value: label, label }))

export default function Example() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary" />}>
        New report
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New report</DialogTitle>
          <DialogDescription>
            It arrives by email once it&apos;s ready.
          </DialogDescription>
        </DialogHeader>
        <DialogBody className="grid gap-2">
          <TextField label="Name" defaultValue="Support in June" />
          <SelectField
            label="Send it"
            options={pick(["Once", "Every week", "Every month"])}
            defaultValue="Once"
          />
          <MultiSelect
            label="About"
            placeholder="Everything"
            options={pick([
              "API",
              "Billing",
              "Bugs",
              "Design",
              "Docs",
              "Features",
              "Login",
              "Mobile",
              "Search",
              "Security",
              "Speed",
              "Webhooks",
            ])}
          />
          <DateRangePicker label="Days" />
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
          <DialogClose render={<Button />}>Make it</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
