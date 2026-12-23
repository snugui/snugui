"use client"

import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/snug/code-block"

export default function Example() {
  return (
    <CodeBlock className="w-full max-w-md">
      <CodeBlockHeader>
        <CodeBlockTitle>config.ts</CodeBlockTitle>
      </CodeBlockHeader>
      <CodeBlockContent>
        <CodeBlockLine>{"const agent = {"}</CodeBlockLine>
        <CodeBlockLine variant="removed">{"  retries: 1,"}</CodeBlockLine>
        <CodeBlockLine variant="added">{"  retries: 3,"}</CodeBlockLine>
        <CodeBlockLine>{"}"}</CodeBlockLine>
      </CodeBlockContent>
    </CodeBlock>
  )
}
