import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import { AppHeader } from "@/components/app-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useState } from "react";
import { TrendingUp, TrendingDown, Zap, Coins, User } from "lucide-react";
import { useLocation } from "wouter";

interface ResellListing {
  id: number;
  assetId: number;
  sellerId: string;
  sellerUsername: string;
  sharesAvailable: number;
  pricePerShare: string;
  totalValue: string;
  status: string;
  createdAt: string;
  itemName: string;
  category: string;
  imageUrl: string;
  assetType: string;
  originalPrice: string;
}

export default function SecondaryMarket() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [selectedListing, setSelectedListing] = useState<ResellListing | null>(null);
  const [sharesToBuy, setSharesToBuy] = useState("");

  const { data: listings, isLoading } = useQuery<ResellListing[]>({
    queryKey: ['/api/fractional/resell-market'],
  });

  const buySharesMutation = useMutation({
    mutationFn: async (data: { listingId: number; shares: number }) =>
      apiRequest('POST', '/api/fractional/buy-resale', data),
    onSuccess: () => {
      toast({ title: "Success", description: "Shares purchased successfully" });
      queryClient.invalidateQueries({ queryKey: ['/api/fractional/resell-market'] });
      queryClient.invalidateQueries({ queryKey: ['/api/fractional/portfolio'] });
      setSelectedListing(null);
      setSharesToBuy("");
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to purchase shares",
        variant: "destructive",
      });
    },
  });

  const handleBuyShares = () => {
    if (!selectedListing || !user) return;

    const shares = parseInt(sharesToBuy);

    if (shares <= 0 || shares > selectedListing.sharesAvailable) {
      toast({
        title: "Error",
        description: `You can only buy between 1 and ${selectedListing.sharesAvailable} shares`,
        variant: "destructive",
      });
      return;
    }

    buySharesMutation.mutate({
      listingId: selectedListing.id,
      shares,
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <AppHeader />
        <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Secondary Market</h1>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-48 bg-muted rounded-md mb-4"></div>
                <div className="h-4 bg-muted rounded mb-2"></div>
                <div className="h-4 bg-muted rounded w-2/3"></div>
              </CardContent>
            </Card>
          ))}
        </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2" data-testid="heading-secondary-market">Secondary Market</h1>
          <p className="text-muted-foreground">
            Buy fractional shares directly from other collectors
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => setLocation('/portfolio')}
          data-testid="button-my-portfolio"
        >
          My Portfolio
        </Button>
      </div>

      {!listings || listings.length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">
              No shares available for resale at the moment.{" "}
              <button
                onClick={() => setLocation('/fractional')}
                className="text-primary hover:underline"
                data-testid="link-browse-primary-market"
              >
                Browse primary market
              </button>
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {listings.map((listing) => {
            const priceChange = parseFloat(listing.pricePerShare) - parseFloat(listing.originalPrice);
            const priceChangePercent = parseFloat(listing.originalPrice) > 0
              ? (priceChange / parseFloat(listing.originalPrice)) * 100
              : 0;

            return (
              <Card key={listing.id} className="hover-elevate" data-testid={`card-listing-${listing.id}`}>
                <CardContent className="p-4">
                  <div className="relative mb-4">
                    <img
                      src={listing.imageUrl}
                      alt={listing.itemName}
                      className="w-full h-48 object-cover rounded-md"
                      data-testid={`img-listing-${listing.id}`}
                    />
                    <Badge
                      className="absolute top-2 right-2"
                      variant={listing.assetType === 'nft' ? 'default' : 'secondary'}
                    >
                      {listing.assetType === 'nft' ? (
                        <><Zap className="w-3 h-3 mr-1" /> NFT</>
                      ) : (
                        <><Coins className="w-3 h-3 mr-1" /> Cash</>
                      )}
                    </Badge>
                  </div>

                  <h3 className="font-semibold mb-2 line-clamp-2" data-testid={`text-item-name-${listing.id}`}>
                    {listing.itemName}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">{listing.category}</p>

                  <div className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
                    <User className="w-4 h-4" />
                    <span>Seller: {listing.sellerUsername}</span>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Shares Available:</span>
                      <span className="font-medium" data-testid={`text-shares-${listing.id}`}>
                        {listing.sharesAvailable.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Price Per Share:</span>
                      <span className="font-medium" data-testid={`text-price-${listing.id}`}>
                        ${parseFloat(listing.pricePerShare).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Total Value:</span>
                      <span className="font-medium">
                        ${parseFloat(listing.totalValue).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">vs Market Price:</span>
                      <span className={`font-medium flex items-center gap-1 ${priceChange >= 0 ? 'text-red-600' : 'text-green-600'}`}>
                        {priceChange >= 0 ? (
                          <TrendingUp className="w-3 h-3" />
                        ) : (
                          <TrendingDown className="w-3 h-3" />
                        )}
                        {priceChange >= 0 ? '+' : ''}${Math.abs(priceChange).toLocaleString()}
                        ({priceChangePercent >= 0 ? '+' : ''}{priceChangePercent.toFixed(1)}%)
                      </span>
                    </div>
                  </div>

                  <Dialog open={selectedListing?.id === listing.id} onOpenChange={(open) => {
                    if (!open) {
                      setSelectedListing(null);
                      setSharesToBuy("");
                    }
                  }}>
                    <DialogTrigger asChild>
                      <Button
                        className="w-full"
                        onClick={() => {
                          if (!user) {
                            toast({
                              title: "Login Required",
                              description: "Please log in to purchase shares",
                              variant: "destructive",
                            });
                            return;
                          }
                          setSelectedListing(listing);
                        }}
                        data-testid={`button-buy-shares-${listing.id}`}
                      >
                        Buy Shares
                      </Button>
                    </DialogTrigger>
                    <DialogContent data-testid="dialog-buy-shares">
                      <DialogHeader>
                        <DialogTitle>Buy Shares</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 pt-4">
                        <div>
                          <Label htmlFor="shares">Number of Shares (Max: {listing.sharesAvailable})</Label>
                          <Input
                            id="shares"
                            type="number"
                            min="1"
                            max={listing.sharesAvailable}
                            value={sharesToBuy}
                            onChange={(e) => setSharesToBuy(e.target.value)}
                            placeholder="Enter number of shares"
                            data-testid="input-shares-to-buy"
                          />
                        </div>
                        {sharesToBuy && (
                          <div className="bg-muted p-4 rounded-md">
                            <p className="text-sm font-medium mb-2">Purchase Summary:</p>
                            <div className="space-y-1 text-sm">
                              <div className="flex justify-between">
                                <span>Shares:</span>
                                <span className="font-medium">{parseInt(sharesToBuy).toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Price per share:</span>
                                <span className="font-medium">${parseFloat(listing.pricePerShare).toLocaleString()}</span>
                              </div>
                              <div className="border-t pt-1 mt-1 flex justify-between">
                                <span className="font-medium">Total:</span>
                                <span className="text-lg font-bold">
                                  ${(parseInt(sharesToBuy) * parseFloat(listing.pricePerShare)).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </span>
                              </div>
                            </div>
                          </div>
                        )}
                        <Button
                          onClick={handleBuyShares}
                          disabled={buySharesMutation.isPending}
                          className="w-full"
                          data-testid="button-confirm-buy"
                        >
                          {buySharesMutation.isPending ? "Processing..." : "Confirm Purchase"}
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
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
