import { useParams, useLocation, Link } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Zap, ShoppingCart, Tag } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { NftWithDetails } from "@shared/schema";

export default function NFTDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const { data: nft, isLoading } = useQuery<NftWithDetails>({
    queryKey: ['/api/nft', id],
    enabled: !!id,
  });

  const buyMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest('POST', `/api/nft/${id}/buy`, {});
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "NFT purchased successfully!",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/nft', id] });
      queryClient.invalidateQueries({ queryKey: ['/api/nft/my-nfts'] });
      setLocation('/onfa');
    },
    onError: (error: any) => {
      toast({
        title: "Purchase Failed",
        description: error.message || "Failed to purchase NFT",
        variant: "destructive",
      });
    },
  });

  const getRarityColor = (rarity?: string) => {
    switch (rarity?.toLowerCase()) {
      case 'legendary': return 'bg-yellow-600 text-white';
      case 'epic': return 'bg-purple-600 text-white';
      case 'rare': return 'bg-blue-600 text-white';
      case 'uncommon': return 'bg-green-600 text-white';
      default: return 'bg-gray-600 text-white';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Zap className="h-7 w-7 text-green-600" />
              <h1 className="text-2xl font-bold">ONFA Exchange</h1>
            </div>
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-muted rounded w-32"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="aspect-square bg-muted rounded-lg"></div>
              <div className="space-y-4">
                <div className="h-8 bg-muted rounded w-3/4"></div>
                <div className="h-4 bg-muted rounded w-1/2"></div>
                <div className="h-32 bg-muted rounded"></div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!nft) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card>
          <CardContent className="p-12 text-center">
            <h2 className="text-2xl font-bold mb-4">NFT Not Found</h2>
            <p className="text-muted-foreground mb-6">The NFT you're looking for doesn't exist.</p>
            <Link href="/onfa">
              <Button>Back to Marketplace</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const isOwned = nft.status === 'sold';
  const canPurchase = user && nft.status === 'available';

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Zap className="h-7 w-7 text-green-600" />
            <div>
              <h1 className="text-2xl font-bold text-foreground">ONFA Exchange</h1>
              <p className="text-sm text-muted-foreground">Omnichain NFT Fractional Assets</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/onfa">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Market
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image Section */}
          <div className="space-y-4">
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <img
                  src={nft.imageUrl}
                  alt={nft.name}
                  className="w-full aspect-square object-cover"
                  data-testid="img-nft-artwork"
                />
              </CardContent>
            </Card>
            
            {/* Collection Info */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Collection</h3>
                <p className="text-sm text-muted-foreground">{nft.collection?.name}</p>
                {nft.collection?.description && (
                  <p className="text-sm text-muted-foreground mt-2">
                    {nft.collection.description}
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Details Section */}
          <div className="space-y-6">
            <div>
              <div className="flex items-start justify-between mb-2">
                <h2 className="text-3xl font-bold text-foreground" data-testid="text-nft-name">
                  {nft.name}
                </h2>
                {nft.rarity && (
                  <Badge className={`${getRarityColor(nft.rarity)} text-sm`}>
                    {nft.rarity}
                  </Badge>
                )}
              </div>
              <p className="text-muted-foreground">{nft.tokenId}</p>
            </div>

            <Separator />

            {/* Price Section */}
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Current Price</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-yellow-600" data-testid="text-nft-price">
                    {parseFloat(nft.priceOFT).toLocaleString()}
                  </span>
                  <span className="text-2xl font-semibold text-yellow-600">OFT</span>
                </div>
              </div>

              {isOwned && (
                <Badge variant="secondary" className="text-sm">
                  You own this NFT
                </Badge>
              )}

              {nft.status === 'available' && (
                <div className="flex gap-3">
                  {canPurchase ? (
                    <Button
                      size="lg"
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                      onClick={() => buyMutation.mutate()}
                      disabled={buyMutation.isPending}
                      data-testid="button-buy-nft"
                    >
                      <ShoppingCart className="mr-2 h-5 w-5" />
                      {buyMutation.isPending ? 'Processing...' : 'Buy Now'}
                    </Button>
                  ) : (
                    <Link href="/auth" className="flex-1">
                      <Button size="lg" className="w-full">
                        Login to Purchase
                      </Button>
                    </Link>
                  )}
                </div>
              )}

              {nft.status === 'sold' && !isOwned && (
                <Badge variant="secondary" className="text-sm">
                  Sold Out
                </Badge>
              )}
            </div>

            <Separator />

            {/* Description */}
            {nft.description && (
              <div>
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {nft.description}
                </p>
              </div>
            )}

            {/* Attributes */}
            {nft.attributes && typeof nft.attributes === 'object' && Object.keys(nft.attributes).length > 0 && (
              <div>
                <h3 className="font-semibold mb-3">Attributes</h3>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(nft.attributes as Record<string, unknown>).map(([key, value]) => (
                    <Card key={key}>
                      <CardContent className="p-4">
                        <p className="text-xs text-muted-foreground uppercase mb-1">{key}</p>
                        <p className="font-semibold">{String(value)}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Details */}
            <div>
              <h3 className="font-semibold mb-3">Details</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Token ID</span>
                  <span className="text-sm font-medium">{nft.tokenId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Status</span>
                  <Badge variant="secondary" className="text-xs">
                    {nft.status}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Collection</span>
                  <span className="text-sm font-medium">{nft.collection?.name}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
