"use client"

import * as React from "react"

import { CodeBlock, CodeBlockContent } from "@/components/snug/code-block"
import { CopyButton } from "@/components/snug/copy-button"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/snug/tabs"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type CodeTabsProps = {
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
  label: string
  /** The same thing, once for each language or tool. */
  codes: { name: string; code: string }[]
  className?: string
}

/** The same code for different people. */
function CodeTabs({ motion, label, codes, className }: CodeTabsProps) {
  const [at, setAt] = React.useState(codes[0]?.name)
  const now = codes.find((one) => one.name === at) ?? codes[0]
  return (
    <Tabs
      data-motion={motion}
      data-snug="code-tabs"
      value={now?.name}
      onValueChange={(next) => setAt(String(next))}
      className={cn("gap-0", className)}
    >
      <CodeBlock className="w-full">
        <div className="flex items-center justify-between gap-3 px-2.5 pt-2.5">
          <TabsList variant="segmented" aria-label={label}>
            {codes.map((one) => (
              <TabsTrigger key={one.name} value={one.name}>
                {one.name}
              </TabsTrigger>
            ))}
          </TabsList>
          {now && <CopyButton text={now.code} />}
        </div>
        {codes.map((one) => (
          <TabsContent key={one.name} value={one.name}>
            <CodeBlockContent>{one.code}</CodeBlockContent>
          </TabsContent>
        ))}
      </CodeBlock>
    </Tabs>
  )
}

export { CodeTabs, type CodeTabsProps }
