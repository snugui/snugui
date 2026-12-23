"use client"

import { RocketIcon } from "lucide-react"

import { ActivityFeed } from "@/components/snug/activity-feed"

export default function Example() {
  return (
    <ActivityFeed
      className="w-full max-w-md"
      max={3}
      days={[
        {
          day: "Today",
          events: [
            {
              id: "1",
              actor: "Emma Davis",
              message: "commented on the pricing page",
              time: "11:20",
              description: "Can we show the yearly price first?",
            },
            {
              id: "2",
              icon: <RocketIcon />,
              message: "Version 2.4 is live",
              time: "9:41",
            },
            {
              id: "3",
              actor: "Maya Johnson",
              message: "changed the price of the Pro plan",
              time: "9:05",
            },
            {
              id: "4",
              actor: "Maya Johnson",
              message: "added 4 photos",
              time: "8:58",
            },
            {
              id: "5",
              actor: "Finn Dietrich",
              message: "joined the team",
              time: "8:30",
            },
          ],
        },
      ]}
    />
  )
}
