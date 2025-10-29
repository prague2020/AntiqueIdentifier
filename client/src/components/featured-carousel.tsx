import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { useRef, useState } from "react";
import type { ListingWithDetails } from "@shared/schema";

export function FeaturedCarousel() {
  const { data: featuredListings = [] } = useQuery<ListingWithDetails[]>({
    queryKey: ['/api/listings/featured'],
  });

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateScrollButtons = () => {
    if (!scrollContainerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    setCanScrollPrev(scrollLeft > 0);
    setCanScrollNext(scrollLeft < scrollWidth - clientWidth - 10);
  };

  const scrollPrev = () => {
    if (!scrollContainerRef.current) return;
    scrollContainerRef.current.scrollBy({ left: -400, behavior: 'smooth' });
    setTimeout(updateScrollButtons, 300);
  };

  const scrollNext = () => {
    if (!scrollContainerRef.current) return;
    scrollContainerRef.current.scrollBy({ left: 400, behavior: 'smooth' });
    setTimeout(updateScrollButtons, 300);
  };

  if (!featuredListings.length) {
    return null;
  }

  return (
    <div className="py-8" data-testid="carousel-featured">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <h2 className="text-2xl font-bold text-foreground">Featured Listings</h2>
        </div>
        
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            data-testid="button-carousel-prev"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={scrollNext}
            disabled={!canScrollNext}
            data-testid="button-carousel-next"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div 
        className="overflow-x-auto scrollbar-hide" 
        ref={scrollContainerRef}
        onScroll={updateScrollButtons}
      >
        <div className="flex gap-4 pb-2">
          {featuredListings.map((listing) => (
            <div
              key={listing.id}
              className="flex-shrink-0 w-full sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)]"
            >
              <Link href={`/marketplace/${listing.id}`}>
                <Card className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer">
                  <div className="relative aspect-video overflow-hidden bg-muted">
                    {listing.imageUrl ? (
                      <img
                        src={listing.imageUrl}
                        alt={listing.itemName}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                        No image
                      </div>
                    )}
                    <Badge className="absolute top-2 left-2 bg-primary gap-1">
                      <Sparkles className="h-3 w-3" />
                      Featured
                    </Badge>
                  </div>

                  <CardContent className="p-4 space-y-2">
                    <h3 className="font-semibold text-lg line-clamp-2">
                      {listing.itemName}
                    </h3>
                    
                    <div className="flex items-center gap-2">
                      <Badge variant={listing.listingType === 'auction' ? 'default' : 'secondary'}>
                        {listing.listingType === 'auction' ? 'Auction' : 'Fixed Price'}
                      </Badge>
                      {listing.category && (
                        <Badge variant="outline">{listing.category}</Badge>
                      )}
                    </div>

                    <div className="text-xl font-bold text-foreground">
                      ${parseFloat(
                        listing.listingType === 'auction'
                          ? listing.currentBid || listing.reservePrice || '0'
                          : listing.price || '0'
                      ).toLocaleString()}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
