"use client"

import { useRouter } from "next/navigation"

import { SignIn } from "@/components/snug/screens/sign-in"
import { NotificationList } from "@/components/snug/notification-list"
import { StatCard } from "@/components/snug/stat-card"

const pause = () => new Promise((resolve) => setTimeout(resolve, 900))

// A demo. Any code but 000000 works.
export default function Page() {
  const router = useRouter()
  return (
    <SignIn
      name="Snug"
      onSendCode={async () => {
        await pause()
      }}
      onCheckCode={async (_, code) => {
        await pause()
        if (code === "000000") throw new Error("That code isn't right")
        router.push("/dashboard")
      }}
    >
      <div className="grid w-full max-w-sm gap-4">
        <StatCard
          label="Monthly revenue"
          value={10_800}
          previous={9_696}
          comparedTo="last month"
          format="currency"
          trend={[
            4300, 4550, 4900, 5150, 5480, 5790, 6120, 6792, 7692, 8760, 9696,
            10_800,
          ]}
        />
        <NotificationList
          title="While you were away"
          items={[
            {
              id: "1",
              actor: "Emma Davis",
              message: "started a Pro plan",
              time: "4 minutes ago",
              unread: true,
            },
            {
              id: "2",
              actor: "Nina Patel",
              message: "gave you 5 stars",
              time: "An hour ago",
            },
          ]}
        />
      </div>
    </SignIn>
  )
}
