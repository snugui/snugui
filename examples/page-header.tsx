"use client"

import * as React from "react"

import { PageHeader } from "@/components/snug/blocks/page-header"
import { Button } from "@/components/snug/button"

export default function Example() {
  const [tab, setTab] = React.useState("open")
  return (
    <PageHeader
      title="Deployments"
      description="12 running right now"
      tab={tab}
      onTabChange={setTab}
      tabs={[
        { value: "open", label: "Running", count: 12 },
        { value: "sent", label: "Done" },
        { value: "back", label: "Failed", count: 2 },
      ]}
      actions={
        <>
          <Button variant="secondary">Export</Button>
          <Button>New deployment</Button>
        </>
      }
    />
  )
}
