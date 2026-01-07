import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useRoute } from 'wouter';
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
import { ArrowLeft, Zap, TrendingUp, CheckCircle2, Shield, DollarSign, ExternalLink } from 'lucide-react';
import { Link } from 'wouter';
import type { FractionalAssetWithDetails } from '@shared/schema';

export default function FractionalAssetDetailPage() {
  const [, params] = useRoute('/fractional/:id');
  const assetId = params?.id ? parseInt(params.id) : null;
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [shares, setShares] = useState(1);

  const { data: asset, isLoading } = useQuery<FractionalAssetWithDetails>({
    queryKey: ['/api/fractional-assets', assetId],
    enabled: !!assetId,
  });

  const buySharesMutation = useMutation({
    mutationFn: async ({ assetId, shares }: { assetId: number; shares: number }) => {
      return apiRequest('POST', '/api/fractional-assets/buy', { assetId, shares });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/fractional-assets'] });
      toast({
        title: 'NFT Shares Purchased',
        description: `Successfully purchased ${shares} NFT shares${selectedSize ? ` (${selectedSize} package)` : ''}`,
      });
    },
    onError: (error: Error) => {
      toast({
        title: 'Purchase Failed',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const handlePurchase = () => {
    if (!asset || !selectedSize) return;
    buySharesMutation.mutate({ assetId: asset.id, shares });
  };

  const getOwnershipPercentage = (asset: FractionalAssetWithDetails) => {
    return ((asset.totalShares - asset.availableShares) / asset.totalShares) * 100;
  };

  const calculateTotal = () => {
    if (!asset || !selectedSize) return 0;
    const sizeMultiplier = parseInt(selectedSize.replace('k', '')) * 1000;
    return parseFloat(asset.pricePerShare) * sizeMultiplier;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <AppHeader />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  if (!asset) {
    return (
      <div className="min-h-screen bg-background">
        <AppHeader />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <Card className="p-12 text-center">
            <h3 className="text-lg font-semibold text-foreground mb-2">Asset Not Found</h3>
            <p className="text-muted-foreground mb-4">This fractional asset does not exist or has been removed.</p>
            <Link href="/fractional">
              <Button variant="outline">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Marketplace
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    );
  }

  const ownershipPercentage = getOwnershipPercentage(asset);

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600/10 via-purple-500/5 to-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <Link href="/fractional">
            <Button variant="ghost" className="mb-4" data-testid="button-back">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Marketplace
            </Button>
          </Link>
          
          <div className="flex items-start gap-4">
            <Badge className="bg-purple-600 hover:bg-purple-700">
              <Zap className="h-4 w-4 mr-1" />
              NFT Asset
            </Badge>
            {asset.tokenStandard && (
              <Badge variant="secondary">{asset.tokenStandard} Token</Badge>
            )}
            {asset.estimatedAnnualReturn && (
              <Badge className="bg-green-500 hover:bg-green-600">
                {asset.estimatedAnnualReturn}% APY
              </Badge>
            )}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Asset Details */}
          <div className="space-y-6">
            <div className="aspect-square bg-muted rounded-lg overflow-hidden">
              {asset.imageUrl ? (
                <img
                  src={asset.imageUrl}
                  alt={asset.itemName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-muted-foreground">
                  <Shield className="h-24 w-24" />
                </div>
              )}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Asset Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{asset.itemName}</h3>
                  {asset.category && (
                    <Badge variant="outline" className="mb-3">{asset.category}</Badge>
                  )}
                  <p className="text-muted-foreground">{asset.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Value</p>
                    <p className="text-lg font-bold">${parseFloat(asset.totalValue).toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Price per Share</p>
                    <p className="text-lg font-bold text-primary">${parseFloat(asset.pricePerShare).toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Shares</p>
                    <p className="text-lg font-bold">{asset.totalShares.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Available</p>
                    <p className="text-lg font-bold">{asset.availableShares.toLocaleString()}</p>
                  </div>
                </div>

                <div className="space-y-2 pt-4">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>Ownership</span>
                    <span>{ownershipPercentage.toFixed(1)}% owned</span>
                  </div>
                  <Progress value={ownershipPercentage} className="h-2" />
                </div>

                {asset.maker && (
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground">Creator/Maker</p>
                    <p className="font-semibold">{asset.maker}</p>
                  </div>
                )}

                {asset.provenance && (
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground mb-2">Provenance</p>
                    <p className="text-sm">{asset.provenance}</p>
                  </div>
                )}

                {asset.itemName === 'Metti Art AI Platform' && (
                  <div className="pt-4 border-t border-border">
                    <Link href="/metti-investment">
                      <Button className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600" data-testid="button-view-investment">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        View Full Investment Details
                      </Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Perks Section */}
            {asset.perks && asset.perks.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                    NFT Holder Perks
                  </CardTitle>
                  <CardDescription>
                    Benefits included with your NFT ownership
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {asset.perks.map((perk, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-foreground">{perk}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column - Purchase Options */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Select NFT Package Size</CardTitle>
                <CardDescription>
                  Choose how many shares you'd like to purchase
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Package Size Selection */}
                <div className="space-y-3">
                  <Label>Package Size</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {asset.nftSizeOptions && asset.nftSizeOptions.length > 0 ? (
                      asset.nftSizeOptions.map((size) => {
                        const sizeNumber = parseInt(size.replace('k', '')) * 1000;
                        const packageCost = parseFloat(asset.pricePerShare) * sizeNumber;
                        
                        return (
                          <button
                            key={size}
                            onClick={() => {
                              setSelectedSize(size);
                              setShares(sizeNumber);
                            }}
                            className={`p-4 rounded-lg border-2 transition-all hover-elevate active-elevate-2 ${
                              selectedSize === size
                                ? 'border-primary bg-primary/10'
                                : 'border-border bg-card'
                            }`}
                            data-testid={`button-size-${size}`}
                          >
                            <div className="text-center">
                              <p className="text-2xl font-bold text-foreground">{size}</p>
                              <p className="text-xs text-muted-foreground mt-1">
                                {sizeNumber.toLocaleString()} shares
                              </p>
                              <p className="text-sm font-semibold text-primary mt-2">
                                ${packageCost.toLocaleString()}
                              </p>
                            </div>
                          </button>
                        );
                      })
                    ) : (
                      <p className="text-sm text-muted-foreground col-span-2">
                        No package sizes available
                      </p>
                    )}
                  </div>
                </div>

                {/* Purchase Summary */}
                {selectedSize && (
                  <div className="bg-muted p-4 rounded-lg space-y-3">
                    <h4 className="font-semibold text-foreground">Purchase Summary</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Package</span>
                        <span className="font-semibold">{selectedSize} ({shares.toLocaleString()} shares)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Price per Share</span>
                        <span className="font-semibold">${parseFloat(asset.pricePerShare).toLocaleString()}</span>
                      </div>
                      <div className="border-t border-border pt-2 flex justify-between text-base">
                        <span className="font-bold">Total Cost</span>
                        <span className="font-bold text-primary">${calculateTotal().toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Purchase Button */}
                {!isAuthenticated ? (
                  <div className="space-y-3">
                    <p className="text-sm text-muted-foreground text-center">
                      Please log in to purchase NFT shares
                    </p>
                    <Button onClick={() => window.location.href = '/auth'} className="w-full">
                      Log In to Purchase
                    </Button>
                  </div>
                ) : (
                  <Button
                    onClick={handlePurchase}
                    disabled={!selectedSize || asset.availableShares === 0 || buySharesMutation.isPending}
                    className="w-full"
                    size="lg"
                    data-testid="button-purchase"
                  >
                    {buySharesMutation.isPending ? (
                      'Processing...'
                    ) : asset.availableShares === 0 ? (
                      'Sold Out'
                    ) : !selectedSize ? (
                      'Select a Package Size'
                    ) : (
                      <>
                        <DollarSign className="h-5 w-5 mr-2" />
                        Purchase for ${calculateTotal().toLocaleString()}
                      </>
                    )}
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Additional Info Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">About NFT Ownership</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Shield className="h-4 w-4 flex-shrink-0 mt-0.5 text-primary" />
                  <p>
                    All NFTs use the {asset.tokenStandard || 'OFT'} token standard for secure blockchain ownership
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <TrendingUp className="h-4 w-4 flex-shrink-0 mt-0.5 text-primary" />
                  <p>
                    Expected annual return of {asset.estimatedAnnualReturn || '0'}% based on market analysis
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 flex-shrink-0 mt-0.5 text-primary" />
                  <p>
                    Ownership rights and perks are automatically distributed to token holders
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
