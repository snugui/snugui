import { TestimonialRows } from "@/components/snug/blocks/testimonial-rows"

export default function Example() {
  return (
    <TestimonialRows
      quotes={[
        {
          author: "Emma Davis",
          role: "Fernway",
          quote: "We answer in minutes now, not days.",
        },
        {
          author: "Hugo Bianchi",
          role: "Brightpath",
          quote: "The docs were right. That almost never happens.",
        },
        {
          author: "Nina Patel",
          role: "Fieldnotes",
          quote: "The first tool nobody here complains about.",
        },
        {
          author: "Diego Fischer",
          role: "Tidewater",
          quote: "I found a bug on a Sunday. On Monday it was fixed.",
        },
        {
          author: "Aisha Adler",
          role: "Northroom",
          quote: "It asks before it sends, so my team trusts it.",
        },
        {
          author: "Maya Johnson",
          role: "Harbor",
          quote: "I set it up between two meetings. That was all.",
        },
        {
          author: "Finn Dietrich",
          role: "Lumen",
          quote: "Fewer tabs open, and I go home on time.",
        },
        {
          author: "Carlos Rodriguez",
          role: "Oakline",
          quote: "New people understand it on their first day.",
        },
      ]}
    />
  )
}
