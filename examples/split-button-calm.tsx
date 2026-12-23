"use client"

import { toast } from "sonner"

import { SplitButton } from "@/components/snug/split-button"

export default function Example() {
  return (
    <SplitButton
      variant="secondary"
      options={[
        {
          id: "csv",
          label: "Download for Excel",
          onRun: () => {
            toast("users.csv")
          },
        },
        {
          id: "pdf",
          label: "Download to print",
          onRun: () => {
            toast("users.pdf")
          },
        },
      ]}
    />
  )
}
