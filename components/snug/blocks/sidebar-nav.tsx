"use client"

import * as React from "react"
import { Link } from "@/components/snug/link"
import { ChevronsUpDownIcon, LogOutIcon, SettingsIcon } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/snug/dropdown-menu"
import { InitialsAvatar } from "@/components/snug/initials-avatar"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/snug/sidebar"
import { cn } from "cn"

export type NavLink = {
  id: string
  label: string
  icon?: React.ReactNode
  /** How many are waiting. */
  count?: number
  /** A link when given, a button when not. */
  href?: string
}

export type NavGroup = { name?: string; links: NavLink[] }

export type NavUser = {
  name: string
  description?: string
  /** Where the settings are. */
  href?: string
}

/** Tells which link is on, and closes the menu on a phone after a press. */
export function SidebarLinks({
  name,
  links,
  activeId,
  onNavigate,
  className,
}: NavGroup & {
  activeId?: string
  onNavigate?: (id: string) => void
  className?: string
}) {
  const { setOpenMobile } = useSidebar()
  return (
    <SidebarGroup className={className}>
      {name && <SidebarGroupLabel>{name}</SidebarGroupLabel>}
      <SidebarGroupContent>
        <SidebarMenu>
          {links.map((link) => (
            <SidebarMenuItem key={link.id}>
              <SidebarMenuButton
                isActive={activeId === link.id}
                aria-current={activeId === link.id ? "page" : undefined}
                tooltip={link.icon ? link.label : undefined}
                className={cn(link.count && "pe-10")}
                render={link.href ? <Link href={link.href} /> : undefined}
                onClick={() => {
                  onNavigate?.(link.id)
                  setOpenMobile(false)
                }}
              >
                {link.icon}
                <span>{link.label}</span>
              </SidebarMenuButton>
              {!!link.count && (
                <SidebarMenuBadge className="end-2 font-normal text-muted-foreground">
                  {link.count > 99 ? "99+" : link.count}
                </SidebarMenuBadge>
              )}
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}

/** Who you are, with the way to your settings and out. */
export function SidebarUserMenu({
  person,
  onSettings,
  onSignOut,
}: {
  person: NavUser
  /** When the settings have no address of their own, e.g. a dialog. */
  onSettings?: () => void
  onSignOut?: () => void
}) {
  const { setOpenMobile } = useSidebar()
  const settings = (
    <>
      <SettingsIcon /> Settings
    </>
  )
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger render={<SidebarMenuButton size="lg" />}>
            <InitialsAvatar
              aria-hidden
              name={person.name}
              className="size-8 text-[11px]"
            />
            <span className="min-w-0 flex-1 leading-5">
              <span className="block truncate font-medium">{person.name}</span>
              {person.description && (
                <span className="block truncate text-muted-foreground">
                  {person.description}
                </span>
              )}
            </span>
            <ChevronsUpDownIcon className="text-muted-foreground" />
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="start" className="w-56">
            {person.href ? (
              <DropdownMenuItem
                render={<Link href={person.href} />}
                onClick={() => setOpenMobile(false)}
              >
                {settings}
              </DropdownMenuItem>
            ) : (
              onSettings && (
                <DropdownMenuItem onClick={onSettings}>
                  {settings}
                </DropdownMenuItem>
              )
            )}
            {onSignOut && (
              <>
                {(person.href || onSettings) && <DropdownMenuSeparator />}
                <DropdownMenuItem onClick={onSignOut}>
                  <LogOutIcon /> Log out
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
