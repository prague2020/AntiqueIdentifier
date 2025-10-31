import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { AppHeader } from '@/components/app-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Link } from 'wouter';
import { Gavel, Clock, Search, Filter } from 'lucide-react';
import { format, differenceInDays, differenceInHours } from 'date-fns';
import type { ListingWithDetails } from '@shared/schema';

export default function AuctionCatalogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  const { data: listings = [], isLoading } = useQuery<ListingWithDetails[]>({
    queryKey: ['/api/listings/search'],
    queryFn: async () => {
      const params = new URLSearchParams();
      params.set('listingType', 'auction');
      params.set('status', 'active');
      params.set('sortBy', 'auctionEndDate');
      const response = await fetch(`/api/listings/search?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch auctions');
      const data = await response.json();
      return data.listings || [];
    },
  });

  const filteredListings = listings.filter(listing => {
    const matchesSearch = !searchQuery || listing.itemName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !categoryFilter || categoryFilter === 'all' || listing.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const getTimeRemaining = (endDate: string | null) => {
    if (!endDate) return 'No end date';
    const end = new Date(endDate);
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
      <section className="bg-gradient-to-r from-primary/10 via-primary/5 to-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-foreground" data-testid="text-page-title">
              Auction Catalog
            </h1>
            <p className="text-xl text-muted-foreground">
              Classical auction house experience · Live bidding · Authenticated antiques
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search catalog..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                    data-testid="input-search"
                  />
                </div>
              </div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-full md:w-48" data-testid="select-category">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Furniture">Furniture</SelectItem>
                  <SelectItem value="Ceramics">Ceramics</SelectItem>
                  <SelectItem value="Jewelry">Jewelry</SelectItem>
                  <SelectItem value="Art">Art</SelectItem>
                  <SelectItem value="Books">Books</SelectItem>
                  <SelectItem value="Glass">Glass</SelectItem>
                  <SelectItem value="Silver">Silver</SelectItem>
                  <SelectItem value="Textiles">Textiles</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Catalog Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="h-64 w-full" />
                <CardContent className="p-4 space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredListings.length === 0 ? (
          <Card className="p-12 text-center">
            <Gavel className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              No Active Auctions
            </h3>
            <p className="text-muted-foreground">
              Check back soon for upcoming auctions
            </p>
          </Card>
        ) : (
          <div className="space-y-6">
            <div className="text-sm text-muted-foreground">
              Showing {filteredListings.length} lot{filteredListings.length !== 1 ? 's' : ''}
            </div>
            
            <div className="space-y-4">
              {filteredListings.map((listing, index) => (
                <Card 
                  key={listing.id} 
                  className="overflow-hidden hover-elevate active-elevate-2"
                  data-testid={`auction-${listing.id}`}
                >
                  <Link href={`/marketplace/${listing.id}`}>
                    <div className="flex flex-col md:flex-row">
                      {/* Lot Number Banner */}
                      <div className="bg-primary/10 border-r border-border p-6 flex flex-col items-center justify-center md:w-24">
                        <div className="text-xs font-semibold text-muted-foreground mb-1">LOT</div>
                        <div className="text-3xl font-bold text-foreground">{index + 1}</div>
                      </div>

                      {/* Image */}
                      <div className="relative w-full md:w-64 h-64 bg-muted flex-shrink-0">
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

                      {/* Details */}
                      <div className="flex-1 p-6">
                        <div className="space-y-3">
                          <div>
                            {listing.category && (
                              <Badge variant="outline" className="mb-2">
                                {listing.category}
                              </Badge>
                            )}
                            <h3 className="text-xl font-bold text-foreground mb-2">
                              {listing.itemName}
                            </h3>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {listing.description}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-6 pt-2">
                            <div>
                              <div className="text-xs text-muted-foreground mb-1">Current Bid</div>
                              <div className="text-2xl font-bold text-primary">
                                ${parseFloat(listing.currentBid || listing.reservePrice || '0').toLocaleString()}
                              </div>
                            </div>

                            {listing.reservePrice && (
                              <div>
                                <div className="text-xs text-muted-foreground mb-1">Reserve</div>
                                <div className="text-sm font-semibold text-foreground">
                                  ${parseFloat(listing.reservePrice).toLocaleString()}
                                </div>
                              </div>
                            )}

                            <div className="flex items-center gap-2 text-destructive">
                              <Clock className="h-4 w-4" />
                              <span className="text-sm font-semibold">
                                {getTimeRemaining(listing.auctionEndDate)}
                              </span>
                            </div>
                          </div>

                          <div className="pt-2">
                            <Button variant="default" size="lg" data-testid={`button-bid-${listing.id}`}>
                              <Gavel className="h-4 w-4 mr-2" />
                              Place Bid
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
