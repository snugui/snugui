import * as React from "react"

import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"
import { Link } from "@/components/snug/link"

type BlogCardProps = Omit<React.ComponentProps<"article">, "title"> & {
  title: string
  href: string
  text?: string
  image?: React.ReactNode
  /** Like "June 12, 4 minutes to read". */
  description?: string
  /** The picture on the left, for lists. */
  wide?: boolean
}

/** One thing to read. The whole card is the link. */
function BlogCard({
  title,
  href,
  text,
  image,
  description,
  wide = false,
  className,
  motion,
  ...props
}: BlogCardProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  return (
    <article
      data-snug="blog-card"
      className={cn(
        "group/post relative grid gap-4",
        wide && image && "items-center gap-x-6 sm:grid-cols-[13rem_1fr]",
        className
      )}
      data-motion={motion}
      {...props}
    >
      {image && (
        <div className="aspect-3/2 overflow-hidden rounded-2xl bg-foreground/4 [&_img]:size-full [&_img]:object-cover [&_img]:transition-[scale] [&_img]:duration-500 [&_img]:ease-snug group-hover/post:[&_img]:scale-103 motion-reduce:[&_img]:transition-none">
          {image}
        </div>
      )}
      <div>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
        <h3 className="mt-1 text-xl leading-7 font-medium tracking-[-0.025em] text-balance">
          <Link
            href={href}
            className="outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-offset-4 focus-visible:after:ring-offset-background"
          >
            {title}
          </Link>
        </h3>
        {text && (
          <p className="mt-1.5 line-clamp-3 leading-6 text-pretty text-muted-foreground">
            {text}
          </p>
        )}
      </div>
    </article>
  )
}

export { BlogCard, type BlogCardProps }
