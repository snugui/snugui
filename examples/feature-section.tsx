"use client"

import { Bubble, BubbleContent } from "@/components/snug/bubble"
import { Message, MessageContent } from "@/components/snug/message"
import { FeatureSection } from "@/components/snug/site-parts"

export default function Example() {
  return (
    <FeatureSection
      title="Answers from your own docs"
      text="Your customers ask, and they get the right page in seconds. You only see the hard ones."
    >
      <div className="grid gap-3">
        <Message>
          <MessageContent>
            <Bubble variant="secondary">
              <BubbleContent>Can I export this as CSV?</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <Message align="end">
          <MessageContent>
            <Bubble>
              <BubbleContent>
                Yes, press the three dots on top of the table.
              </BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
      </div>
    </FeatureSection>
  )
}
