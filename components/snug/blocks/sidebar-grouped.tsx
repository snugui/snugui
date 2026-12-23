"use client"

import * as React from "react"
import { SearchIcon } from "lucide-react"

import {
  SidebarLinks,
  SidebarUserMenu,
  type NavGroup,
  type NavUser,
} from "@/components/snug/blocks/sidebar-nav"
import { Kbd } from "@/components/snug/kbd"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/snug/sidebar"

type SidebarGroupedProps = Omit<
  React.ComponentProps<typeof Sidebar>,
  "children"
> & {
  name: string
  groups: NavGroup[]
  person: NavUser
  /** The page people are on. */
  activeId?: string
  onNavigate?: (id: string) => void
  /** Opens your search. The button is left out without it. */
  onSearch?: () => void
  onSettings?: () => void
  onSignOut?: () => void
}

/** The calm one. Search on top, links in groups, and you at the bottom. */
export function SidebarGrouped({
  name,
  groups,
  person,
  activeId,
  onNavigate,
  onSearch,
  onSettings,
  onSignOut,
  ...props
}: SidebarGroupedProps) {
  return (
    <Sidebar {...props}>
      <SidebarHeader className="gap-3 p-4 pb-2">
        <p className="px-1 text-lg font-semibold tracking-[-0.025em]">{name}</p>
        {onSearch && (
          <button
            type="button"
            onClick={onSearch}
            className="flex h-9 items-center gap-2.5 rounded-xl bg-foreground/5 px-3 text-sm text-muted-foreground transition-colors duration-150 outline-none hover:bg-foreground/8 focus-visible:ring-2 focus-visible:ring-ring"
          >
            <SearchIcon className="size-4" />
            <span className="flex-1 text-start">Search</span>
            <Kbd>⌘K</Kbd>
          </button>
        )}
      </SidebarHeader>
      <SidebarContent className="gap-3 px-1.5 py-1">
        {groups.map((group, index) => (
          <SidebarLinks
            key={group.name ?? index}
            {...group}
            activeId={activeId}
            onNavigate={onNavigate}
          />
        ))}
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
