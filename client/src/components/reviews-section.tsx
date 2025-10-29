import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Star, StarHalf } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface Review {
  id: number;
  listingId: number;
  sellerId: string;
  buyerId: string;
  transactionId?: number;
  rating: number;
  title?: string;
  comment?: string;
  sellerResponse?: string;
  createdAt: string;
  updatedAt?: string;
}

interface ReviewsSectionProps {
  listingId?: number;
  sellerId?: string;
  showAverageRating?: boolean;
}

export function ReviewsSection({ listingId, sellerId, showAverageRating = true }: ReviewsSectionProps) {
  const { data: reviews = [], isLoading } = useQuery<Review[]>({
    queryKey: listingId 
      ? ['/api/listings', listingId, 'reviews']
      : sellerId 
        ? ['/api/seller', sellerId, 'reviews']
        : [''],
    enabled: !!(listingId || sellerId),
  });

  const { data: sellerData } = useQuery<{ reviews: Review[]; averageRating: number }>({
    queryKey: ['/api/seller', sellerId, 'reviews'],
    enabled: !!sellerId && showAverageRating,
  });

  const averageRating = sellerData?.averageRating || 0;
  const reviewCount = reviews.length;

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Reviews</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="animate-pulse space-y-2">
              <div className="h-4 bg-muted rounded w-1/4"></div>
              <div className="h-3 bg-muted rounded w-3/4"></div>
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  if (reviewCount === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Reviews</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-8">
            No reviews yet. Be the first to leave a review!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>
            Reviews ({reviewCount})
          </CardTitle>
          {showAverageRating && averageRating > 0 && (
            <div className="flex items-center gap-2">
              <div className="flex">
                <StarRating rating={averageRating} />
              </div>
              <span className="text-lg font-semibold">
                {averageRating.toFixed(1)}
              </span>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {reviews.map((review, index) => (
          <div key={review.id}>
            {index > 0 && <Separator className="mb-6" />}
            <ReviewCard review={review} />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="space-y-3" data-testid={`review-${review.id}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <StarRating rating={review.rating} />
            <span className="text-sm text-muted-foreground">
              {formatDistanceToNow(new Date(review.createdAt), { addSuffix: true })}
            </span>
          </div>
          {review.title && (
            <h4 className="font-semibold text-foreground mb-2" data-testid="text-review-title">
              {review.title}
            </h4>
          )}
          {review.comment && (
            <p className="text-muted-foreground" data-testid="text-review-comment">
              {review.comment}
            </p>
          )}
        </div>
        <Badge variant="secondary" data-testid="badge-verified">
          Verified Purchase
        </Badge>
      </div>

      {review.sellerResponse && (
        <div className="mt-4 pl-4 border-l-2 border-primary/20 bg-accent/50 p-4 rounded-r-md">
          <p className="text-sm font-semibold text-foreground mb-2">
            Seller Response:
          </p>
          <p className="text-sm text-muted-foreground" data-testid="text-seller-response">
            {review.sellerResponse}
          </p>
          {review.updatedAt && (
            <p className="text-xs text-muted-foreground mt-2">
              {formatDistanceToNow(new Date(review.updatedAt), { addSuffix: true })}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function StarRating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-0.5" data-testid="star-rating">
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} className="h-4 w-4 fill-amber-400 text-amber-400" />
      ))}
      {hasHalfStar && (
        <StarHalf className="h-4 w-4 fill-amber-400 text-amber-400" />
      )}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty-${i}`} className="h-4 w-4 text-muted-foreground/30" />
      ))}
    </div>
  );
}
