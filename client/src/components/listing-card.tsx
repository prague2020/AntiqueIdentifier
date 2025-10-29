import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { WatchButton } from "@/components/watch-button";
import { Link } from "wouter";
import { Clock, DollarSign } from "lucide-react";
import type { ListingWithDetails } from "@shared/schema";
import { differenceInHours, formatDistanceToNow } from "date-fns";

interface ListingCardProps {
  listing: ListingWithDetails;
  showWatchButton?: boolean;
}

export function ListingCard({ listing, showWatchButton = true }: ListingCardProps) {
  const isAuction = listing.listingType === 'auction';
  const price = isAuction 
    ? listing.currentBid || listing.reservePrice || '0'
    : listing.price || '0';

  const isEndingSoon = isAuction && listing.auctionEndDate 
    ? differenceInHours(new Date(listing.auctionEndDate), new Date()) < 24
    : false;

  const auctionEnded = isAuction && listing.auctionEndDate
    ? new Date(listing.auctionEndDate) < new Date()
    : false;

  return (
    <Card 
      className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer" 
      data-testid={`card-listing-${listing.id}`}
    >
      <Link href={`/marketplace/${listing.id}`}>
        <div className="relative aspect-square overflow-hidden bg-muted">
          {listing.imageUrl ? (
            <img
              src={listing.imageUrl}
              alt={listing.itemName}
              className="h-full w-full object-cover transition-transform hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted-foreground">
              No image
            </div>
          )}
          
          {isEndingSoon && !auctionEnded && (
            <Badge
              variant="destructive"
              className="absolute top-2 left-2"
            >
              Ending Soon
            </Badge>
          )}
          
          {listing.status === 'sold' && (
            <Badge
              className="absolute top-2 left-2 bg-muted text-muted-foreground"
            >
              Sold
            </Badge>
          )}

          {showWatchButton && (
            <div className="absolute top-2 right-2" onClick={(e) => e.preventDefault()}>
              <WatchButton
                listingId={listing.id}
                isWatched={listing.isWatched}
                watchCount={listing.watchCount}
                showCount={false}
              />
            </div>
          )}
        </div>

        <CardContent className="p-4 space-y-2">
          <h3 className="font-semibold text-base line-clamp-2 min-h-12">
            {listing.itemName}
          </h3>

          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant={isAuction ? "default" : "secondary"} className="text-xs">
              {isAuction ? "Auction" : "Fixed Price"}
            </Badge>
            {listing.category && (
              <Badge variant="outline" className="text-xs">
                {listing.category}
              </Badge>
            )}
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0 flex justify-between items-center">
          <div className="flex flex-col">
            <div className="flex items-center gap-1 text-foreground">
              <DollarSign className="h-4 w-4" />
              <span className="font-semibold" data-testid={`text-price-${listing.id}`}>
                ${parseFloat(price).toLocaleString()}
              </span>
            </div>
            {isAuction && listing.currentBid && (
              <span className="text-xs text-muted-foreground">
                Current Bid
              </span>
            )}
          </div>

          {isAuction && listing.auctionEndDate && !auctionEnded && (
            <div 
              className="flex items-center gap-1 text-xs text-muted-foreground"
              data-testid={`countdown-timer-${listing.id}`}
            >
              <Clock className="h-3 w-3" />
              <span>
                {formatDistanceToNow(new Date(listing.auctionEndDate), { addSuffix: true })}
              </span>
            </div>
          )}

          {auctionEnded && (
            <span className="text-xs text-muted-foreground">
              Ended
            </span>
          )}
        </CardFooter>
      </Link>
    </Card>
  );
}
