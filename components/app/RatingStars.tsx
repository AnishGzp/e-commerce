import { Star } from "lucide-react";

interface RatingStarsProps {
  rating: number;
}

export default function RatingStars({ rating }: RatingStarsProps) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        const fillPercentage = Math.max(
          0,
          Math.min(100, (rating - star + 1) * 100),
        );

        return (
          <div key={star} className="relative">
            {/* Empty star */}
            <Star className="size-4 text-gray-300" />

            {/* Filled star */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${fillPercentage}%` }}
            >
              <Star className="size-4 fill-yellow-400 text-yellow-400" />
            </div>
          </div>
        );
      })}

      <span className="ml-1 text-sm text-muted-foreground">
        {rating.toFixed(1)}
      </span>
    </div>
  );
}
