"use client"

import { NotificationList } from "@/components/snug/notification-list"

export default function Example() {
  return (
    <NotificationList
      stacked
      className="w-full max-w-md"
      items={[
        {
          id: "1",
          actor: "Nina Patel",
          message: "wants to join Orbit",
          time: "4 minutes ago",
          unread: true,
          answers: [
            { label: "Let in", result: "Nina can now see everything" },
            { label: "Not now", result: "Nina stays out for now" },
          ],
        },
        {
          id: "2",
          actor: "Carlos Rodriguez",
          message: "asked you to review the pricing page",
          time: "An hour ago",
          unread: true,
        },
        {
          id: "3",
          actor: "Finn Dietrich",
          message: "rolled back deployment 1042",
          time: "3 hours ago",
        },
        {
          id: "4",
          actor: "Emma Davis",
          message: "merged your pull request",
          time: "Yesterday",
        },
        {
          id: "5",
          actor: "Hugo Bianchi",
          message: "invited two people",
          time: "Monday",
        },
      ]}
    />
  )
}
