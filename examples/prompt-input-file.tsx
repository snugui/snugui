"use client"

import { FileTextIcon } from "lucide-react"
import { toast } from "sonner"

import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/snug/attachment"
import { PromptInput } from "@/components/snug/prompt-input"

export default function Example() {
  return (
    <PromptInput
      className="w-full max-w-lg"
      defaultValue="What does this say, in short?"
      onSend={(text) => toast(text)}
      attachments={
        <Attachment size="sm">
          <AttachmentMedia>
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>june.pdf</AttachmentTitle>
            <AttachmentDescription>240 KB</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
      }
    />
  )
}
