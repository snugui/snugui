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

export default function Example() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary" />}>
        Read the policy
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>How we handle your data</DialogTitle>
          <DialogDescription>
            The short version: it&apos;s yours, and we never sell it.
          </DialogDescription>
        </DialogHeader>
        <div
          tabIndex={0}
          className="-mx-1 grid max-h-52 gap-3 overflow-y-auto px-1 text-sm leading-6 outline-none"
        >
          <p>We keep what you put into Orbit, and nothing else about you.</p>
          <p>
            Everything is encrypted, on the way and where it is stored. Only two
            people here can open the servers, and each visit is logged.
          </p>
          <p>
            You can download all of it at any time, in a format other tools can
            read.
          </p>
          <p>
            When you delete something, it is gone from our backups after 30
            days.
          </p>
          <p>
            We never train AI on your data. If that ever changes, we ask you
            first.
          </p>
        </div>
        <DialogFooter>
          <DialogClose render={<Button />}>Got it</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
