"use client"

import { Button } from "@/components/snug/button"
import { Card } from "@/components/snug/card"
import {
  Tabs,
  TabsBar,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/snug/tabs"

export default function Example() {
  return (
    <Tabs defaultValue="open" className="w-full max-w-md">
      <Card className="gap-0 py-0">
        <TabsBar>
          <TabsList>
            <TabsTrigger value="open">Open</TabsTrigger>
            <TabsTrigger value="sent">Solved</TabsTrigger>
          </TabsList>
          <Button size="sm" variant="secondary">
            New
          </Button>
        </TabsBar>
        <TabsContent value="open" className="p-6 text-muted-foreground">
          12 tickets need an answer.
        </TabsContent>
        <TabsContent value="sent" className="p-6 text-muted-foreground">
          Everything from today is solved.
        </TabsContent>
      </Card>
    </Tabs>
  )
}
