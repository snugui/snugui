"use client"

import * as React from "react"
import {
  HouseIcon,
  ChartNoAxesColumnIcon,
  InboxIcon,
  UserRoundIcon,
} from "lucide-react"

import { MobileTabBar } from "@/components/snug/blocks/mobile-tab-bar"

export default function Example() {
  const [at, setAt] = React.useState("inbox")
  return (
    <div className="flex h-120 w-full max-w-80 flex-col overflow-hidden rounded-[2.25rem] bg-foreground/4 shadow-(--shadow-surface)">
      <div className="flex-1" />
      <MobileTabBar
        activeId={at}
        onNavigate={setAt}
        links={[
          { id: "home", label: "Home", icon: <HouseIcon /> },
          { id: "inbox", label: "Inbox", icon: <InboxIcon />, count: 12 },
          { id: "reports", label: "Reports", icon: <ChartNoAxesColumnIcon /> },
          { id: "you", label: "You", icon: <UserRoundIcon /> },
        ]}
      />
    </div>
  )
}
