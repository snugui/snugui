"use client"

import {
  FileTextIcon,
  LanguagesIcon,
  ListIcon,
  SearchIcon,
  SheetIcon,
} from "lucide-react"
import { toast } from "sonner"

import { InitialsAvatar } from "@/components/snug/initials-avatar"
import { PromptInput } from "@/components/snug/prompt-input"

const face = (name: string) => (
  <InitialsAvatar aria-hidden name={name} className="size-6 text-[9px]" />
)

export default function Example() {
  return (
    <PromptInput
      className="w-full max-w-lg"
      placeholder="Ask anything. @ for people and files, / for commands"
      onSend={(_, mentions) =>
        toast(mentions.length ? `Sent with ${mentions.join(", ")}` : "Sent")
      }
      commands={[
        {
          name: "summarize",
          description: "The short version",
          icon: <ListIcon />,
        },
        {
          name: "translate",
          description: "To another language",
          icon: <LanguagesIcon />,
        },
        { name: "find", description: "In your docs", icon: <SearchIcon /> },
      ]}
      mentions={[
        {
          name: "june-report.pdf",
          description: "240 KB",
          icon: <FileTextIcon />,
        },
        { name: "customers.csv", description: "18 KB", icon: <SheetIcon /> },
        {
          name: "Emma Davis",
          description: "Support",
          icon: face("Emma Davis"),
        },
        {
          name: "Nina Patel",
          description: "Product",
          icon: face("Nina Patel"),
        },
      ]}
    />
  )
}
