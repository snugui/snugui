"use client"

import { toast } from "sonner"

import { NotificationBell } from "@/components/snug/blocks/notification-bell"

export default function Example() {
  return (
    <NotificationBell
      tabs
      onOpen={(item) => toast(`Opens what ${item.actor} did`)}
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
          message: "asked you about the pricing page",
          time: "An hour ago",
          unread: true,
          mention: true,
        },
        {
          id: "3",
          actor: "Emma Davis",
          message: "merged your pull request",
          time: "Yesterday",
        },
      ]}
    />
  )
}
