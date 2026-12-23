"use client"

import { FileTree } from "@/components/snug/file-tree"

export default function Example() {
  return (
    <FileTree
      className="w-full max-w-sm"
      label="Files"
      defaultOpen={["app"]}
      defaultValue="page"
      nodes={[
        {
          id: "app",
          name: "app",
          children: [
            { id: "page", name: "page.tsx", trailing: "2 KB" },
            { id: "layout", name: "layout.tsx", trailing: "1 KB" },
          ],
        },
        {
          id: "lib",
          name: "lib",
          children: [{ id: "db", name: "db.ts", trailing: "3 KB" }],
        },
        { id: "readme", name: "README.md", trailing: "4 KB" },
      ]}
    />
  )
}
