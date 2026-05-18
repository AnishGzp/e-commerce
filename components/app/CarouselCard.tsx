import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { ChevronRight } from "lucide-react";
import { Button } from "../ui/button";
import Image from "next/image";

export interface CarouselCardItem {
  title: string;
  subtitle: string;
  imageUrl: string;
}

interface CarouselCardProps {
  cardContent: CarouselCardItem[];
}

export default function CarouselCard({ cardContent }: CarouselCardProps) {
  return (
    <div className="px-12 bg-linear-to-r from-brand/25 to-brand rounded-lg">
      <Carousel className="w-full max-w-full ">
        <CarouselContent className="border-0">
          {cardContent.map((cardItem, index) => (
            <CarouselItem key={index}>
              <div className="flex flex-col-reverse py-3 sm:flex-row justify-between sm:items-center">
                <Card className="bg-transparent shadow-none border-0 ring-0 ">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold tracking-tight leading-none">
                      {cardItem.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>{cardItem.subtitle}</p>
                  </CardContent>
                  <CardFooter className="bg-transparent border-none">
                    <Button className="bg-brand">
                      Shop now <ChevronRight />
                    </Button>
                  </CardFooter>
                </Card>
                <div className="">
                  <Image
                    src={cardItem.imageUrl ?? "https://placehold.co/600x400"}
                    alt={`${cardItem.title}'s Image`}
                    loading="eager"
                    unoptimized
                    width={600}
                    height={400}
                    className="rounded-lg"
                  />
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
