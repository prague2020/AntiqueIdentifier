import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/useAuth";
import { 
  Camera, 
  Edit, 
  DollarSign, 
  Clock, 
  Tag, 
  Upload, 
  Sparkles, 
  TrendingUp,
  ShieldCheck,
  Lock,
  Package
} from "lucide-react";
import type { Listing } from "@shared/schema";
import { formatDistanceToNow, differenceInDays } from "date-fns";

export default function MarketplacePage() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  // Fetch marketplace listings
  const { data: listings = [], isLoading, isError } = useQuery<Listing[]>({
    queryKey: ["/api/marketplace/listings"],
  });

  const handleStartSelling = () => {
    if (isAuthenticated) {
      setLocation("/inventory");
    } else {
      setLocation("/");
    }
  };

  const scrollToListings = () => {
    const listingsSection = document.getElementById("listings-section");
    if (listingsSection) {
      listingsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Extract unique categories
  const categories = Array.from(new Set(listings.map(l => l.category).filter((c): c is string => !!c)));

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <Link href="/marketplace">
            <div className="flex items-center gap-2 cursor-pointer hover-elevate rounded-md px-2 py-1">
              <Package className="h-7 w-7 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">Antique Market</h1>
            </div>
          </Link>
          <div className="flex items-center gap-4">
            {isAuthenticated && (
              <Link href="/inventory">
                <Button variant="outline" size="sm" data-testid="link-inventory">
                  <Package className="h-4 w-4 mr-2" />
                  My Inventory
                </Button>
              </Link>
            )}
            <Link href="/">
              <Button variant="outline" size="sm" data-testid="link-identify">
                <Camera className="h-4 w-4 mr-2" />
                Identify Item
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-primary/20 via-primary/10 to-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground" data-testid="text-hero-headline">
                Take a Pic. Load it. And Sell
              </h1>
              <h3 className="text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-hero-subheading">
                AI handles the description and pricing. You make the adjustments.
              </h3>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                size="lg" 
                onClick={handleStartSelling}
                data-testid="button-start-selling"
                className="text-lg px-8 py-6 min-h-14"
              >
                Start Selling
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                onClick={scrollToListings}
                data-testid="button-browse-antiques"
                className="text-lg px-8 py-6 min-h-14 bg-background/80 backdrop-blur"
              >
                Browse Antiques
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 pt-8">
              <div className="flex items-center gap-2" data-testid="trust-ai-powered">
                <Sparkles className="h-5 w-5 text-primary" />
                <span className="text-sm text-muted-foreground">AI-Powered Authentication</span>
              </div>
              <div className="flex items-center gap-2" data-testid="trust-secure-payments">
                <Lock className="h-5 w-5 text-primary" />
                <span className="text-sm text-muted-foreground">Secure Payments</span>
              </div>
              <div className="flex items-center gap-2" data-testid="trust-active-listings">
                <ShieldCheck className="h-5 w-5 text-primary" />
                <span className="text-sm text-muted-foreground">
                  {isLoading ? "Loading..." : `${listings.length} Active Listings`}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 sm:py-24 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4" data-testid="text-how-it-works">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4" data-testid="step-upload">
              <div className="flex justify-center">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Camera className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground">1. Upload & Identify</h3>
              <p className="text-muted-foreground">
                Take a photo and our AI identifies your antique
              </p>
            </div>

            <div className="text-center space-y-4" data-testid="step-review">
              <div className="flex justify-center">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Edit className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground">2. Review & List</h3>
              <p className="text-muted-foreground">
                Adjust AI-generated details and set your price
              </p>
            </div>

            <div className="text-center space-y-4" data-testid="step-sell">
              <div className="flex justify-center">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <DollarSign className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground">3. Sell & Earn</h3>
              <p className="text-muted-foreground">
                Connect with buyers and complete secure transactions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Listings Section */}
      <section id="listings-section" className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4" data-testid="text-featured-listings">
              Featured Antiques
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-featured-subtitle">
              Discover authenticated items from trusted sellers
            </p>
          </div>

          {isLoading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <Card key={i} data-testid={`skeleton-listing-${i}`}>
                  <CardContent className="p-0">
                    <Skeleton className="aspect-video w-full rounded-t-lg" />
                  </CardContent>
                  <CardFooter className="flex flex-col items-start gap-2 p-4">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-5 w-24" />
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}

          {isError && (
            <div className="text-center py-12" data-testid="error-listings">
              <p className="text-muted-foreground">Failed to load listings. Please try again later.</p>
            </div>
          )}

          {!isLoading && !isError && listings.length === 0 && (
            <div className="text-center py-12" data-testid="empty-listings">
              <p className="text-muted-foreground mb-4">No listings available yet.</p>
              <Button onClick={handleStartSelling} data-testid="button-be-first-seller">
                Be the first to sell
              </Button>
            </div>
          )}

          {!isLoading && !isError && listings.length > 0 && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {listings.slice(0, 12).map((listing) => (
                  <ListingCard key={listing.id} listing={listing} />
                ))}
              </div>

              {listings.length > 12 && (
                <div className="text-center mt-12">
                  <Link href="/marketplace/browse">
                    <Button variant="outline" size="lg" data-testid="button-view-all-listings">
                      View All Listings
                    </Button>
                  </Link>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Categories Preview */}
      {categories.length > 0 && (
        <section className="py-16 sm:py-24 bg-muted/30 border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4" data-testid="text-browse-categories">
                Browse by Category
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              {categories.slice(0, 12).map((category) => (
                <Link key={category} href={`/marketplace/browse?category=${encodeURIComponent(category)}`}>
                  <Badge 
                    variant="secondary" 
                    className="text-base px-4 py-2 cursor-pointer hover-elevate" 
                    data-testid={`category-${category}`}
                  >
                    {category}
                  </Badge>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer CTA Section */}
      <section className="py-16 sm:py-24 bg-muted/50 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground" data-testid="text-footer-cta">
            Ready to start?
          </h2>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              onClick={handleStartSelling}
              data-testid="button-footer-start-selling"
              className="text-lg px-8 py-6 min-h-14"
            >
              Start Selling
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={scrollToListings}
              data-testid="button-footer-browse"
              className="text-lg px-8 py-6 min-h-14"
            >
              Browse Antiques
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function ListingCard({ listing }: { listing: Listing }) {
  const [, setLocation] = useLocation();
  
  const isAuction = listing.listingType === 'auction';
  const price = listing.price ? Number(listing.price) : null;
  const currentBid = listing.currentBid ? Number(listing.currentBid) : null;

  // Calculate days remaining for auctions
  let daysRemaining: number | null = null;
  let timeRemaining = "";
  if (isAuction && listing.auctionEndDate) {
    const endDate = new Date(listing.auctionEndDate);
    daysRemaining = differenceInDays(endDate, new Date());
    
    if (daysRemaining > 0) {
      timeRemaining = `Ends in ${daysRemaining} day${daysRemaining !== 1 ? 's' : ''}`;
    } else if (daysRemaining === 0) {
      timeRemaining = "Ends today";
    } else {
      timeRemaining = "Auction ended";
    }
  }

  const handleClick = () => {
    setLocation(`/marketplace/${listing.id}`);
  };

  return (
    <Card 
      className="cursor-pointer hover-elevate overflow-hidden transition-all"
      onClick={handleClick}
      data-testid={`card-listing-${listing.id}`}
    >
      <CardContent className="p-0">
        <div className="aspect-video bg-muted relative overflow-hidden">
          {listing.imageUrl ? (
            <img 
              src={listing.imageUrl} 
              alt={listing.itemName}
              className="w-full h-full object-cover"
              data-testid={`img-listing-${listing.id}`}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Package className="h-12 w-12 text-muted-foreground" />
            </div>
          )}
          <div className="absolute top-2 right-2">
            <Badge 
              variant={isAuction ? "default" : "secondary"}
              className="gap-1"
              data-testid={`badge-type-${listing.id}`}
            >
              {isAuction ? (
                <>
                  <Clock className="h-3 w-3" />
                  Auction
                </>
              ) : (
                <>
                  <Tag className="h-3 w-3" />
                  Buy Now
                </>
              )}
            </Badge>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-2 p-4">
        <h3 
          className="font-semibold text-base line-clamp-2 text-foreground w-full" 
          data-testid={`text-name-${listing.id}`}
        >
          {listing.itemName}
        </h3>
        {listing.category && (
          <Badge variant="outline" className="text-xs" data-testid={`badge-category-${listing.id}`}>
            {listing.category}
          </Badge>
        )}
        <div className="w-full">
          {isAuction ? (
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground" data-testid={`text-current-bid-${listing.id}`}>
                Current bid: <span className="font-semibold text-foreground">${currentBid?.toLocaleString() || '0'}</span>
              </p>
              {timeRemaining && (
                <p className="text-xs text-muted-foreground" data-testid={`text-time-remaining-${listing.id}`}>
                  {timeRemaining}
                </p>
              )}
            </div>
          ) : (
            <p className="text-lg font-bold text-foreground" data-testid={`text-price-${listing.id}`}>
              ${price?.toLocaleString() || 'N/A'}
            </p>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
