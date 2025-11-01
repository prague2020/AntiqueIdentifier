import { Link } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { AppHeader } from '@/components/app-header';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Camera, Gavel, TrendingUp, Shield, Zap, ShoppingCart, Clock } from 'lucide-react';
import { differenceInDays, differenceInHours } from 'date-fns';
import type { ListingWithDetails } from '@shared/schema';
import antiqueImage from '@assets/stock_images/vintage_antique_vase_2fa387f6.jpg';

export default function Landing() {
  // Fetch featured auctions
  const { data: featuredAuctions = [], isLoading: auctionsLoading } = useQuery<ListingWithDetails[]>({
    queryKey: ['/api/listings/featured-auctions'],
    queryFn: async () => {
      const params = new URLSearchParams();
      params.set('listingType', 'auction');
      params.set('status', 'active');
      params.set('sortBy', 'auctionEndDate');
      params.set('limit', '3');
      const response = await fetch(`/api/listings/search?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch auctions');
      const data = await response.json();
      return (data.listings || []).slice(0, 3);
    },
  });

  // Fetch featured catalog items
  const { data: featuredCatalog = [], isLoading: catalogLoading } = useQuery<ListingWithDetails[]>({
    queryKey: ['/api/listings/featured-catalog'],
    queryFn: async () => {
      const params = new URLSearchParams();
      params.set('listingType', 'fixed');
      params.set('status', 'active');
      params.set('sortBy', 'createdAt');
      params.set('limit', '3');
      const response = await fetch(`/api/listings/search?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch catalog');
      const data = await response.json();
      return (data.listings || []).slice(0, 3);
    },
  });

  const getTimeRemaining = (endDate: Date | string | null) => {
    if (!endDate) return 'No end date';
    const end = typeof endDate === 'string' ? new Date(endDate) : endDate;
    const now = new Date();
    const days = differenceInDays(end, now);
    const hours = differenceInHours(end, now) % 24;
    
    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h`;
    return 'Ending soon';
  };
  return (
    <div className="min-h-screen bg-background">
      <AppHeader />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-primary/5 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text Content */}
            <div className="space-y-6">
              <h1 className="text-5xl font-bold text-foreground leading-tight" data-testid="text-hero-title">
                Sell Your Antiques in Seconds
              </h1>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 flex-shrink-0">
                    <Camera className="h-6 w-6 text-primary" />
                  </div>
                  <p className="text-2xl text-foreground">Take a picture</p>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 flex-shrink-0">
                    <Zap className="h-6 w-6 text-primary" />
                  </div>
                  <p className="text-2xl text-foreground">AI does the rest</p>
                </div>
              </div>

              <p className="text-xl text-muted-foreground">
                Our AI instantly identifies, values, and creates professional listings for your antiques and collectibles.
              </p>

              <div className="flex gap-4 pt-4">
                <Link href="/identify">
                  <Button size="lg" className="text-lg px-8" data-testid="button-try-it-out">
                    TRY IT OUT
                  </Button>
                </Link>
                <Link href="/catalog">
                  <Button size="lg" variant="outline" className="text-lg px-8" data-testid="button-browse-catalog">
                    Browse Catalog
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Column - Phone Image */}
            <div className="relative">
              <div className="relative mx-auto max-w-xs">
                {/* Phone Frame */}
                <div className="relative bg-gradient-to-br from-primary/20 to-primary/5 rounded-[2.5rem] p-3 shadow-2xl border-[6px] border-foreground/10">
                  <div className="bg-background rounded-[2rem] overflow-hidden shadow-lg">
                    {/* Phone Screen */}
                    <div className="aspect-[9/16] bg-black relative overflow-hidden">
                      <img 
                        src={antiqueImage} 
                        alt="Antique vase being identified" 
                        className="w-full h-full object-cover"
                      />
                      {/* Overlay UI Elements */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/0" />
                      <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                        <div className="bg-white/10 backdrop-blur-md rounded-lg p-3 mb-3">
                          <p className="text-sm font-medium mb-1">Analyzing...</p>
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 flex-1 bg-white/20 rounded-full overflow-hidden">
                              <div className="h-full bg-primary rounded-full w-3/4" />
                            </div>
                            <span className="text-xs">75%</span>
                          </div>
                        </div>
                        <div className="flex justify-center">
                          <div className="w-14 h-14 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center">
                            <Camera className="h-7 w-7 text-primary-foreground" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Floating Badge */}
                <div className="absolute -right-4 top-1/2 transform -translate-y-1/2 bg-primary text-primary-foreground px-4 py-2 rounded-full shadow-lg font-semibold">
                  Instant AI Analysis
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
            Three Ways to Buy & Sell
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Catalog */}
            <Card className="hover-elevate">
              <CardContent className="p-6 text-center space-y-4">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mx-auto">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Catalog</h3>
                <p className="text-muted-foreground">
                  Buy quality antiques at fixed prices. Authenticated items with instant purchase.
                </p>
                <Link href="/catalog">
                  <Button variant="outline" className="w-full" data-testid="button-view-catalog">
                    View Catalog
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Auctions */}
            <Card className="hover-elevate">
              <CardContent className="p-6 text-center space-y-4">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mx-auto">
                  <Gavel className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Auctions</h3>
                <p className="text-muted-foreground">
                  Bid on exceptional pieces. Live auctions with real-time bidding.
                </p>
                <Link href="/auctions">
                  <Button variant="outline" className="w-full" data-testid="button-view-auctions">
                    View Auctions
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Invest */}
            <Card className="hover-elevate">
              <CardContent className="p-6 text-center space-y-4">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mx-auto">
                  <TrendingUp className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Invest</h3>
                <p className="text-muted-foreground">
                  Own shares in museum-quality antiques. Fractional ownership made easy.
                </p>
                <Link href="/invest">
                  <Button variant="outline" className="w-full" data-testid="button-view-investments">
                    View Investments
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
            How It Works
          </h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center space-y-3">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground mx-auto text-xl font-bold">
                1
              </div>
              <h3 className="font-semibold text-foreground">Upload Photo</h3>
              <p className="text-sm text-muted-foreground">
                Take a picture with your phone or upload from your computer
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground mx-auto text-xl font-bold">
                2
              </div>
              <h3 className="font-semibold text-foreground">AI Identifies</h3>
              <p className="text-sm text-muted-foreground">
                Our advanced AI analyzes and identifies your item instantly
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground mx-auto text-xl font-bold">
                3
              </div>
              <h3 className="font-semibold text-foreground">Choose Listing Type</h3>
              <p className="text-sm text-muted-foreground">
                List for fixed-price sale or create an auction
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground mx-auto text-xl font-bold">
                4
              </div>
              <h3 className="font-semibold text-foreground">Get Paid</h3>
              <p className="text-sm text-muted-foreground">
                Secure payment processing with automatic payouts
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-4xl font-bold text-foreground">
            Ready to Start Selling?
          </h2>
          <p className="text-xl text-muted-foreground">
            Join thousands of collectors and dealers using our platform
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/identify">
              <Button size="lg" className="text-lg px-8" data-testid="button-get-started">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Auctions Section */}
      {!auctionsLoading && featuredAuctions.length > 0 && (
        <section className="py-16 bg-muted/30 border-t border-border">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-foreground">Live Auctions</h2>
              <Link href="/auctions">
                <Button variant="outline" data-testid="button-view-all-auctions">
                  View All Auctions
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredAuctions.map((listing) => (
                <Link key={listing.id} href={`/marketplace/${listing.id}`}>
                  <Card className="overflow-hidden hover-elevate active-elevate-2" data-testid={`featured-auction-${listing.id}`}>
                    <div className="relative h-48 bg-muted">
                      {listing.imageUrl ? (
                        <img
                          src={listing.imageUrl}
                          alt={listing.itemName}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-muted-foreground">
                          No Image
                        </div>
                      )}
                      <Badge className="absolute bottom-2 right-2 bg-destructive text-destructive-foreground">
                        <Clock className="h-3 w-3 mr-1" />
                        {getTimeRemaining(listing.auctionEndDate)}
                      </Badge>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-bold text-lg mb-1 line-clamp-1">{listing.itemName}</h3>
                      {listing.category && (
                        <Badge variant="outline" className="mb-2">{listing.category}</Badge>
                      )}
                      <div className="flex items-baseline gap-2">
                        <span className="text-sm text-muted-foreground">Current Bid:</span>
                        <span className="text-xl font-bold text-primary">
                          ${parseFloat(listing.currentBid || listing.reservePrice || '0').toLocaleString()}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Catalog Items Section */}
      {!catalogLoading && featuredCatalog.length > 0 && (
        <section className="py-16 border-t border-border">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-foreground">Top Items For Sale</h2>
              <Link href="/catalog">
                <Button variant="outline" data-testid="button-view-all-catalog">
                  View All Items
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredCatalog.map((listing) => (
                <Link key={listing.id} href={`/marketplace/${listing.id}`}>
                  <Card className="overflow-hidden hover-elevate active-elevate-2" data-testid={`featured-catalog-${listing.id}`}>
                    <div className="relative h-48 bg-muted">
                      {listing.imageUrl ? (
                        <img
                          src={listing.imageUrl}
                          alt={listing.itemName}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-muted-foreground">
                          No Image
                        </div>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-bold text-lg mb-1 line-clamp-1">{listing.itemName}</h3>
                      {listing.category && (
                        <Badge variant="outline" className="mb-2">{listing.category}</Badge>
                      )}
                      <div className="flex items-center justify-between">
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl font-bold text-primary">
                            ${parseFloat(listing.price || '0').toLocaleString()}
                          </span>
                        </div>
                        <Button variant="default" size="sm">
                          <ShoppingCart className="h-4 w-4 mr-1" />
                          Buy Now
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
