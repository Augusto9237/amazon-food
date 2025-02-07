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
import { DocumentData } from "firebase/firestore"
import { ContextCostumer } from "@/providers/context-customers"
import { useContext } from "react"

interface CarouselPromoProps {
  banners: DocumentData[];
  tableId?: string;
}

export function CarouselPromo({ banners, tableId }: CarouselPromoProps) {

  return (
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
      <CarouselContent>
        {banners.map((banner) => (
          <CarouselItem key={banner.id} className="relative">
            <BannerItem banner={banner} tableId={tableId} />
          </CarouselItem>
        ))}
      </CarouselContent>

      <CarouselPrevious className="left-1" variant="ghost" />
      <CarouselNext className="right-1" variant="ghost" />
    </Carousel>

  )
}
