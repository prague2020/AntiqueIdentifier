import { Link } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { AppHeader } from '@/components/app-header';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Camera, Gavel, TrendingUp, Shield, Zap, ShoppingCart, Clock, MapPin, ExternalLink, Gem, Building2, Award } from 'lucide-react';
import { differenceInDays, differenceInHours, format } from 'date-fns';
import type { ListingWithDetails, FractionalAsset } from '@shared/schema';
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

  // Fetch the newest upcoming auction (lot auction)
  const { data: featuredLotAuction, isLoading: lotAuctionLoading } = useQuery<ListingWithDetails | null>({
    queryKey: ['/api/listings/featured-lot-auction'],
    queryFn: async () => {
      const params = new URLSearchParams();
      params.set('listingType', 'auction');
      params.set('status', 'active');
      params.set('sortBy', 'createdAt');
      params.set('sortOrder', 'desc');
      params.set('limit', '1');
      const response = await fetch(`/api/listings/search?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch auction');
      const data = await response.json();
      return data.listings?.[0] || null;
    },
  });

  // Fetch showcase items
  const { data: showcaseItems = [], isLoading: showcaseLoading } = useQuery<ListingWithDetails[]>({
    queryKey: ['/api/listings/showcase'],
    queryFn: async () => {
      const params = new URLSearchParams();
      params.set('status', 'active');
      params.set('sortBy', 'createdAt');
      params.set('limit', '6');
      const response = await fetch(`/api/listings/search?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch showcase');
      const data = await response.json();
      return (data.listings || []).slice(0, 6);
    },
  });

  // Fetch investments preview (up to 10)
  const { data: investments = [], isLoading: investmentsLoading } = useQuery<FractionalAsset[]>({
    queryKey: ['/api/fractional-assets/preview'],
    queryFn: async () => {
      const response = await fetch('/api/fractional-assets?status=active&limit=10');
      if (!response.ok) throw new Error('Failed to fetch investments');
      return await response.json();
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
    <div className="min-h-screen bg-background flex flex-col">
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

      {/* Live Auctions Section */}
      <section className="py-16 bg-muted/30 border-b border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-foreground">Live Auctions</h2>
            <Link href="/auctions">
              <Button variant="outline" data-testid="button-view-all-auctions">
                View All Auctions
              </Button>
            </Link>
          </div>
          
          {auctionsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <Skeleton key={i} className="h-72 rounded-lg" />
              ))}
            </div>
          ) : featuredAuctions.length > 0 ? (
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
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <Gavel className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No live auctions at the moment</p>
            </div>
          )}
        </div>
      </section>

      {/* Top Items For Sale Section */}
      <section className="py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-foreground">Top Items For Sale</h2>
            <Link href="/catalog">
              <Button variant="outline" data-testid="button-view-all-catalog">
                View All Items
              </Button>
            </Link>
          </div>
          
          {catalogLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <Skeleton key={i} className="h-72 rounded-lg" />
              ))}
            </div>
          ) : featuredCatalog.length > 0 ? (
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
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <ShoppingCart className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No items for sale at the moment</p>
            </div>
          )}
        </div>
      </section>

      {/* Showcase Section */}
      <section className="py-16 bg-muted/30 border-b border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">
              <Gem className="h-3 w-3 mr-1" />
              Curated Collection
            </Badge>
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Featured Showcase
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover exceptional antiques hand-selected by our experts. Each piece tells a unique story.
            </p>
          </div>
          
          {showcaseLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Skeleton key={i} className="aspect-square rounded-lg" />
              ))}
            </div>
          ) : showcaseItems.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {showcaseItems.map((item) => (
                <Link key={item.id} href={`/marketplace/${item.id}`}>
                  <div className="group relative aspect-square overflow-hidden rounded-lg bg-muted hover-elevate" data-testid={`showcase-item-${item.id}`}>
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.itemName}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-muted-foreground">
                        No Image
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform">
                      <h3 className="font-semibold line-clamp-1">{item.itemName}</h3>
                      <p className="text-sm text-white/80">
                        ${parseFloat(item.price || item.reservePrice || '0').toLocaleString()}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <Gem className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No showcase items available yet</p>
            </div>
          )}
          
          <div className="text-center mt-8">
            <Link href="/catalog">
              <Button size="lg" variant="outline" data-testid="button-explore-all">
                Explore All Items
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Lot Auction Section */}
      <section className="py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="default" className="mb-4">
              <Gavel className="h-3 w-3 mr-1" />
              Newest Auction
            </Badge>
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Featured Lot Auction
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Don't miss our newest auction. Rare pieces, competitive bidding, exceptional value.
            </p>
          </div>
          
          {lotAuctionLoading ? (
            <div className="max-w-3xl mx-auto">
              <Skeleton className="h-96 rounded-lg" />
            </div>
          ) : featuredLotAuction ? (
            <Link href={`/marketplace/${featuredLotAuction.id}`}>
              <Card className="max-w-3xl mx-auto overflow-hidden hover-elevate active-elevate-2" data-testid="featured-lot-auction">
                <div className="grid md:grid-cols-2">
                  <div className="relative h-64 md:h-auto bg-muted">
                    {featuredLotAuction.imageUrl ? (
                      <img
                        src={featuredLotAuction.imageUrl}
                        alt={featuredLotAuction.itemName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-muted-foreground">
                        No Image
                      </div>
                    )}
                    <Badge className="absolute top-4 left-4 bg-destructive text-destructive-foreground">
                      <Clock className="h-3 w-3 mr-1" />
                      {getTimeRemaining(featuredLotAuction.auctionEndDate)}
                    </Badge>
                  </div>
                  <CardContent className="p-6 flex flex-col justify-center space-y-4">
                    <div>
                      {featuredLotAuction.category && (
                        <Badge variant="outline" className="mb-2">{featuredLotAuction.category}</Badge>
                      )}
                      <h3 className="text-2xl font-bold text-foreground">{featuredLotAuction.itemName}</h3>
                    </div>
                    {featuredLotAuction.description && (
                      <p className="text-muted-foreground line-clamp-3">{featuredLotAuction.description}</p>
                    )}
                    <div className="space-y-2">
                      <div className="flex items-baseline gap-2">
                        <span className="text-sm text-muted-foreground">Current Bid:</span>
                        <span className="text-3xl font-bold text-primary">
                          ${parseFloat(featuredLotAuction.currentBid || featuredLotAuction.reservePrice || '0').toLocaleString()}
                        </span>
                      </div>
                      {featuredLotAuction.auctionEndDate && (
                        <p className="text-sm text-muted-foreground">
                          Ends: {format(new Date(featuredLotAuction.auctionEndDate), 'PPP p')}
                        </p>
                      )}
                    </div>
                    <Button size="lg" className="w-full">
                      <Gavel className="h-4 w-4 mr-2" />
                      Place a Bid
                    </Button>
                  </CardContent>
                </div>
              </Card>
            </Link>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <Gavel className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No upcoming auctions at this time</p>
              <Link href="/auctions" className="mt-4 inline-block">
                <Button variant="outline">View Past Auctions</Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Investments Preview Section */}
      <section className="py-16 bg-muted/30 border-b border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <Badge variant="outline" className="mb-2">
                <TrendingUp className="h-3 w-3 mr-1" />
                Fractional Ownership
              </Badge>
              <h2 className="text-3xl font-bold text-foreground">
                Investment Opportunities
              </h2>
            </div>
            <Link href="/invest">
              <Button data-testid="button-view-all-investments">
                View All Investments
              </Button>
            </Link>
          </div>
          
          {investmentsLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[...Array(10)].map((_, i) => (
                <Skeleton key={i} className="h-32 rounded-lg" />
              ))}
            </div>
          ) : investments.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {investments.slice(0, 10).map((asset) => (
                <Link key={asset.id} href={`/invest/${asset.id}`}>
                  <Card className="overflow-hidden hover-elevate active-elevate-2 h-full" data-testid={`investment-${asset.id}`}>
                    <div className="relative h-24 bg-muted">
                      {asset.imageUrl ? (
                        <img
                          src={asset.imageUrl}
                          alt={asset.itemName}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-muted-foreground">
                          <Building2 className="h-8 w-8 opacity-50" />
                        </div>
                      )}
                      <Badge className="absolute top-1 right-1 text-xs bg-primary/90 px-1.5 py-0.5">
                        {asset.assetType === 'nft' ? 'NFT' : 'Cash'}
                      </Badge>
                    </div>
                    <CardContent className="p-2">
                      <h3 className="font-semibold text-sm line-clamp-1">{asset.itemName}</h3>
                      <p className="text-xs text-primary font-medium">
                        ${parseFloat(asset.pricePerShare || '0').toLocaleString()}/share
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <TrendingUp className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No investment opportunities available yet</p>
            </div>
          )}
        </div>
      </section>

      {/* Metti Fine Arts Gallery Section */}
      <section className="py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge variant="outline" className="mb-2">
                <Award className="h-3 w-3 mr-1" />
                Our Gallery Partner
              </Badge>
              <h2 className="text-3xl font-bold text-foreground">
                Metti Fine Arts Gallery
              </h2>
              <p className="text-lg text-muted-foreground">
                Visit our partner gallery for an in-person experience of exceptional antiques and fine arts. 
                Our curators bring decades of expertise in authenticating and valuing rare collectibles.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
                  <span>Premium antiques, fine arts, and rare collectibles</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Award className="h-5 w-5 text-primary flex-shrink-0" />
                  <span>Expert authentication and valuation services</span>
                </div>
              </div>
              <a 
                href="https://mettiart.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block"
              >
                <Button size="lg" variant="outline" data-testid="button-visit-gallery">
                  Visit Gallery Website
                  <ExternalLink className="h-4 w-4 ml-2" />
                </Button>
              </a>
            </div>
            <div className="relative">
              <Card className="p-8 bg-gradient-to-br from-primary/5 to-primary/10">
                <div className="text-center space-y-4">
                  <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                    <Building2 className="h-12 w-12 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">Metti Fine Arts</h3>
                  <p className="text-muted-foreground">
                    Where art meets history
                  </p>
                  <div className="pt-4 border-t border-border">
                    <a 
                      href="https://mettiart.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary font-medium hover:underline flex items-center justify-center gap-2"
                    >
                      mettiart.com
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/50 border-t border-border mt-auto">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="md:col-span-2 space-y-4">
              <h3 className="text-xl font-bold text-foreground">Metti Art</h3>
              <p className="text-muted-foreground max-w-md">
                AI-powered antique marketplace. Identify, buy, sell, and invest in rare antiques and collectibles.
              </p>
              <div className="flex items-center gap-4">
                <a 
                  href="https://mettiart.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <Building2 className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Marketplace</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/catalog" className="text-muted-foreground hover:text-primary transition-colors">
                    Catalog
                  </Link>
                </li>
                <li>
                  <Link href="/auctions" className="text-muted-foreground hover:text-primary transition-colors">
                    Auctions
                  </Link>
                </li>
                <li>
                  <Link href="/invest" className="text-muted-foreground hover:text-primary transition-colors">
                    Investments
                  </Link>
                </li>
                <li>
                  <Link href="/identify" className="text-muted-foreground hover:text-primary transition-colors">
                    AI Identifier
                  </Link>
                </li>
              </ul>
            </div>

            {/* Gallery Info */}
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Metti Fine Arts Gallery</h4>
              <ul className="space-y-2">
                <li>
                  <a 
                    href="https://mettiart.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
                  >
                    <ExternalLink className="h-4 w-4" />
                    mettiart.com
                  </a>
                </li>
                <li className="text-muted-foreground text-sm">
                  Expert authentication
                </li>
                <li className="text-muted-foreground text-sm">
                  In-person gallery experience
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>
              &copy; {new Date().getFullYear()} Metti Art. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
