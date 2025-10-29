import { useParams, Link, useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { format, formatDistanceToNow, differenceInSeconds, differenceInMinutes, differenceInHours, differenceInDays } from "date-fns";
import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { 
  ImageOff, 
  Clock, 
  ShieldCheck, 
  Truck, 
  MessageSquare,
  AlertCircle,
  Gavel,
  CheckCircle2,
  TrendingUp,
  Heart,
} from "lucide-react";
import type { Listing, BidWithUser } from "@shared/schema";
import { ImageGallery } from "@/components/image-gallery";
import { MakeOfferDialog } from "@/components/make-offer-dialog";
import { ReviewsSection } from "@/components/reviews-section";
import { SimilarItems } from "@/components/similar-items";

export default function ListingDetailPage() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [bidAmount, setBidAmount] = useState("");

  const { data: listing, isLoading: isLoadingListing, error: listingError } = useQuery<Listing>({
    queryKey: ['/api/listings', id],
    enabled: !!id,
  });

  const { data: bids = [], isLoading: isLoadingBids } = useQuery<BidWithUser[]>({
    queryKey: ['/api/listings', id, 'bids'],
    enabled: !!id && listing?.listingType === 'auction',
  });

  const { data: auctionStatus } = useQuery<{
    hasEnded: boolean;
    highestBid: { amount: string; userId: string; createdAt: string } | null;
    bidCount: number;
    isWinner: boolean;
  }>({
    queryKey: ['/api/auction', id, 'status'],
    enabled: !!id && listing?.listingType === 'auction',
    refetchInterval: 5000,
  });

  const { data: watchlistStatus } = useQuery<{
    isWatched: boolean;
    watchCount: number;
  }>({
    queryKey: [`/api/listings/${id}/watchlist-status`],
    enabled: !!id,
  });

  const placeBidMutation = useMutation({
    mutationFn: async (data: { listingId: number; bidAmount: string }) => {
      return await apiRequest('POST', '/api/bids', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/listings', id] });
      queryClient.invalidateQueries({ queryKey: ['/api/listings', id, 'bids'] });
      setBidAmount("");
      toast({
        title: "Bid placed successfully!",
        description: "Your bid has been placed. Good luck!",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to place bid",
        description: error.message || "Something went wrong",
        variant: "destructive",
      });
    },
  });

  const createCheckoutMutation = useMutation({
    mutationFn: async (data: { listingId: number }) => {
      return await apiRequest('POST', '/api/create-checkout-session', data);
    },
    onSuccess: (data: any) => {
      if (data.url) {
        window.location.href = data.url;
      }
    },
    onError: (error: any) => {
      toast({
        title: "Failed to create checkout session",
        description: error.message || "Something went wrong",
        variant: "destructive",
      });
    },
  });

  const createAuctionCheckoutMutation = useMutation({
    mutationFn: async (listingId: number) => {
      return await apiRequest('POST', `/api/auction/${listingId}/checkout`, {});
    },
    onSuccess: (data: any) => {
      if (data.url) {
        window.location.href = data.url;
      }
    },
    onError: (error: any) => {
      toast({
        title: "Failed to create checkout session",
        description: error.message || "Something went wrong",
        variant: "destructive",
      });
    },
  });

  const toggleWatchlistMutation = useMutation({
    mutationFn: async ({ listingId, isWatched }: { listingId: number; isWatched: boolean }) => {
      if (isWatched) {
        return await apiRequest('DELETE', `/api/watchlist/${listingId}`, {});
      } else {
        return await apiRequest('POST', `/api/watchlist/${listingId}`, {});
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/listings/${id}/watchlist-status`] });
      toast({
        title: watchlistStatus?.isWatched ? "Removed from watchlist" : "Added to watchlist",
        description: watchlistStatus?.isWatched 
          ? "You can view your watchlist anytime" 
          : "We'll notify you of important updates",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to update watchlist",
        description: error.message || "Something went wrong",
        variant: "destructive",
      });
    },
  });

  const handlePlaceBid = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      toast({
        title: "Authentication required",
        description: "Please sign in to place a bid",
        variant: "destructive",
      });
      return;
    }

    if (!listing) return;

    const bidValue = parseFloat(bidAmount);
    const currentBidValue = parseFloat(listing.currentBid || '0');
    
    if (bidValue <= currentBidValue) {
      toast({
        title: "Bid too low",
        description: `Your bid must be greater than $${currentBidValue.toLocaleString()}`,
        variant: "destructive",
      });
      return;
    }

    placeBidMutation.mutate({
      listingId: listing.id,
      bidAmount: bidAmount,
    });
  };

  const handleBuyNow = () => {
    if (!isAuthenticated) {
      toast({
        title: "Authentication required",
        description: "Please sign in to purchase",
        variant: "destructive",
      });
      return;
    }

    if (!listing) return;

    createCheckoutMutation.mutate({
      listingId: listing.id,
    });
  };

  const handleMessageSeller = () => {
    if (!isAuthenticated) {
      toast({
        title: "Authentication required",
        description: "Please sign in to message the seller",
        variant: "destructive",
      });
      return;
    }

    if (!listing) return;

    if (listing.userId === user?.id) {
      toast({
        title: "Cannot message yourself",
        description: "This is your own listing",
        variant: "destructive",
      });
      return;
    }

    setLocation(`/messages/conversation/${listing.userId}`);
  };

  const handleAuctionCheckout = () => {
    if (!isAuthenticated) {
      toast({
        title: "Authentication required",
        description: "Please sign in to checkout",
        variant: "destructive",
      });
      return;
    }

    if (!listing) return;

    createAuctionCheckoutMutation.mutate(listing.id);
  };

  const handleToggleWatchlist = () => {
    if (!isAuthenticated) {
      toast({
        title: "Authentication required",
        description: "Please sign in to add to watchlist",
        variant: "destructive",
      });
      return;
    }

    if (!listing) return;

    toggleWatchlistMutation.mutate({
      listingId: listing.id,
      isWatched: watchlistStatus?.isWatched || false,
    });
  };

  if (isLoadingListing) {
    return <ListingDetailSkeleton />;
  }

  if (listingError || !listing) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <Card className="max-w-md w-full">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-destructive" />
              Listing Not Found
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              The listing you're looking for doesn't exist or has been removed.
            </p>
            <Link href="/marketplace/browse">
              <Button className="w-full" data-testid="button-back-to-browse">
                Back to Browse
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const isAuction = listing.listingType === 'auction';
  const isAuctionEnded = isAuction && listing.auctionEndDate ? new Date(listing.auctionEndDate) < new Date() : false;
  const reserveMet = isAuction && listing.currentBid && listing.reservePrice 
    ? parseFloat(listing.currentBid) >= parseFloat(listing.reservePrice)
    : false;

  const minBid = listing.currentBid 
    ? parseFloat(listing.currentBid) + 1 
    : (listing.reservePrice ? parseFloat(listing.reservePrice) : 1);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8 lg:px-8">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-6" data-testid="breadcrumb-listing">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/marketplace">Marketplace</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            {listing.category && (
              <>
                <BreadcrumbItem>
                  <BreadcrumbLink>{listing.category}</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
              </>
            )}
            <BreadcrumbItem>
              <BreadcrumbPage>{listing.itemName}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left Column: Image + Details */}
          <div className="lg:col-span-3 space-y-6">
            {/* Image Gallery */}
            <ImageGallery 
              images={listing.images && listing.images.length > 0 ? listing.images : (listing.imageUrl ? [listing.imageUrl] : [])}
              alt={listing.itemName}
            />

            {/* Item Name and Category */}
            <div>
              <div className="flex items-start gap-3 mb-3">
                <h1 className="text-3xl font-bold flex-1" data-testid="text-item-name">
                  {listing.itemName}
                </h1>
                <div className="flex items-center gap-2">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant={watchlistStatus?.isWatched ? "default" : "outline"}
                          size="icon"
                          onClick={handleToggleWatchlist}
                          disabled={toggleWatchlistMutation.isPending}
                          data-testid="button-toggle-watch"
                        >
                          <Heart 
                            className={`h-5 w-5 ${watchlistStatus?.isWatched ? 'fill-current' : ''}`}
                          />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{watchlistStatus?.isWatched ? 'Remove from watchlist' : 'Add to watchlist'}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                  {listing.category && (
                    <Badge variant="secondary" data-testid="badge-category">
                      {listing.category}
                    </Badge>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-3">
                {isAuction && (
                  <Badge 
                    variant={isAuctionEnded ? "secondary" : "default"}
                    className="gap-1"
                    data-testid="badge-listing-type"
                  >
                    <Gavel className="h-3 w-3" />
                    {isAuctionEnded ? "Auction Ended" : "Live Auction"}
                  </Badge>
                )}
                {watchlistStatus && watchlistStatus.watchCount > 0 && (
                  <span className="text-sm text-muted-foreground" data-testid="text-watch-count">
                    <Heart className="h-4 w-4 inline mr-1" />
                    {watchlistStatus.watchCount} {watchlistStatus.watchCount === 1 ? 'watcher' : 'watchers'}
                  </span>
                )}
              </div>
            </div>

            {/* About Section */}
            {listing.description && (
              <Card>
                <CardHeader>
                  <CardTitle>About This Item</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground whitespace-pre-wrap" data-testid="text-description">
                    {listing.description}
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Seller Info */}
            <Card>
              <CardHeader>
                <CardTitle>Seller Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Listed by</p>
                  <p className="font-medium" data-testid="text-seller-name">Seller</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Listed on</p>
                  <p className="font-medium" data-testid="text-created-at">
                    {listing.createdAt ? format(new Date(listing.createdAt), 'MMMM d, yyyy') : 'N/A'}
                  </p>
                </div>
                <Button 
                  variant="outline" 
                  className="w-full gap-2"
                  onClick={handleMessageSeller}
                  data-testid="button-message-seller"
                >
                  <MessageSquare className="h-4 w-4" />
                  Message Seller
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Purchase/Bid Panel */}
          <div className="lg:col-span-2">
            <div className="lg:sticky lg:top-8 space-y-4">
              {!isAuction ? (
                <FixedPricePanel 
                  listing={listing} 
                  isAuthenticated={isAuthenticated}
                  onBuyNow={handleBuyNow}
                  isLoading={createCheckoutMutation.isPending}
                />
              ) : (
                <AuctionPanel 
                  listing={listing}
                  bids={bids}
                  isLoadingBids={isLoadingBids}
                  isAuthenticated={isAuthenticated}
                  isAuctionEnded={isAuctionEnded}
                  reserveMet={reserveMet}
                  minBid={minBid}
                  bidAmount={bidAmount}
                  onBidAmountChange={setBidAmount}
                  onPlaceBid={handlePlaceBid}
                  isPlacingBid={placeBidMutation.isPending}
                  auctionStatus={auctionStatus}
                  onAuctionCheckout={handleAuctionCheckout}
                  isCheckingOut={createAuctionCheckoutMutation.isPending}
                  currentUserId={user?.id}
                />
              )}
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-12">
          <ReviewsSection listingId={listing.id} sellerId={listing.userId} />
        </div>

        {/* Similar Items */}
        <div className="mt-12">
          <SimilarItems listingId={listing.id} category={listing.category} />
        </div>
      </div>
    </div>
  );
}

function FixedPricePanel({ 
  listing, 
  isAuthenticated,
  onBuyNow,
  isLoading
}: { 
  listing: Listing;
  isAuthenticated: boolean;
  onBuyNow: () => void;
  isLoading: boolean;
}) {
  const price = parseFloat(listing.price || '0');

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2 mb-2">
          <Badge data-testid="badge-buy-now">Buy Now</Badge>
        </div>
        <CardTitle className="text-4xl font-bold" data-testid="text-price">
          ${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div>
                <Button
                  className="w-full"
                  size="lg"
                  onClick={onBuyNow}
                  disabled={!isAuthenticated || isLoading}
                  data-testid="button-buy-now"
                >
                  {isLoading ? "Processing..." : "Buy Now"}
                </Button>
              </div>
            </TooltipTrigger>
            {!isAuthenticated && (
              <TooltipContent>
                <p>Sign in to purchase</p>
              </TooltipContent>
            )}
          </Tooltip>
        </TooltipProvider>

        <MakeOfferDialog
          listingId={listing.id}
          currentPrice={listing.price || '0'}
          itemName={listing.itemName || 'this item'}
          variant="outline"
          className="w-full"
        />

        <Separator />

        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm">
            <Truck className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            <span className="text-muted-foreground">Free Shipping</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <ShieldCheck className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            <span className="text-muted-foreground">Secure Payment via Stripe</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <CheckCircle2 className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            <span className="text-muted-foreground">Buyer Protection Guarantee</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function AuctionPanel({
  listing,
  bids,
  isLoadingBids,
  isAuthenticated,
  isAuctionEnded,
  reserveMet,
  minBid,
  bidAmount,
  onBidAmountChange,
  onPlaceBid,
  isPlacingBid,
  auctionStatus,
  onAuctionCheckout,
  isCheckingOut,
  currentUserId,
}: {
  listing: Listing;
  bids: BidWithUser[];
  isLoadingBids: boolean;
  isAuthenticated: boolean;
  isAuctionEnded: boolean;
  reserveMet: boolean;
  minBid: number;
  bidAmount: string;
  onBidAmountChange: (value: string) => void;
  onPlaceBid: (e: React.FormEvent) => void;
  isPlacingBid: boolean;
  auctionStatus?: {
    hasEnded: boolean;
    highestBid: { amount: string; userId: string; createdAt: string } | null;
    bidCount: number;
    isWinner: boolean;
  };
  onAuctionCheckout: () => void;
  isCheckingOut: boolean;
  currentUserId?: string;
}) {
  const currentBid = parseFloat(listing.currentBid || '0');
  const hasEnded = auctionStatus?.hasEnded || isAuctionEnded;
  const isWinner = auctionStatus?.isWinner || false;

  return (
    <div className="space-y-4">
      {/* Current Bid */}
      <Card>
        <CardHeader>
          <CardDescription>Current Bid</CardDescription>
          <CardTitle className="text-4xl font-bold" data-testid="text-current-bid">
            {currentBid > 0 
              ? `$${currentBid.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
              : "No bids yet"
            }
          </CardTitle>
          <div className="flex items-center gap-2 mt-2">
            {reserveMet ? (
              <Badge variant="default" className="gap-1 bg-green-600 hover:bg-green-700" data-testid="badge-reserve-status">
                <CheckCircle2 className="h-3 w-3" />
                Reserve Met
              </Badge>
            ) : (
              <Badge variant="secondary" className="gap-1 bg-amber-600 hover:bg-amber-700 text-white" data-testid="badge-reserve-status">
                <AlertCircle className="h-3 w-3" />
                Reserve Not Met
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {listing.auctionEndDate && (
            <AuctionCountdown endDate={new Date(listing.auctionEndDate)} />
          )}
        </CardContent>
      </Card>

      {/* Auction Ended - Winner */}
      {hasEnded && isWinner && (
        <Card className="border-green-500">
          <CardHeader>
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="h-6 w-6 text-green-600" />
              <CardTitle className="text-green-600" data-testid="text-auction-winner">You Won!</CardTitle>
            </div>
            <CardDescription>
              Congratulations! You have the highest bid.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-muted rounded-lg p-4">
              <p className="text-sm text-muted-foreground mb-1">Your Winning Bid</p>
              <p className="text-2xl font-bold" data-testid="text-winning-bid">
                ${currentBid.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>
            <Button
              className="w-full"
              size="lg"
              onClick={onAuctionCheckout}
              disabled={!isAuthenticated || isCheckingOut}
              data-testid="button-auction-checkout"
            >
              {isCheckingOut ? "Processing..." : "Checkout Now"}
            </Button>
            <p className="text-xs text-muted-foreground text-center">
              Complete your purchase to secure this item
            </p>
          </CardContent>
        </Card>
      )}

      {/* Auction Ended - Not Winner */}
      {hasEnded && !isWinner && currentBid > 0 && (
        <Card>
          <CardHeader>
            <CardTitle data-testid="text-auction-ended">Auction Ended</CardTitle>
            <CardDescription>
              This auction has concluded.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-muted rounded-lg p-4">
              <p className="text-sm text-muted-foreground mb-1">Winning Bid</p>
              <p className="text-2xl font-bold" data-testid="text-final-bid">
                ${currentBid.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Place Bid Form */}
      {!hasEnded && (
        <Card>
          <CardHeader>
            <CardTitle>Place a Bid</CardTitle>
            <CardDescription>
              Minimum bid: ${minBid.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={onPlaceBid} className="space-y-4">
              <div>
                <Input
                  type="number"
                  step="0.01"
                  min={minBid}
                  placeholder="Enter your bid"
                  value={bidAmount}
                  onChange={(e) => onBidAmountChange(e.target.value)}
                  disabled={!isAuthenticated || isPlacingBid}
                  data-testid="input-bid-amount"
                />
              </div>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div>
                      <Button
                        type="submit"
                        className="w-full"
                        size="lg"
                        disabled={!isAuthenticated || isPlacingBid || !bidAmount}
                        data-testid="button-place-bid"
                      >
                        {isPlacingBid ? "Placing Bid..." : "Place Bid"}
                      </Button>
                    </div>
                  </TooltipTrigger>
                  {!isAuthenticated && (
                    <TooltipContent>
                      <p>Sign in to bid</p>
                    </TooltipContent>
                  )}
                </Tooltip>
              </TooltipProvider>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Bid History */}
      <Card>
        <CardHeader>
          <CardTitle>Bid History</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoadingBids ? (
            <div className="space-y-2">
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          ) : bids.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground" data-testid="list-bid-history">
              <TrendingUp className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No bids yet. Be the first!</p>
            </div>
          ) : (
            <div className="space-y-2" data-testid="list-bid-history">
              {bids.slice(0, 10).map((bid) => (
                <div
                  key={bid.id}
                  className="flex items-center justify-between p-3 rounded-md bg-muted/50"
                  data-testid={`bid-item-${bid.id}`}
                >
                  <div>
                    <p className="font-medium">
                      {bid.user?.firstName || "Anonymous"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {bid.createdAt ? formatDistanceToNow(new Date(bid.createdAt), { addSuffix: true }) : 'N/A'}
                    </p>
                  </div>
                  <p className="font-bold">
                    ${parseFloat(bid.bidAmount).toLocaleString(undefined, { 
                      minimumFractionDigits: 2, 
                      maximumFractionDigits: 2 
                    })}
                  </p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function AuctionCountdown({ endDate }: { endDate: Date }) {
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(endDate));

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft(endDate));
    }, 1000);

    return () => clearInterval(interval);
  }, [endDate]);

  if (timeLeft.ended) {
    return (
      <Alert data-testid="text-auction-countdown">
        <Clock className="h-4 w-4" />
        <AlertDescription className="font-semibold">
          Auction Ended
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <Alert data-testid="text-auction-countdown">
      <Clock className="h-4 w-4" />
      <AlertDescription>
        <span className="font-semibold">Ends in:</span>{" "}
        {timeLeft.days > 0 && `${timeLeft.days}d `}
        {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
      </AlertDescription>
    </Alert>
  );
}

function calculateTimeLeft(endDate: Date) {
  const now = new Date();
  const secondsLeft = differenceInSeconds(endDate, now);

  if (secondsLeft <= 0) {
    return { ended: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  return { ended: false, days, hours, minutes, seconds };
}

function ListingDetailSkeleton() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8 lg:px-8">
        <Skeleton className="h-6 w-64 mb-6" />
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 space-y-6">
            <Skeleton className="w-full aspect-video rounded-lg" />
            <Skeleton className="h-12 w-3/4" />
            <Card>
              <CardHeader>
                <Skeleton className="h-6 w-32" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-24 w-full" />
              </CardContent>
            </Card>
          </div>
          
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <Skeleton className="h-12 w-48" />
              </CardHeader>
              <CardContent className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
