"use client"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/snug/carousel"

export default function Example() {
  return (
    <div className="w-full max-w-sm px-12">
      <Carousel aria-label="Photos" opts={{ loop: true }}>
        <CarouselContent>
          {["dashboard", "chat", "workflow"].map((name) => (
            <CarouselItem key={name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/demo/${name}.svg`}
                alt={`The ${name}`}
                className="aspect-square w-full rounded-2xl object-cover"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  )
}
