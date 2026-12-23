"use client"

import * as React from "react"
import { PanelLeftIcon } from "lucide-react"

import {
  SidebarLinks,
  SidebarUserMenu,
  type NavLink,
  type NavUser,
} from "@/components/snug/blocks/sidebar-nav"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/snug/sidebar"

type SidebarIconsProps = Omit<
  React.ComponentProps<typeof Sidebar>,
  "children"
> & {
  links: NavLink[]
  /** Go to the bottom, away from the daily ones. */
  last?: NavLink[]
  person: NavUser
  activeId?: string
  onNavigate?: (id: string) => void
  onSettings?: () => void
  onSignOut?: () => void
}

/** Only icons, so the page gets the room. One press shows the names. */
export function SidebarIcons({
  links,
  last = [],
  person,
  activeId,
  onNavigate,
  onSettings,
  onSignOut,
  ...props
}: SidebarIconsProps) {
  const { open, isMobile, toggleSidebar } = useSidebar()
  const text = open || isMobile ? "Hide names" : "Show names"
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              aria-expanded={open || isMobile}
              tooltip={text}
              onClick={toggleSidebar}
            >
              <PanelLeftIcon />
              <span>{text}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarLinks
          links={links}
          activeId={activeId}
          onNavigate={onNavigate}
        />
        {last.length > 0 && (
          <SidebarLinks
            links={last}
            activeId={activeId}
            onNavigate={onNavigate}
            className="mt-auto"
          />
        )}
      </SidebarContent>
      <SidebarFooter>
        <SidebarUserMenu
          person={person}
          onSettings={onSettings}
          onSignOut={onSignOut}
        />
      </SidebarFooter>
    </Sidebar>
  )
}
