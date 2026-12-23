"use client"

import { BlogCard } from "@/components/snug/blog-card"

const posts = [
  {
    id: "analytics",
    title: "Agents that ask before they act",
    note: "May 30, 6 minutes",
  },
  { id: "workflow", title: "Why we price by seat", note: "May 2, 3 minutes" },
]

export default function Example() {
  return (
    <div className="grid w-full max-w-xl gap-8">
      {posts.map((post) => (
        <BlogCard
          key={post.id}
          wide
          href={`#${post.id}`}
          title={post.title}
          description={post.note}
          image={
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`/demo/${post.id}.svg`} alt="" />
          }
        />
      ))}
    </div>
  )
}
