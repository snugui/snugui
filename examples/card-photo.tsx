"use client"

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/snug/card"

export default function Example() {
  return (
    <Card className="w-full max-w-xs overflow-hidden pt-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/demo/chat.svg"
        alt="A chat with an assistant"
        className="h-44 w-full object-cover"
      />
      <CardHeader>
        <CardTitle>Support agent</CardTitle>
        <CardDescription>Answers in 12 languages</CardDescription>
      </CardHeader>
    </Card>
  )
}
