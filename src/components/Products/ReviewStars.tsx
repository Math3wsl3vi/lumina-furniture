import React from 'react';
import { StarIcon } from 'lucide-react';
interface ReviewStarsProps {
  rating: number;
  reviews?: number;
  showCount?: boolean;
  size?: number;
}
export const ReviewStars = ({
  rating,
  reviews,
  showCount = true,
  size = 16
}: ReviewStarsProps) => {
  // Round to nearest half
  const roundedRating = Math.round(rating * 2) / 2;
  return <div className="flex items-center">
      <div className="flex">
        {[1, 2, 3, 4, 5].map(star => {
        // Full star
        if (star <= roundedRating) {
          return <StarIcon key={star} size={size} className="text-yellow-400 fill-yellow-400" />;
        }
        // Half star
        else if (star - 0.5 === roundedRating) {
          return <div key={star} className="relative">
                <StarIcon size={size} className="text-neutral-300" />
                <div className="absolute inset-0 overflow-hidden" style={{
              width: '50%'
            }}>
                  <StarIcon size={size} className="text-yellow-400 fill-yellow-400" />
                </div>
              </div>;
        }
        // Empty star
        else {
          return <StarIcon key={star} size={size} className="text-neutral-300" />;
        }
      })}
      </div>
      {showCount && reviews !== undefined && <span className="ml-2 text-sm text-neutral-600">
          ({reviews} {reviews === 1 ? 'review' : 'reviews'})
        </span>}
    </div>;
};