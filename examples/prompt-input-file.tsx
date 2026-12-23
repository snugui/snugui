"use client"

import * as React from "react"
import { FileTextIcon, XIcon } from "lucide-react"
import { toast } from "sonner"

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/snug/attachment"
import { PromptInput } from "@/components/snug/prompt-input"

type Attached = Pick<File, "name" | "size">

export default function Example() {
  const [files, setFiles] = React.useState<Attached[]>([
    { name: "june.pdf", size: 240_000 },
  ])
  return (
    <PromptInput
      className="w-full max-w-lg"
      placeholder="Ask, or drop a file here"
      defaultValue="What does this say, in short?"
      onFiles={(more) => setFiles((all) => [...all, ...more])}
      onSend={(text) => {
        toast(text || "Only the files")
        setFiles([])
      }}
      attachments={files.map((file, index) => (
        <Attachment key={index} size="sm">
          <AttachmentMedia>
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>{file.name}</AttachmentTitle>
            <AttachmentDescription>
              {Math.ceil(file.size / 1000)} KB
            </AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction
              aria-label={`Remove ${file.name}`}
              onClick={() =>
                setFiles((all) => all.filter((one) => one !== file))
              }
            >
              <XIcon />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
      ))}
    />
  )
}
