"use client"

import { FileTree } from "@/components/snug/file-tree"

export default function Example() {
  return (
    <FileTree
      className="w-full max-w-xs"
      label="Files"
      defaultOpen={["src"]}
      defaultValue="app"
      nodes={[
        {
          id: "src",
          name: "app",
          children: [
            { id: "app", name: "page.tsx", trailing: "2 KB" },
            { id: "layout", name: "layout.tsx", trailing: "1.4 KB" },
          ],
        },
        {
          id: "lib",
          name: "lib",
          children: [{ id: "db", name: "db.ts" }],
        },
        { id: "readme", name: "README.md" },
      ]}
    />
  )
}
