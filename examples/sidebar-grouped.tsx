"use client"

import * as React from "react"
import {
  CreditCardIcon,
  HouseIcon,
  InboxIcon,
  ChartNoAxesColumnIcon,
  UserRoundIcon,
  UsersIcon,
} from "lucide-react"
import { toast } from "sonner"

import { SidebarGrouped } from "@/components/snug/blocks/sidebar-grouped"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/snug/sidebar"

export default function Example() {
  const [at, setAt] = React.useState("inbox")
  return (
    <SidebarProvider>
      <SidebarGrouped
        name="Orbit"
        activeId={at}
        onNavigate={setAt}
        onSearch={() => toast("Your search opens")}
        person={{ name: "Maya Johnson", description: "maya@example.com" }}
        groups={[
          {
            links: [
              { id: "home", label: "Home", icon: <HouseIcon /> },
              {
                id: "inbox",
                label: "Inbox",
                icon: <InboxIcon />,
                count: 12,
              },
              { id: "people", label: "Customers", icon: <UserRoundIcon /> },
              {
                id: "reports",
                label: "Reports",
                icon: <ChartNoAxesColumnIcon />,
              },
            ],
          },
          {
            name: "Workspace",
            links: [
              { id: "team", label: "Team", icon: <UsersIcon /> },
              { id: "money", label: "Billing", icon: <CreditCardIcon /> },
            ],
          },
        ]}
      />
      <SidebarInset className="p-3">
        <SidebarTrigger />
      </SidebarInset>
    </SidebarProvider>
  )
}
