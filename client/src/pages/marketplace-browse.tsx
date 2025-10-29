import { useState, useMemo, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { 
  Camera, 
  Package, 
  Clock, 
  Tag, 
  Search, 
  X,
  SlidersHorizontal,
  SearchX,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import type { Listing } from "@shared/schema";
import { differenceInDays } from "date-fns";

const ITEMS_PER_PAGE = 24;

type SortOption = "recent" | "price-asc" | "price-desc" | "ending-soon";

export default function MarketplaceBrowsePage() {
  const [location, setLocation] = useLocation();
  
  // Parse URL query params
  const searchParams = new URLSearchParams(location.split('?')[1] || '');
  
  // Filter states
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    searchParams.get('category')?.split(',').filter(Boolean) || []
  );
  const [priceMin, setPriceMin] = useState(searchParams.get('minPrice') || '');
  const [priceMax, setPriceMax] = useState(searchParams.get('maxPrice') || '');
  const [listingType, setListingType] = useState<string>(searchParams.get('type') || 'all');
  const [sortBy, setSortBy] = useState<SortOption>((searchParams.get('sort') as SortOption) || 'recent');
  const [currentPage, setCurrentPage] = useState(1);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Fetch marketplace listings
  const { data: listings = [], isLoading, isError } = useQuery<Listing[]>({
    queryKey: ["/api/marketplace/listings"],
  });

  // Extract unique categories with counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    listings.forEach(listing => {
      if (listing.category) {
        counts[listing.category] = (counts[listing.category] || 0) + 1;
      }
    });
    return counts;
  }, [listings]);

  const categories = Object.keys(categoryCounts).sort();

  // Apply filters and sorting
  const filteredAndSortedListings = useMemo(() => {
    let filtered = [...listings];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(listing => 
        listing.itemName?.toLowerCase().includes(query) ||
        listing.description?.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategories.length > 0) {
      filtered = filtered.filter(listing => 
        listing.category && selectedCategories.includes(listing.category)
      );
    }

    // Price range filter
    const min = priceMin ? parseFloat(priceMin) : null;
    const max = priceMax ? parseFloat(priceMax) : null;
    
    if (min !== null || max !== null) {
      filtered = filtered.filter(listing => {
        const price = listing.listingType === 'auction' 
          ? (listing.currentBid ? Number(listing.currentBid) : 0)
          : (listing.price ? Number(listing.price) : 0);
        
        if (min !== null && price < min) return false;
        if (max !== null && price > max) return false;
        return true;
      });
    }

    // Listing type filter
    if (listingType === 'fixed-price') {
      filtered = filtered.filter(listing => listing.listingType === 'fixed-price');
    } else if (listingType === 'auction') {
      filtered = filtered.filter(listing => listing.listingType === 'auction');
    }

    // Sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-asc': {
          const priceA = a.listingType === 'auction' 
            ? Number(a.currentBid || 0) 
            : Number(a.price || 0);
          const priceB = b.listingType === 'auction' 
            ? Number(b.currentBid || 0) 
            : Number(b.price || 0);
          return priceA - priceB;
        }
        case 'price-desc': {
          const priceA = a.listingType === 'auction' 
            ? Number(a.currentBid || 0) 
            : Number(a.price || 0);
          const priceB = b.listingType === 'auction' 
            ? Number(b.currentBid || 0) 
            : Number(b.price || 0);
          return priceB - priceA;
        }
        case 'ending-soon': {
          // Auctions first, sorted by end date
          if (a.listingType === 'auction' && b.listingType !== 'auction') return -1;
          if (a.listingType !== 'auction' && b.listingType === 'auction') return 1;
          if (a.listingType === 'auction' && b.listingType === 'auction') {
            const dateA = a.auctionEndDate ? new Date(a.auctionEndDate).getTime() : Infinity;
            const dateB = b.auctionEndDate ? new Date(b.auctionEndDate).getTime() : Infinity;
            return dateA - dateB;
          }
          return 0;
        }
        case 'recent':
        default: {
          const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
          return dateB - dateA;
        }
      }
    });

    return filtered;
  }, [listings, searchQuery, selectedCategories, priceMin, priceMax, listingType, sortBy]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedListings.length / ITEMS_PER_PAGE);
  const paginatedListings = filteredAndSortedListings.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery) params.set('search', searchQuery);
    if (selectedCategories.length > 0) params.set('category', selectedCategories.join(','));
    if (priceMin) params.set('minPrice', priceMin);
    if (priceMax) params.set('maxPrice', priceMax);
    if (listingType !== 'all') params.set('type', listingType);
    if (sortBy !== 'recent') params.set('sort', sortBy);
    
    const queryString = params.toString();
    const newPath = queryString ? `/marketplace/browse?${queryString}` : '/marketplace/browse';
    
    if (location !== newPath) {
      window.history.replaceState({}, '', newPath);
    }
  }, [searchQuery, selectedCategories, priceMin, priceMax, listingType, sortBy]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategories, priceMin, priceMax, listingType, sortBy]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setPriceMin('');
    setPriceMax('');
    setListingType('all');
    setSortBy('recent');
    setCurrentPage(1);
  };

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const hasActiveFilters = 
    searchQuery || 
    selectedCategories.length > 0 || 
    priceMin || 
    priceMax || 
    listingType !== 'all';

  const FiltersContent = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Filters</h3>
      </div>

      {/* Category Filter */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-semibold">Category</Label>
          {selectedCategories.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedCategories([])}
              className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground"
            >
              Clear
            </Button>
          )}
        </div>
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {categories.map(category => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={`category-${category}`}
                checked={selectedCategories.includes(category)}
                onCheckedChange={() => toggleCategory(category)}
                data-testid={`filter-category-${category}`}
              />
              <Label
                htmlFor={`category-${category}`}
                className="text-sm font-normal cursor-pointer flex-1"
              >
                {category} ({categoryCounts[category]})
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="space-y-3">
        <Label className="text-sm font-semibold">Price Range</Label>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label htmlFor="price-min" className="text-xs text-muted-foreground">Min</Label>
            <div className="relative mt-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
              <Input
                id="price-min"
                type="number"
                placeholder="0"
                value={priceMin}
                onChange={(e) => setPriceMin(e.target.value)}
                className="pl-6"
                data-testid="input-price-min"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="price-max" className="text-xs text-muted-foreground">Max</Label>
            <div className="relative mt-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
              <Input
                id="price-max"
                type="number"
                placeholder="Any"
                value={priceMax}
                onChange={(e) => setPriceMax(e.target.value)}
                className="pl-6"
                data-testid="input-price-max"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Listing Type Filter */}
      <div className="space-y-3">
        <Label className="text-sm font-semibold">Listing Type</Label>
        <RadioGroup value={listingType} onValueChange={setListingType} data-testid="filter-listing-type">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="all" id="type-all" />
            <Label htmlFor="type-all" className="text-sm font-normal cursor-pointer">All</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="fixed-price" id="type-fixed" />
            <Label htmlFor="type-fixed" className="text-sm font-normal cursor-pointer">Fixed-Price Only</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="auction" id="type-auction" />
            <Label htmlFor="type-auction" className="text-sm font-normal cursor-pointer">Auctions Only</Label>
          </div>
        </RadioGroup>
      </div>

      {/* Sort */}
      <div className="space-y-3">
        <Label htmlFor="sort" className="text-sm font-semibold">Sort By</Label>
        <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortOption)}>
          <SelectTrigger data-testid="select-sort">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="recent">Recently Listed</SelectItem>
            <SelectItem value="price-asc">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
            <SelectItem value="ending-soon">Ending Soon</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Clear All Filters */}
      {hasActiveFilters && (
        <Button
          variant="outline"
          onClick={handleClearFilters}
          className="w-full"
          data-testid="button-clear-filters"
        >
          Clear All Filters
        </Button>
      )}
    </div>
  );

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
            <Link href="/">
              <Button variant="outline" size="sm" data-testid="link-identify">
                <Camera className="h-4 w-4 mr-2" />
                Identify Item
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Browse Antiques</h1>
          <p className="text-lg text-muted-foreground">
            Discover authenticated items from trusted sellers
          </p>
        </div>

        <div className="flex gap-8">
          {/* Desktop Filters Sidebar */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="sticky top-24">
              <FiltersContent />
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="flex-1 min-w-0">
            {/* Search Bar */}
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search by name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-10"
                  data-testid="input-search"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>
            </div>

            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-muted-foreground">
                Showing {paginatedListings.length} of {filteredAndSortedListings.length} items
              </p>
              
              {/* Mobile Filter Button */}
              <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="lg:hidden" data-testid="button-mobile-filters">
                    <SlidersHorizontal className="h-4 w-4 mr-2" />
                    Filters
                    {hasActiveFilters && (
                      <Badge variant="default" className="ml-2 h-5 w-5 p-0 flex items-center justify-center">
                        {[
                          selectedCategories.length > 0 ? 1 : 0,
                          priceMin || priceMax ? 1 : 0,
                          listingType !== 'all' ? 1 : 0
                        ].reduce((a, b) => a + b, 0)}
                      </Badge>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 overflow-y-auto">
                  <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6">
                    <FiltersContent />
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {/* Loading State */}
            {isLoading && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...Array(12)].map((_, i) => (
                  <Card key={i}>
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

            {/* Error State */}
            {isError && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Failed to load listings. Please try again later.</p>
              </div>
            )}

            {/* Empty State */}
            {!isLoading && !isError && filteredAndSortedListings.length === 0 && (
              <div className="text-center py-16">
                <SearchX className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">No listings found</h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your filters or search query
                </p>
                {hasActiveFilters && (
                  <Button onClick={handleClearFilters} data-testid="button-clear-filters-empty">
                    Clear Filters
                  </Button>
                )}
              </div>
            )}

            {/* Listings Grid */}
            {!isLoading && !isError && paginatedListings.length > 0 && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {paginatedListings.map((listing) => (
                    <ListingCard key={listing.id} listing={listing} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-8">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      data-testid="button-prev-page"
                    >
                      <ChevronLeft className="h-4 w-4 mr-1" />
                      Previous
                    </Button>
                    
                    <div className="flex items-center gap-2">
                      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                        let pageNum: number;
                        if (totalPages <= 5) {
                          pageNum = i + 1;
                        } else if (currentPage <= 3) {
                          pageNum = i + 1;
                        } else if (currentPage >= totalPages - 2) {
                          pageNum = totalPages - 4 + i;
                        } else {
                          pageNum = currentPage - 2 + i;
                        }
                        
                        return (
                          <Button
                            key={pageNum}
                            variant={currentPage === pageNum ? "default" : "outline"}
                            size="sm"
                            onClick={() => setCurrentPage(pageNum)}
                            className="min-w-9"
                          >
                            {pageNum}
                          </Button>
                        );
                      })}
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                      data-testid="button-next-page"
                    >
                      Next
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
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
