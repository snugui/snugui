"use client"

import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/snug/attachment"

export default function Example() {
  return (
    <Attachment orientation="vertical">
      <AttachmentMedia variant="image">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/demo/workflow.svg" alt="A diagram of a workflow" />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>workflow.png</AttachmentTitle>
        <AttachmentDescription>1.2 MB</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
  )
}
