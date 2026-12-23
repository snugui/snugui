"use client"

import Link from "next/link"

import { Pricing } from "@/components/snug/screens/pricing"
import { Button } from "@/components/snug/button"

const start = (words: string, main = false) => (
  <Button
    variant={main ? "default" : "secondary"}
    nativeButton={false}
    render={<Link href="/sign-in" />}
  >
    {words}
  </Button>
)

export default function Page() {
  return (
    <Pricing
      title="Pay when it pays off"
      description="Start for free. Move up when your team does."
      plans={[
        {
          name: "Starter",
          description: "For trying things out",
          monthly: 0,
          yearly: 0,
          features: ["1 workspace", "3 projects", "Email help"],
          action: () => start("Start for free"),
        },
        {
          name: "Team",
          description: "For teams that answer every day",
          monthly: 36,
          yearly: 30,
          includes: "Starter",
          features: [
            "Products without a limit",
            "5 people",
            "Your own web address",
          ],
          highlighted: true,
          action: () => start("Choose Team", true),
        },
        {
          name: "Business",
          description: "For more than one team",
          monthly: 72,
          yearly: 60,
          includes: "Team",
          features: [
            "10 workspaces",
            "People without a limit",
            "Help by phone",
          ],
          action: () => start("Choose Business"),
        },
      ]}
      questions={[
        {
          question: "Can I change my mind?",
          answer:
            "Yes. Move up, down or leave at any time. If you leave in the middle of a year, you get back what you didn't use.",
        },
        {
          question: "Do you charge for each answer?",
          answer:
            "No. You only pay for the plan, however many questions come in.",
        },
        {
          question: "What happens to my data if I stop paying?",
          answer:
            "It moves to Starter. Your data stays safe, and you can download it at any time.",
        },
      ]}
    />
  )
}
