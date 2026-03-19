import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import { AppHeader } from "@/components/app-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useState } from "react";
import { TrendingUp, TrendingDown, DollarSign, Zap, Coins } from "lucide-react";
import { useLocation } from "wouter";

interface PortfolioItem {
  shareId: number;
  assetId: number;
  sharesOwned: number;
  purchasePrice: string;
  createdAt: string;
  itemName: string;
  category: string;
  imageUrl: string;
  currentPrice: string;
  assetType: string;
}

export default function Portfolio() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [sharesToList, setSharesToList] = useState("");
  const [pricePerShare, setPricePerShare] = useState("");

  const { data: portfolio, isLoading } = useQuery<PortfolioItem[]>({
    queryKey: ['/api/fractional/portfolio'],
    enabled: !!user,
  });

  const listSharesMutation = useMutation({
    mutationFn: async (data: { assetId: number; shares: number; pricePerShare: number }) =>
      apiRequest('POST', '/api/fractional/list-for-sale', data),
    onSuccess: () => {
      toast({ title: "Success", description: "Shares listed for sale successfully" });
      queryClient.invalidateQueries({ queryKey: ['/api/fractional/portfolio'] });
      setSelectedItem(null);
      setSharesToList("");
      setPricePerShare("");
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to list shares",
        variant: "destructive",
      });
    },
  });

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <AppHeader />
        <div className="container mx-auto px-4 py-8">
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-muted-foreground">
                Please log in to view your portfolio
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <AppHeader />
        <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">My Portfolio</h1>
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

  const totalValue = portfolio?.reduce((sum, item) => {
    return sum + parseFloat(item.currentPrice) * item.sharesOwned;
  }, 0) || 0;

  const totalCost = portfolio?.reduce((sum, item) => {
    return sum + parseFloat(item.purchasePrice) * item.sharesOwned;
  }, 0) || 0;

  const profit = totalValue - totalCost;
  const profitPercentage = totalCost > 0 ? (profit / totalCost) * 100 : 0;

  const handleListShares = () => {
    if (!selectedItem) return;

    const shares = parseInt(sharesToList);
    const price = parseFloat(pricePerShare);

    if (shares <= 0 || shares > selectedItem.sharesOwned) {
      toast({
        title: "Error",
        description: `You can only list between 1 and ${selectedItem.sharesOwned} shares`,
        variant: "destructive",
      });
      return;
    }

    if (price <= 0) {
      toast({
        title: "Error",
        description: "Price per share must be greater than 0",
        variant: "destructive",
      });
      return;
    }

    listSharesMutation.mutate({
      assetId: selectedItem.assetId,
      shares,
      pricePerShare: price,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold" data-testid="heading-portfolio">My Portfolio</h1>
        <Button
          variant="outline"
          onClick={() => setLocation('/secondary-market')}
          data-testid="button-secondary-market"
        >
          Browse Secondary Market
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-value">
              ${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Invested</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-cost">
              ${totalCost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Profit/Loss</CardTitle>
            {profit >= 0 ? (
              <TrendingUp className="h-4 w-4 text-green-600" />
            ) : (
              <TrendingDown className="h-4 w-4 text-red-600" />
            )}
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${profit >= 0 ? 'text-green-600' : 'text-red-600'}`} data-testid="text-profit-loss">
              ${Math.abs(profit).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              <span className="text-sm ml-2">({profitPercentage >= 0 ? '+' : ''}{profitPercentage.toFixed(2)}%)</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Portfolio Items */}
      {!portfolio || portfolio.length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">
              You don't own any fractional shares yet.{" "}
              <button
                onClick={() => setLocation('/fractional')}
                className="text-primary hover:underline"
                data-testid="link-browse-assets"
              >
                Browse available assets
              </button>
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {portfolio.map((item) => {
            const currentValue = parseFloat(item.currentPrice) * item.sharesOwned;
            const costBasis = parseFloat(item.purchasePrice) * item.sharesOwned;
            const itemProfit = currentValue - costBasis;
            const itemProfitPercent = costBasis > 0 ? (itemProfit / costBasis) * 100 : 0;

            return (
              <Card key={item.shareId} className="hover-elevate" data-testid={`card-portfolio-${item.assetId}`}>
                <CardContent className="p-4">
                  <div className="relative mb-4">
                    <img
                      src={item.imageUrl}
                      alt={item.itemName}
                      className="w-full h-48 object-cover rounded-md"
                      data-testid={`img-asset-${item.assetId}`}
                    />
                    <Badge
                      className="absolute top-2 right-2"
                      variant={item.assetType === 'nft' ? 'default' : 'secondary'}
                    >
                      {item.assetType === 'nft' ? (
                        <><Zap className="w-3 h-3 mr-1" /> NFT</>
                      ) : (
                        <><Coins className="w-3 h-3 mr-1" /> Cash</>
                      )}
                    </Badge>
                  </div>

                  <h3 className="font-semibold mb-2 line-clamp-2" data-testid={`text-item-name-${item.assetId}`}>
                    {item.itemName}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">{item.category}</p>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Shares Owned:</span>
                      <span className="font-medium" data-testid={`text-shares-${item.assetId}`}>
                        {item.sharesOwned.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Purchase Price:</span>
                      <span className="font-medium">${parseFloat(item.purchasePrice).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Current Price:</span>
                      <span className="font-medium">${parseFloat(item.currentPrice).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Current Value:</span>
                      <span className="font-medium" data-testid={`text-value-${item.assetId}`}>
                        ${currentValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Profit/Loss:</span>
                      <span className={`font-medium ${itemProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {itemProfit >= 0 ? '+' : ''}${Math.abs(itemProfit).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        ({itemProfitPercent >= 0 ? '+' : ''}{itemProfitPercent.toFixed(1)}%)
                      </span>
                    </div>
                  </div>

                  <Dialog open={selectedItem?.shareId === item.shareId} onOpenChange={(open) => {
                    if (!open) {
                      setSelectedItem(null);
                      setSharesToList("");
                      setPricePerShare("");
                    }
                  }}>
                    <DialogTrigger asChild>
                      <Button
                        className="w-full"
                        variant="outline"
                        onClick={() => setSelectedItem(item)}
                        data-testid={`button-list-shares-${item.assetId}`}
                      >
                        List for Sale
                      </Button>
                    </DialogTrigger>
                    <DialogContent data-testid="dialog-list-shares">
                      <DialogHeader>
                        <DialogTitle>List Shares for Sale</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 pt-4">
                        <div>
                          <Label htmlFor="shares">Number of Shares (Max: {item.sharesOwned})</Label>
                          <Input
                            id="shares"
                            type="number"
                            min="1"
                            max={item.sharesOwned}
                            value={sharesToList}
                            onChange={(e) => setSharesToList(e.target.value)}
                            placeholder="Enter number of shares"
                            data-testid="input-shares-to-list"
                          />
                        </div>
                        <div>
                          <Label htmlFor="price">Price Per Share ($)</Label>
                          <Input
                            id="price"
                            type="number"
                            min="0.01"
                            step="0.01"
                            value={pricePerShare}
                            onChange={(e) => setPricePerShare(e.target.value)}
                            placeholder="Enter price per share"
                            data-testid="input-price-per-share"
                          />
                          <p className="text-xs text-muted-foreground mt-1">
                            Current market price: ${parseFloat(item.currentPrice).toLocaleString()}
                          </p>
                        </div>
                        {sharesToList && pricePerShare && (
                          <div className="bg-muted p-4 rounded-md">
                            <p className="text-sm font-medium">Total Listing Value:</p>
                            <p className="text-2xl font-bold">
                              ${(parseInt(sharesToList) * parseFloat(pricePerShare)).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </p>
                          </div>
                        )}
                        <Button
                          onClick={handleListShares}
                          disabled={listSharesMutation.isPending}
                          className="w-full"
                          data-testid="button-confirm-list"
                        >
                          {listSharesMutation.isPending ? "Listing..." : "List Shares"}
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
