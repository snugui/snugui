"use client"

import { CodeTabs } from "@/components/snug/code-tabs"

export default function Example() {
  return (
    <CodeTabs
      className="w-full max-w-lg"
      label="Tool"
      codes={[
        { name: "npm", code: "npm install lucide-react" },
        { name: "pnpm", code: "pnpm add lucide-react" },
        { name: "yarn", code: "yarn add lucide-react" },
        { name: "bun", code: "bun add lucide-react" },
      ]}
    />
  )
}
