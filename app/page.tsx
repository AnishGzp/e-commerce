"use client";

import CarouselCard from "@/components/app/CarouselCard";
import ProductCard from "@/components/app/ProductCard";
import RatingStars from "@/components/app/RatingStars";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cardContent } from "@/config/homeCarousel";
import { categories, getCategoryIcon, products } from "@/config/item";
import { Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const categoryOptions = Object.values(categories).map((category) => ({
    id: category.id,
    label: category.title,
    value: category.slug,
    icon: category.icon,
  }));
  return (
    // Carousel Content section
    <>
      <section className="w-full overflow-hidden my-6">
        <CarouselCard cardContent={cardContent} />
      </section>
      {/* Shop by categories */}
      <section className="w-full my-6">
        <h3 className="text-md font-semibold">Shop by categories</h3>
        <div className="flex justify-between items-center flex-wrap gap-5 my-3">
          {categoryOptions.map((category) => {
            const Icon = getCategoryIcon(category.icon);
            return (
              <div
                key={category.id}
                className="flex flex-col items-center gap-2 cursor-pointer"
              >
                <div className="bg-brand p-4 rounded-lg">
                  <Icon className="size-7 text-white" />
                </div>
                <p className="text-sm">{category.label}</p>
              </div>
            );
          })}
        </div>
      </section>
      {/* Featured Products */}
      <section className="w-full my-6">
        <h3 className="text-md font-semibold my-3">Products</h3>
        <div className="my-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
