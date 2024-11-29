'use client'
import * as React from "react"

import Autoplay from "embla-carousel-autoplay"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { BannerItem } from "./banner-item"
import { AspectRatio } from "./ui/aspect-ratio"

export function CarouselPromo() {
  return (
    <AspectRatio ratio={16 / 9}>
      <Carousel
        className="w-full"
        opts={{
          loop: true
        }}
        plugins={[
          Autoplay({
            delay: 4000,
          }),
        ]}
      >
        <CarouselContent >
          {Array.from({ length: 5 }).map((_, index) => (
            <CarouselItem key={index} >
              <BannerItem />
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious className="max-lg:left-1" variant="ghost" />
        <CarouselNext className="max-lg:right-1" variant="ghost" />
      </Carousel>
    </AspectRatio >
  )
}
