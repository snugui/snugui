"use client"

import { NotificationList } from "@/components/snug/notification-list"

export default function Example() {
  return (
    <NotificationList
      className="w-full max-w-md"
      items={[]}
      empty="You've seen everything"
    />
  )
}
