import {
  Tabs,
  TabsContent,
  TabsCount,
  TabsList,
  TabsTrigger,
} from "@/components/snug/tabs"

export default function Example() {
  return (
    <Tabs defaultValue="inbox" className="w-full max-w-md">
      <TabsList variant="line">
        <TabsTrigger value="inbox">
          Open <TabsCount>12</TabsCount>
        </TabsTrigger>
        <TabsTrigger value="waiting">
          Waiting <TabsCount>2</TabsCount>
        </TabsTrigger>
        <TabsTrigger value="solved">Solved</TabsTrigger>
      </TabsList>
      <TabsContent value="inbox" className="px-3 pt-5 text-muted-foreground">
        12 tickets need an answer from you.
      </TabsContent>
      <TabsContent value="waiting" className="px-3 pt-5 text-muted-foreground">
        2 tickets wait for the customer.
      </TabsContent>
      <TabsContent value="solved" className="px-3 pt-5 text-muted-foreground">
        320 tickets were solved this month.
      </TabsContent>
    </Tabs>
  )
}
