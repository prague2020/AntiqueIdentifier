import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Package } from 'lucide-react';
import { Link } from 'wouter';

type Listing = {
  id: number;
  title: string;
  listingType: string;
  price: string | null;
  currentBid: string | null;
  imageUrl: string | null;
  category: string | null;
};

interface SimilarItemsProps {
  listingId: number;
  category: string | null;
}

export function SimilarItems({ listingId, category }: SimilarItemsProps) {
  const { data: similarListings = [], isLoading } = useQuery<Listing[]>({
    queryKey: ['/api/listings/similar', listingId],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (category) params.set('category', category);
      const response = await fetch(`/api/listings/${listingId}/similar?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch similar items');
      return response.json();
    },
  });

  if (isLoading) {
    return (
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Similar Items</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="p-4">
              <Skeleton className="h-32 w-full mb-3" />
              <Skeleton className="h-4 w-3/4 mb-2" />
              <Skeleton className="h-4 w-1/2" />
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (similarListings.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4" data-testid="section-similar-items">
      <h2 className="text-2xl font-bold text-foreground">You Might Also Like</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {similarListings.map((listing) => (
          <Link key={listing.id} href={`/marketplace/${listing.id}`}>
            <Card 
              className="p-4 hover-elevate active-elevate-2 cursor-pointer transition-all" 
              data-testid={`card-similar-${listing.id}`}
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
    </div>
  );
}
