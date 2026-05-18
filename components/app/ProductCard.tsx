"use client";

import { Item } from "@/config/item";
import { Button } from "@base-ui/react";
import { Heart } from "lucide-react";
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardFooter,
} from "../ui/card";
import RatingStars from "./RatingStars";
import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  product: Item;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="cursor-pointer relative">
      <Link href={`/products/${product.slug}`} className="block">
        <CardHeader>
          <Image
            src={product.imageUrl}
            alt={product.title}
            width={600}
            height={400}
            unoptimized
            className="w-full h-40 object-cover rounded-lg"
            loading="eager"
          />
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <CardTitle>{product.title}</CardTitle>
          <RatingStars rating={product.rating} />
          <div className="flex items-center gap-3">
            <p>
              {product.discount
                ? `₹${(
                    product.price -
                    (product.price * product.discount) / 100
                  ).toFixed(2)}`
                : `₹${product.price}`}
            </p>
            {product.discount && (
              <>
                <p className="line-through">{product.price}</p>
                <p className="text-green-400">{product.discount}%</p>
              </>
            )}
          </div>
        </CardContent>
      </Link>
      <CardFooter>
        <Button
          className="bg-white text-brand border border-brand w-full text-center hover:bg-brand cursor-pointer hover:text-white"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
        >
          Add to cart
        </Button>
      </CardFooter>
      <div className="absolute right-2 top-2 bg-neutral-400 p-1 rounded-full">
        <Heart
          className="size-4 fill-accent text-accent hover:fill-red-400 hover:text-red-400"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
        />
      </div>
    </Card>
  );
}
