import { Badge } from "@/components/snug/badge"

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Badge>Draft</Badge>
      <Badge variant="positive">Paid</Badge>
      <Badge variant="warning">Due soon</Badge>
      <Badge variant="destructive">Declined</Badge>
      <Badge variant="outline">Archived</Badge>
    </div>
  )
}
