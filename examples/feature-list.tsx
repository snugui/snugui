"use client"

import { ZapIcon, LockIcon, PlugIcon, CodeIcon } from "lucide-react"

import { FeatureList } from "@/components/snug/blocks/feature-list"

export default function Example() {
  return (
    <FeatureList
      title="The small things matter too"
      lines={[
        {
          title: "Fast everywhere",
          text: "Pages open in under a second, on any phone.",
          icon: <ZapIcon />,
        },
        {
          title: "Private by default",
          text: "Encrypted, and never used to train AI.",
          icon: <LockIcon />,
        },
        {
          title: "Works with your tools",
          text: "Slack, GitHub, Linear and 40 more.",
          icon: <PlugIcon />,
        },
        {
          title: "An API for all of it",
          text: "If you can press it, you can script it.",
          icon: <CodeIcon />,
        },
      ]}
    />
  )
}
