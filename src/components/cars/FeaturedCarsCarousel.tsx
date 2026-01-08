import { useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Car } from "@/types/car";
import CarCard from "./CarCard";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FeaturedCarsCarouselProps {
  cars: Car[];
}

const FeaturedCarsCarousel = ({ cars }: FeaturedCarsCarouselProps) => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", skipSnaps: false },
    [Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: true })]
  );

  const scrollPrev = () => emblaApi?.scrollPrev();
  const scrollNext = () => emblaApi?.scrollNext();

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex -ml-4">
          {cars.map((car) => (
            <div
              key={car.id}
              className="flex-[0_0_100%] min-w-0 pl-4 sm:flex-[0_0_50%] lg:flex-[0_0_25%]"
            >
              <CarCard car={car} />
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      <Button
        variant="outline"
        size="icon"
        onClick={scrollPrev}
        className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 rounded-full bg-background/90 backdrop-blur-sm shadow-lg hidden md:flex"
      >
        <ChevronLeft className="h-5 w-5" />
      </Button>
      <Button
        variant="outline"
        size="icon"
        onClick={scrollNext}
        className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 rounded-full bg-background/90 backdrop-blur-sm shadow-lg hidden md:flex"
      >
        <ChevronRight className="h-5 w-5" />
      </Button>
    </div>
  );
};

export default FeaturedCarsCarousel;
