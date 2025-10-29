import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation, useSearch } from "wouter";
import { AppHeader } from "@/components/app-header";
import { FeaturedCarousel } from "@/components/featured-carousel";
import { ListingCard } from "@/components/listing-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Search, X, SlidersHorizontal, SearchX, ChevronLeft, ChevronRight } from "lucide-react";
import type { ListingWithDetails } from "@shared/schema";

const categories = [
  "Art", "Furniture", "Jewelry", "Ceramics", "Textiles", 
  "Silver", "Glass", "Books", "Collectibles", "Other",
];

export default function MarketplaceBrowsePage() {
  const searchString = useSearch();
  const [, setLocation] = useLocation();

  const params = new URLSearchParams(searchString);
  const [query, setQuery] = useState(params.get('q') || '');
  const [category, setCategory] = useState(params.get('category') || '');
  const [minPrice, setMinPrice] = useState(params.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(params.get('maxPrice') || '');
  const [listingType, setListingType] = useState(params.get('listingType') || '');
  const [sortBy, setSortBy] = useState(params.get('sortBy') || 'createdAt');
  const page = parseInt(params.get('page') || '1');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const limit = 20;
  const offset = (page - 1) * limit;

  const updateURL = (updates: Record<string, string>) => {
    const newParams = new URLSearchParams();
    const current = {
      q: query,
      category,
      minPrice,
      maxPrice,
      listingType,
      sortBy,
      page: page.toString(),
      ...updates,
    };

    Object.entries(current).forEach(([key, value]) => {
      if (value) newParams.set(key, value);
    });

    setLocation(`/marketplace/browse?${newParams.toString()}`);
  };

  const buildSearchURL = () => {
    const searchParams = new URLSearchParams();
    if (query) searchParams.set('q', query);
    if (category) searchParams.set('category', category);
    if (minPrice) searchParams.set('minPrice', minPrice);
    if (maxPrice) searchParams.set('maxPrice', maxPrice);
    if (listingType) searchParams.set('listingType', listingType);
    searchParams.set('sortBy', sortBy);
    searchParams.set('sortOrder', 'desc');
    searchParams.set('limit', limit.toString());
    searchParams.set('offset', offset.toString());
    
    return `/api/listings/search?${searchParams.toString()}`;
  };

  const { data, isLoading, isError } = useQuery<{
    listings: ListingWithDetails[];
    total: number;
    page: number;
    totalPages: number;
  }>({
    queryKey: [buildSearchURL()],
  });

  const handleSearch = () => {
    updateURL({ q: query, page: '1' });
  };

  const handleClearFilters = () => {
    setQuery('');
    setCategory('');
    setMinPrice('');
    setMaxPrice('');
    setListingType('');
    setSortBy('createdAt');
    setLocation('/marketplace/browse');
  };

  const handlePageChange = (newPage: number) => {
    updateURL({ page: newPage.toString() });
  };

  const FilterPanel = () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label>Category</Label>
        <Select
          value={category || 'all'}
          onValueChange={(val) => {
            const newCategory = val === 'all' ? '' : val;
            setCategory(newCategory);
            updateURL({ category: newCategory, page: '1' });
          }}
        >
          <SelectTrigger data-testid="select-category">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Price Range</Label>
        <div className="flex gap-2">
          <Input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            onBlur={() => updateURL({ minPrice, page: '1' })}
            data-testid="input-min-price"
          />
          <Input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            onBlur={() => updateURL({ maxPrice, page: '1' })}
            data-testid="input-max-price"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Listing Type</Label>
        <Select
          value={listingType || 'all'}
          onValueChange={(val) => {
            const newType = val === 'all' ? '' : val;
            setListingType(newType);
            updateURL({ listingType: newType, page: '1' });
          }}
        >
          <SelectTrigger>
            <SelectValue placeholder="All Types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="fixed_price">Fixed Price</SelectItem>
            <SelectItem value="auction">Auction</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Sort By</Label>
        <Select
          value={sortBy}
          onValueChange={(val) => {
            setSortBy(val);
            updateURL({ sortBy: val, page: '1' });
          }}
        >
          <SelectTrigger data-testid="select-sort">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="createdAt">Newest First</SelectItem>
            <SelectItem value="price">Price: Low to High</SelectItem>
            <SelectItem value="auctionEndDate">Ending Soon</SelectItem>
            <SelectItem value="watchCount">Most Watched</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button
        variant="outline"
        className="w-full"
        onClick={handleClearFilters}
        data-testid="button-clear-filters"
      >
        Clear All Filters
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-background" data-testid="page-marketplace">
      <AppHeader />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <FeaturedCarousel />

        <div className="mb-6 space-y-4">
          <h1 className="text-3xl font-bold text-foreground">Browse Antiques</h1>
          
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search for antiques..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="pl-10"
                data-testid="input-search"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <Button onClick={handleSearch}>Search</Button>
            <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden">
                  <SlidersHorizontal className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <FilterPanel />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <aside className="hidden lg:block space-y-6">
            <div className="sticky top-20">
              <h2 className="text-lg font-semibold mb-4">Filters</h2>
              <FilterPanel />
            </div>
          </aside>

          <main className="lg:col-span-3 space-y-4">
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton key={i} className="h-80" />
                ))}
              </div>
            ) : isError ? (
              <div className="text-center py-16">
                <p className="text-muted-foreground">Failed to load listings. Please try again.</p>
              </div>
            ) : data?.listings.length === 0 ? (
              <div className="text-center py-16">
                <SearchX className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <p className="text-lg text-muted-foreground mb-4">
                  No items match your search. Try different filters.
                </p>
                <Button variant="outline" onClick={handleClearFilters}>
                  Clear Filters
                </Button>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center">
                  <p className="text-sm text-muted-foreground">
                    Showing {offset + 1}-{Math.min(offset + limit, data?.total || 0)} of{' '}
                    {data?.total || 0} results
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" data-testid="search-results">
                  {data?.listings.map((listing) => (
                    <ListingCard key={listing.id} listing={listing} />
                  ))}
                </div>

                {data && data.totalPages > 1 && (
                  <div className="flex justify-center items-center gap-2 mt-8">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handlePageChange(page - 1)}
                      disabled={page === 1}
                      data-testid="pagination-prev"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>

                    <div className="flex gap-1">
                      {Array.from({ length: Math.min(5, data.totalPages) }, (_, i) => {
                        let pageNum;
                        if (data.totalPages <= 5) {
                          pageNum = i + 1;
                        } else if (page <= 3) {
                          pageNum = i + 1;
                        } else if (page >= data.totalPages - 2) {
                          pageNum = data.totalPages - 4 + i;
                        } else {
                          pageNum = page - 2 + i;
                        }

                        return (
                          <Button
                            key={pageNum}
                            variant={page === pageNum ? 'default' : 'outline'}
                            size="icon"
                            onClick={() => handlePageChange(pageNum)}
                          >
                            {pageNum}
                          </Button>
                        );
                      })}
                    </div>

                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handlePageChange(page + 1)}
                      disabled={page === data.totalPages}
                      data-testid="pagination-next"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
