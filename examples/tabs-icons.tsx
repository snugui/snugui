"use client"

import { FileTextIcon, ImageIcon, TagIcon } from "lucide-react"

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/snug/tabs"

export default function Example() {
  return (
    <Tabs defaultValue="photo" className="w-full max-w-md">
      <TabsList>
        <TabsTrigger value="photo">
          <ImageIcon /> Images
        </TabsTrigger>
        <TabsTrigger value="text">
          <FileTextIcon /> Text
        </TabsTrigger>
        <TabsTrigger value="price" disabled>
          <TagIcon /> SEO
        </TabsTrigger>
      </TabsList>
      <TabsContent value="photo" className="px-3 pt-5 text-muted-foreground">
        4 images, the first one is the cover.
      </TabsContent>
      <TabsContent value="text" className="px-3 pt-5 text-muted-foreground">
        Two short lines are enough.
      </TabsContent>
    </Tabs>
  )
}
