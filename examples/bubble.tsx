import { Bubble, BubbleContent } from "@/components/snug/bubble"
import { Message, MessageContent } from "@/components/snug/message"

export default function Example() {
  return (
    <div className="grid w-full max-w-md gap-3">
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
  )
}
