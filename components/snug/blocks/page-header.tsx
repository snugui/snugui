"use client"

import * as React from "react"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/snug/breadcrumb"
import { Tabs, TabsCount, TabsList, TabsTrigger } from "@/components/snug/tabs"
import { cn } from "cn"

type PageHeaderProps = Omit<React.ComponentProps<"header">, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
  /** The way here. The page itself comes by itself at the end. */
  path?: { label: string; href: string }[]
  here?: string
  actions?: React.ReactNode
  tabs?: { value: string; label: string; count?: number }[]
  tab?: string
  onTabChange?: (value: string) => void
}

/** The top of any page in your app: where you are, and what you can do. */
export function PageHeader({
  title,
  description,
  path,
  here,
  actions,
  tabs,
  tab,
  onTabChange,
  className,
  ...props
}: PageHeaderProps) {
  return (
    <header
      data-snug="page-header"
      className={cn("w-full", className)}
      {...props}
    >
      {path && (
        <Breadcrumb className="mb-3">
          <BreadcrumbList>
            {path.map((one) => (
              <React.Fragment key={one.href}>
                <BreadcrumbItem>
                  <BreadcrumbLink href={one.href}>{one.label}</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
              </React.Fragment>
            ))}
            <BreadcrumbItem>
              <BreadcrumbPage>{here ?? title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      )}
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <div className="min-w-0">
          <h1 className="text-2xl font-medium tracking-[-0.035em] text-balance">
            {title}
          </h1>
          {description && (
            <p className="mt-0.5 text-sm text-muted-foreground">
              {description}
            </p>
          )}
        </div>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>
      {tabs && (
        <Tabs
          value={tab}
          onValueChange={(next) => onTabChange?.(String(next))}
          className="mt-3"
        >
          <TabsList aria-label="On this page" className="-mx-3">
            {tabs.map((one) => (
              <TabsTrigger key={one.value} value={one.value}>
                {one.label}
                {one.count !== undefined && <TabsCount>{one.count}</TabsCount>}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      )}
    </header>
  )
}
