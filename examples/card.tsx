import { Button } from "@/components/snug/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/snug/card"

export default function Example() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Orbit</CardTitle>
        <CardDescription>5 people, Pro plan</CardDescription>
        <CardAction>
          <Button variant="secondary" size="sm">
            Edit
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="leading-6">
        Support software for teams that like to answer fast.
      </CardContent>
    </Card>
  )
}
