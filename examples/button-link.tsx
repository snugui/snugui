"use client"

import { Button } from "@/components/snug/button"

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button nativeButton={false} render={<a href="#dashboard" />}>
        Open the dashboard
      </Button>
      <Button variant="link" nativeButton={false} render={<a href="#docs" />}>
        Read the docs
      </Button>
    </div>
  )
}
