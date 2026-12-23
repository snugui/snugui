"use client"

import { PageHeader } from "@/components/snug/blocks/page-header"
import { Button } from "@/components/snug/button"

export default function Example() {
  return (
    <PageHeader
      path={[
        { label: "Projects", href: "#projects" },
        { label: "Website", href: "#website" },
      ]}
      here="Deployment 1042"
      title="Deployment 1042"
      description="Live since 9:40, from the main branch"
      actions={<Button>Roll back</Button>}
    />
  )
}
