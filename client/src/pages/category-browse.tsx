import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Link } from 'wouter';
import { Package, TrendingUp, ArrowRight } from 'lucide-react';

const CATEGORIES = [
  { name: 'Furniture', icon: '🪑', description: 'Vintage and antique furniture pieces' },
  { name: 'Ceramics', icon: '🏺', description: 'Pottery, porcelain, and ceramic art' },
  { name: 'Jewelry', icon: '💍', description: 'Fine and costume jewelry' },
  { name: 'Art', icon: '🖼️', description: 'Paintings, prints, and sculptures' },
  { name: 'Books', icon: '📚', description: 'Rare and collectible books' },
  { name: 'Textiles', icon: '🧵', description: 'Vintage fabrics, quilts, and tapestries' },
  { name: 'Glass', icon: '🍷', description: 'Art glass and glassware' },
  { name: 'Metalwork', icon: '⚒️', description: 'Silver, bronze, and metal objects' },
];

type Listing = {
  id: number;
  title: string;
  listingType: string;
  price: string | null;
  currentBid: string | null;
  imageUrl: string | null;
  category: string | null;
};

interface CategoryStats {
  category: string;
  count: number;
  averagePrice: string;
}

export default function CategoryBrowsePage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const { data: categoryStats = [], isLoading: isLoadingStats } = useQuery<CategoryStats[]>({
    queryKey: ['/api/categories/stats'],
    queryFn: async () => {
      const response = await fetch('/api/categories/stats');
      if (!response.ok) throw new Error('Failed to fetch category stats');
      return response.json();
    },
  });

  const { data: listings = [], isLoading: isLoadingListings } = useQuery<Listing[]>({
    queryKey: ['/api/listings', 'category', selectedCategory],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (selectedCategory) params.set('category', selectedCategory);
      params.set('status', 'active');
      params.set('limit', '12');
      const response = await fetch(`/api/listings/search?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch listings');
      const data = await response.json();
      return data.listings || [];
    },
    enabled: !!selectedCategory,
  });

  const getCategoryCount = (category: string) => {
    const stat = categoryStats.find(s => s.category === category);
    return stat?.count || 0;
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2" data-testid="text-page-title">
            Browse by Category
          </h1>
          <p className="text-muted-foreground">
            Explore our collection of antiques and collectibles
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {CATEGORIES.map((category) => (
            <Card
              key={category.name}
              className={`p-6 cursor-pointer hover-elevate active-elevate-2 transition-all ${
                selectedCategory === category.name ? 'border-primary border-2' : ''
              }`}
              onClick={() => setSelectedCategory(category.name)}
              data-testid={`category-${category.name.toLowerCase()}`}
            >
              <div className="text-4xl mb-3">{category.icon}</div>
              <h3 className="font-semibold text-foreground mb-1">{category.name}</h3>
              <p className="text-sm text-muted-foreground mb-2">{category.description}</p>
              {isLoadingStats ? (
                <Skeleton className="h-4 w-16" />
              ) : (
                <p className="text-xs text-primary font-semibold">
                  {getCategoryCount(category.name)} items
                </p>
              )}
            </Card>
          ))}
        </div>

        {/* Selected Category Listings */}
        {selectedCategory && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground" data-testid="text-category-title">
                {selectedCategory} Collection
              </h2>
              <Link href={`/marketplace/browse?category=${selectedCategory}`}>
                <Button variant="outline" data-testid="button-view-all">
                  View All
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>

            {isLoadingListings ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <Card key={i} className="p-4">
                    <Skeleton className="h-48 w-full mb-3" />
                    <Skeleton className="h-4 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-1/2" />
                  </Card>
                ))}
              </div>
            ) : listings.length === 0 ? (
              <Card className="p-12 text-center">
                <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  No Items in This Category
                </h3>
                <p className="text-muted-foreground">
                  Check back soon for new listings
                </p>
              </Card>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {listings.map((listing) => (
                  <Link key={listing.id} href={`/marketplace/${listing.id}`}>
                    <Card 
                      className="p-4 hover-elevate active-elevate-2 cursor-pointer" 
                      data-testid={`listing-${listing.id}`}
                    >
                      <div className="aspect-square bg-muted rounded-md mb-3 flex items-center justify-center overflow-hidden">
                        {listing.imageUrl ? (
                          <img
                            src={listing.imageUrl}
                            alt={listing.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Package className="h-12 w-12 text-muted-foreground" />
                        )}
                      </div>
                      <h3 className="font-semibold text-sm text-foreground line-clamp-2 mb-2">
                        {listing.title}
                      </h3>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-primary">
                          ${listing.listingType === 'auction' ? listing.currentBid || listing.price : listing.price}
                        </span>
                        {listing.listingType === 'auction' && (
                          <span className="text-xs text-muted-foreground">Auction</span>
                        )}
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Trending Categories */}
        {!selectedCategory && categoryStats.length > 0 && (
          <div className="mt-12">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="h-5 w-5 text-primary" />
              <h2 className="text-2xl font-bold text-foreground">Trending Categories</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {categoryStats
                .sort((a, b) => b.count - a.count)
                .slice(0, 3)
                .map((stat) => (
                  <Card 
                    key={stat.category} 
                    className="p-6 hover-elevate active-elevate-2 cursor-pointer"
                    onClick={() => setSelectedCategory(stat.category)}
                    data-testid={`trending-${stat.category.toLowerCase()}`}
                  >
                    <h3 className="text-lg font-semibold text-foreground mb-2">{stat.category}</h3>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>{stat.count} listings</span>
                      <span>Avg: ${parseFloat(stat.averagePrice).toFixed(0)}</span>
                    </div>
                  </Card>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
