"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

const IMAGES = [
  "/herosection carousel images/srphero1.png",
  "/herosection carousel images/srphero2.png",
  "/herosection carousel images/srphero3.png",
  "/herosection carousel images/srphero4.png",
  "/herosection carousel images/srphero5.png",
  "/herosection carousel images/srphero6.png",
];

export function HeroCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  const plugin = React.useRef(
    Autoplay({ delay: 1500, stopOnInteraction: false, stopOnMouseEnter: false })
  );

  React.useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <div className="w-full max-w-full overflow-visible relative">
      <Carousel
        setApi={setApi}
        plugins={[plugin.current]}
        opts={{
          align: "center",
          loop: true,
          watchDrag: false,
          duration: 40,
        }}
        className="w-full"
        style={{ maskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)' }}
      >
        <CarouselContent className="-ml-4 h-[380px] sm:h-[450px] md:h-[550px] lg:h-[500px] xl:h-[550px] items-center py-4">
          {IMAGES.map((src, index) => {
            const isActive = index === current;
            const isNext = index === (current + 1) % IMAGES.length;
            const isPrev = index === (current - 1 + IMAGES.length) % IMAGES.length;
            
            // Clean, symmetrical transitions:
            // Active: Scaled up to feel massive without breaking viewport
            // Next/Prev: scaled down drastically to keep the massive visual ratio
            // Others: Faded out entirely
            let stateClass = "scale-[0.50] opacity-0"; 
            if (isActive) {
              stateClass = "scale-110 lg:scale-[1.75] xl:scale-[2.1] opacity-100 z-20";
            } else if (isNext || isPrev) {
              stateClass = "scale-[0.6] lg:scale-[0.9] xl:scale-[1.05] opacity-60 z-0";
            }

            return (
              <CarouselItem 
                key={index} 
                className="pl-4 basis-1/3 lg:basis-[30%] xl:basis-[32%]"
              >
                <div 
                  className={cn(
                    "relative w-full h-full flex items-center justify-center transition-all duration-1000 ease-in-out",
                    stateClass
                  )}
                >
                  {/* Safe background shadow to avoid bounding box glitches */}
                  <div 
                    className={cn(
                      "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[80%] bg-black/20 dark:bg-black/50 blur-[40px] rounded-[100px] transition-opacity duration-1000",
                      isActive ? "opacity-100" : "opacity-0"
                    )}
                  />
                  <img
                    src={src}
                    alt={`Premium product packaging ${index + 1}`}
                    className="max-w-full max-h-full object-contain relative z-10"
                  />
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>
      </Carousel>
    </div>
  );
}
