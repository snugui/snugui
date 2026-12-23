"use client"

import * as React from "react"
import {
  CalendarIcon,
  HouseIcon,
  LifeBuoyIcon,
  ChartNoAxesColumnIcon,
  InboxIcon,
} from "lucide-react"

import { SidebarIcons } from "@/components/snug/blocks/sidebar-icons"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/snug/sidebar"

export default function Example() {
  const [at, setAt] = React.useState("home")
  return (
    <SidebarProvider defaultOpen={false}>
      <SidebarIcons
        activeId={at}
        onNavigate={setAt}
        person={{ name: "Maya Johnson", description: "maya@example.com" }}
        links={[
          { id: "home", label: "Home", icon: <HouseIcon /> },
          { id: "inbox", label: "Inbox", icon: <InboxIcon />, count: 12 },
          { id: "plans", label: "Calendar", icon: <CalendarIcon /> },
          { id: "reports", label: "Reports", icon: <ChartNoAxesColumnIcon /> },
        ]}
        last={[{ id: "help", label: "Help", icon: <LifeBuoyIcon /> }]}
      />
      <SidebarInset className="p-3">
        <SidebarTrigger className="md:hidden" />
      </SidebarInset>
    </SidebarProvider>
  )
}
