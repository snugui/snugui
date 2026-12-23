"use client"

import { CreditCardIcon, GitMergeIcon, RocketIcon } from "lucide-react"

import { ActivityFeed } from "@/components/snug/activity-feed"

export default function Example() {
  return (
    <ActivityFeed
      className="w-full max-w-md"
      days={[
        {
          day: "Today",
          events: [
            {
              id: "1",
              icon: <RocketIcon />,
              message: "Version 2.4 is live",
              time: "11:20",
            },
          ],
        },
        {
          day: "Yesterday",
          events: [
            {
              id: "2",
              icon: <GitMergeIcon />,
              message: "3 pull requests were merged",
              time: "16:40",
            },
            {
              id: "3",
              icon: <CreditCardIcon />,
              message: "Emma upgraded to Pro",
              time: "9:14",
            },
          ],
        },
      ]}
    />
  )
}
