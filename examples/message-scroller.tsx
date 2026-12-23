"use client"

import { Bubble, BubbleContent } from "@/components/snug/bubble"
import { Card } from "@/components/snug/card"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/snug/message-scroller"

const talk = [
  "Hi, my export is stuck at 90%.",
  "Let me look at it. Which project is it?",
  "The website one. It started an hour ago.",
  "Found it. One file was too large.",
  "Can I skip that file?",
  "Yes, I just did. It's at 100% now.",
  "Perfect, it's downloading. Thank you!",
  "Happy to help, Emma.",
]

export default function Example() {
  return (
    <MessageScrollerProvider>
      <Card className="h-72 w-full max-w-md gap-0 py-0">
        <MessageScroller>
          <MessageScrollerViewport aria-label="Messages with Emma">
            <MessageScrollerContent className="gap-2.5 p-5">
              {talk.map((text, index) => (
                <MessageScrollerItem key={text} messageId={String(index)}>
                  <Bubble
                    variant={index % 2 ? "default" : "secondary"}
                    className={index % 2 ? "ms-auto" : undefined}
                  >
                    <BubbleContent>{text}</BubbleContent>
                  </Bubble>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </Card>
    </MessageScrollerProvider>
  )
}
