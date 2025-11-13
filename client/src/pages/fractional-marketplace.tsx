import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { queryClient, apiRequest } from '@/lib/queryClient';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { AppHeader } from '@/components/app-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Link } from 'wouter';
import { PieChart, TrendingUp, Users, DollarSign, Package, Percent, Shield, Coins, Zap } from 'lucide-react';
import type { FractionalAssetWithDetails } from '@shared/schema';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function FractionalMarketplacePage() {
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [selectedAsset, setSelectedAsset] = useState<FractionalAssetWithDetails | null>(null);
  const [sharesToBuy, setSharesToBuy] = useState(1);
  const [assetTypeFilter, setAssetTypeFilter] = useState<'all' | 'cash' | 'nft'>('all');

  const { data: allAssets = [], isLoading } = useQuery<FractionalAssetWithDetails[]>({
    queryKey: ['/api/fractional-assets'],
  });

  // Filter assets based on selected type
  const assets = allAssets.filter(asset => {
    if (assetTypeFilter === 'all') return true;
    return asset.assetType === assetTypeFilter;
  });

  const buySharesMutation = useMutation({
    mutationFn: async ({ assetId, shares }: { assetId: number; shares: number }) => {
      return apiRequest('POST', '/api/fractional-assets/buy', { assetId, shares });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/fractional-assets'] });
      toast({
        title: 'Shares Purchased',
        description: `Successfully purchased ${sharesToBuy} shares`,
      });
      setSelectedAsset(null);
      setSharesToBuy(1);
    },
    onError: (error: Error) => {
      toast({
        title: 'Purchase Failed',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const handleBuyShares = () => {
    if (!selectedAsset) return;
    buySharesMutation.mutate({ assetId: selectedAsset.id, shares: sharesToBuy });
  };

  const getOwnershipPercentage = (asset: FractionalAssetWithDetails) => {
    return ((asset.totalShares - asset.availableShares) / asset.totalShares) * 100;
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 via-primary/5 to-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-2">
              <PieChart className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold text-primary">Fractional Ownership</span>
            </div>
            <h1 className="text-4xl font-bold text-foreground" data-testid="text-page-title">
              Own a Piece of History
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Invest in high-value antiques through fractional shares. Start with as little as one share and build your collection.
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-6 pt-4">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <span className="text-sm text-muted-foreground">Authenticated Items</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                <span className="text-sm text-muted-foreground">Community Ownership</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <span className="text-sm text-muted-foreground">Potential Returns</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">
                How It Works
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-2 text-sm text-foreground">
                <li>1. Browse authenticated high-value antiques</li>
                <li>2. Purchase shares starting from $100</li>
                <li>3. Earn returns from appreciation and sales</li>
              </ol>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Benefits
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-foreground">
                <li>• Diversify your investment portfolio</li>
                <li>• Access to museum-quality pieces</li>
                <li>• Trade shares on our platform</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Security
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-foreground">
                <li>• AI-verified authenticity</li>
                <li>• Secure vault storage</li>
                <li>• Insurance coverage included</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Asset Type Filter */}
        <div className="flex items-center justify-center mb-8">
          <Tabs value={assetTypeFilter} onValueChange={(value) => setAssetTypeFilter(value as 'all' | 'cash' | 'nft')} className="w-full max-w-md">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all" data-testid="filter-all">
                <Package className="h-4 w-4 mr-2" />
                All Assets
              </TabsTrigger>
              <TabsTrigger value="cash" data-testid="filter-cash">
                <DollarSign className="h-4 w-4 mr-2" />
                Cash-Based
              </TabsTrigger>
              <TabsTrigger value="nft" data-testid="filter-nft">
                <Zap className="h-4 w-4 mr-2" />
                NFT (OFT)
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Assets Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <Skeleton className="h-64 w-full" />
                <CardContent className="p-4 space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : assets.length === 0 ? (
          <Card className="p-12 text-center">
            <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              No Assets Available
            </h3>
            <p className="text-muted-foreground">
              Check back soon for new fractional investment opportunities
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {assets.map((asset) => {
              const ownershipPercentage = getOwnershipPercentage(asset);
              const totalCost = parseFloat(asset.pricePerShare) * sharesToBuy;

              return (
                <Card 
                  key={asset.id} 
                  className="overflow-hidden hover-elevate active-elevate-2"
                  data-testid={`asset-${asset.id}`}
                >
                  <div className="relative aspect-square bg-muted">
                    {asset.imageUrl ? (
                      <img
                        src={asset.imageUrl}
                        alt={asset.itemName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-muted-foreground">
                        <Package className="h-12 w-12" />
                      </div>
                    )}
                    <div className="absolute top-2 right-2 flex gap-2 flex-wrap justify-end">
                      {asset.assetType === 'nft' && (
                        <Badge className="bg-purple-600 hover:bg-purple-700">
                          <Zap className="h-3 w-3 mr-1" />
                          NFT
                        </Badge>
                      )}
                      {asset.estimatedAnnualReturn && (
                        <Badge className="bg-green-500 hover:bg-green-600">
                          {asset.estimatedAnnualReturn}% APY
                        </Badge>
                      )}
                    </div>
                  </div>

                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      {asset.category && (
                        <Badge variant="outline">
                          {asset.category}
                        </Badge>
                      )}
                      {asset.tokenStandard && (
                        <Badge variant="secondary" className="text-xs">
                          {asset.tokenStandard}
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-lg">{asset.itemName}</CardTitle>
                    <CardDescription className="line-clamp-2">
                      {asset.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Total Value</span>
                        <span className="font-semibold">${parseFloat(asset.totalValue).toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Price per Share</span>
                        <span className="font-semibold text-primary">${parseFloat(asset.pricePerShare).toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Available Shares</span>
                        <span className="font-semibold">{asset.availableShares} / {asset.totalShares}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>Ownership</span>
                        <span>{ownershipPercentage.toFixed(1)}% owned</span>
                      </div>
                      <Progress value={ownershipPercentage} className="h-2" />
                    </div>

                    {asset.assetType === 'nft' ? (
                      <Link href={`/fractional/${asset.id}`}>
                        <Button 
                          className="w-full" 
                          disabled={asset.availableShares === 0}
                          data-testid={`button-view-nft-${asset.id}`}
                        >
                          {asset.availableShares === 0 ? 'Sold Out' : 'View NFT Details'}
                        </Button>
                      </Link>
                    ) : (
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            className="w-full" 
                            disabled={asset.availableShares === 0}
                            onClick={() => setSelectedAsset(asset)}
                            data-testid={`button-invest-${asset.id}`}
                          >
                            {asset.availableShares === 0 ? 'Sold Out' : 'Invest Now'}
                          </Button>
                        </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Purchase Shares</DialogTitle>
                          <DialogDescription>
                            {asset.itemName}
                          </DialogDescription>
                        </DialogHeader>
                        {!isAuthenticated ? (
                          <div className="space-y-4">
                            <p className="text-sm text-muted-foreground">
                              Please log in to purchase shares
                            </p>
                            <Button onClick={() => window.location.href = '/api/login'} className="w-full">
                              Log In
                            </Button>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            <div>
                              <Label>Number of Shares</Label>
                              <Input
                                type="number"
                                min={1}
                                max={asset.availableShares}
                                value={sharesToBuy}
                                onChange={(e) => setSharesToBuy(parseInt(e.target.value) || 1)}
                                data-testid="input-shares"
                              />
                              <p className="text-xs text-muted-foreground mt-1">
                                Max: {asset.availableShares} shares available
                              </p>
                            </div>

                            <div className="bg-muted p-4 rounded-md space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Price per Share</span>
                                <span>${parseFloat(asset.pricePerShare).toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span>Shares</span>
                                <span>×{sharesToBuy}</span>
                              </div>
                              <div className="border-t border-border pt-2 flex justify-between font-semibold">
                                <span>Total</span>
                                <span>${totalCost.toLocaleString()}</span>
                              </div>
                            </div>

                            <Button 
                              onClick={handleBuyShares}
                              disabled={buySharesMutation.isPending || sharesToBuy > asset.availableShares}
                              className="w-full"
                              data-testid="button-confirm-purchase"
                            >
                              {buySharesMutation.isPending ? 'Processing...' : `Purchase for $${totalCost.toLocaleString()}`}
                            </Button>
                          </div>
                        )}
                      </DialogContent>
                    </Dialog>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
