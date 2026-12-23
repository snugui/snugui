"use client"

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/snug/card"

export default function Example() {
  return (
    <Card size="sm" className="w-full max-w-xs">
      <CardHeader>
        <CardTitle>Deployment 1042</CardTitle>
        <CardDescription>Live for 2 hours</CardDescription>
      </CardHeader>
    </Card>
  )
}
