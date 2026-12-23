import { Tabs, TabsList, TabsTrigger } from "@/components/snug/tabs"

export default function Example() {
  return (
    <Tabs defaultValue="week">
      <TabsList variant="segmented" aria-label="Period">
        <TabsTrigger value="day">Day</TabsTrigger>
        <TabsTrigger value="week">Week</TabsTrigger>
        <TabsTrigger value="month">Month</TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
