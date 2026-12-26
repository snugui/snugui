"use client"

import { toast } from "sonner"

import { NotificationList } from "@/components/snug/notification-list"

export default function Example() {
  return (
    <NotificationList
      stacked
      tabs
      className="w-full max-w-md"
      onOpen={(item) => toast(`The page of ${item.actor} would open`)}
      items={[
        {
          id: "1",
          actor: "Aisha Adler",
          message: "asked you to look at the new onboarding",
          time: "10 minutes ago",
          unread: true,
          mention: true,
        },
        {
          id: "2",
          actor: "Finn Dietrich",
          message: "rolled back deployment 1042",
          time: "An hour ago",
          unread: true,
        },
        {
          id: "3",
          actor: "Emma Davis",
          message: "thanked you in the release notes",
          time: "Yesterday",
          mention: true,
        },
      ]}
    />
  )
}
