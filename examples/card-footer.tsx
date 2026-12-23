"use client"

import { Button } from "@/components/snug/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/snug/card"

export default function Example() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Archive this project?</CardTitle>
        <CardDescription>
          People can still look, but not change it.
        </CardDescription>
      </CardHeader>
      <CardFooter className="gap-2">
        <Button>Archive it</Button>
        <Button variant="ghost">Not now</Button>
      </CardFooter>
    </Card>
  )
}
