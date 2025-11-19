import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Building2, ChevronDown, Trophy, Zap, Tag, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { NftWithDetails, NftCollection } from "@shared/schema";

export default function ONFAMarketplace() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [selectedCollection, setSelectedCollection] = useState<number | null>(null);
  const [selectedCollectionName, setSelectedCollectionName] = useState("Collections");
  const [sortBy, setSortBy] = useState("newest");
  const [sortLabel, setSortLabel] = useState("Sort By");
  const [listDialogOpen, setListDialogOpen] = useState(false);
  const [selectedNft, setSelectedNft] = useState<NftWithDetails | null>(null);
  const [listPrice, setListPrice] = useState("");

  const { data: collections } = useQuery<NftCollection[]>({
    queryKey: ['/api/nft/collections'],
  });

  const { data: nfts, isLoading } = useQuery<NftWithDetails[]>({
    queryKey: ['/api/nft/listings', selectedCollection, sortBy],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (selectedCollection) {
        params.append('collectionId', selectedCollection.toString());
      }
      if (sortBy) {
        params.append('sortBy', sortBy);
      }
      const url = `/api/nft/listings?${params.toString()}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch NFTs');
      return response.json();
    },
  });

  const { data: myNfts } = useQuery<NftWithDetails[]>({
    queryKey: ['/api/nft/my-nfts'],
    enabled: !!user,
  });

  const handleCollectionFilter = (collectionId: number, name: string) => {
    setSelectedCollection(collectionId);
    setSelectedCollectionName(name);
  };

  const handleSort = (sort: string, label: string) => {
    setSortBy(sort);
    setSortLabel(label);
  };

  // List NFT for sale mutation
  const listNftMutation = useMutation({
    mutationFn: async ({ nftId, priceOFT }: { nftId: number; priceOFT: string }) => {
      return await apiRequest('POST', `/api/nft/${nftId}/list`, { priceOFT });
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "NFT listed for sale on the exchange",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/nft/my-nfts'] });
      queryClient.invalidateQueries({ queryKey: ['/api/nft/listings'] });
      setListDialogOpen(false);
      setListPrice("");
      setSelectedNft(null);
    },
    onError: (error: any) => {
      toast({
        title: "Listing Failed",
        description: error.message || "Failed to list NFT",
        variant: "destructive",
      });
    },
  });

  // Cancel NFT listing mutation
  const cancelListingMutation = useMutation({
    mutationFn: async (nftId: number) => {
      return await apiRequest('DELETE', `/api/nft/listing/${nftId}`, {});
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "Listing cancelled",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/nft/my-nfts'] });
      queryClient.invalidateQueries({ queryKey: ['/api/nft/listings'] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to cancel listing",
        variant: "destructive",
      });
    },
  });

  const handleOpenListDialog = (nft: NftWithDetails, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedNft(nft);
    setListPrice("");
    setListDialogOpen(true);
  };

  const handleListNft = () => {
    if (!selectedNft || !listPrice || parseFloat(listPrice) <= 0) {
      toast({
        title: "Invalid Price",
        description: "Please enter a valid price",
        variant: "destructive",
      });
      return;
    }
    listNftMutation.mutate({
      nftId: selectedNft.id,
      priceOFT: listPrice,
    });
  };

  const handleCancelListing = (nftId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    cancelListingMutation.mutate(nftId);
  };

  const getRarityColor = (rarity?: string) => {
    switch (rarity?.toLowerCase()) {
      case 'legendary': return 'bg-yellow-600 text-white';
      case 'epic': return 'bg-purple-600 text-white';
      case 'rare': return 'bg-blue-600 text-white';
      case 'uncommon': return 'bg-green-600 text-white';
      default: return 'bg-gray-600 text-white';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Zap className="h-7 w-7 text-green-600" />
            <div>
              <h1 className="text-2xl font-bold text-foreground">ONFA Exchange</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {!user && (
              <Link href="/auth">
                <Button size="sm" data-testid="button-login">Login</Button>
              </Link>
            )}
            <Link href="/holdings">
              <Button variant="ghost" size="sm">
                <Building2 className="h-4 w-4 mr-2" />
                Holdings
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="collections" className="w-full">
          <div className="flex justify-center mb-6">
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="collections" data-testid="tab-collections">
                Collections
              </TabsTrigger>
              <TabsTrigger value="mynfts" data-testid="tab-my-nfts" disabled={!user}>
                My NFTs
              </TabsTrigger>
              <TabsTrigger value="competitions" data-testid="tab-competitions">
                <Trophy className="h-4 w-4 mr-1" />
                Competitions
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="collections">
            {/* Filters */}
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="default" className="gap-2" data-testid="dropdown-collections">
                    {selectedCollectionName}
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => handleCollectionFilter(null as any, "Collections")}>
                    All Collections
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  {collections?.map((col) => (
                    <DropdownMenuItem
                      key={col.id}
                      onClick={() => handleCollectionFilter(col.id, col.name)}
                    >
                      {col.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="default" className="gap-2" data-testid="dropdown-sort">
                    {sortLabel}
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => handleSort('newest', 'Newest')}>Newest</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleSort('oldest', 'Oldest')}>Oldest</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => handleSort('pricea', 'Price ↑')}>Price ↑</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleSort('priced', 'Price ↓')}>Price ↓</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => handleSort('price100', '< 100 OFT')}>{'< 100 OFT'}</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleSort('price500', '< 500 OFT')}>{'< 500 OFT'}</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleSort('price1000', '< 1,000 OFT')}>{'< 1,000 OFT'}</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleSort('price5000', '< 5,000 OFT')}>{'< 5,000 OFT'}</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleSort('price10000', '< 10,000 OFT')}>{'< 10,000 OFT'}</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* NFT Grid */}
            {isLoading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <Card key={i} className="animate-pulse">
                    <CardContent className="p-0">
                      <div className="aspect-square bg-muted"></div>
                      <div className="p-4 space-y-2">
                        <div className="h-4 bg-muted rounded"></div>
                        <div className="h-3 bg-muted rounded w-2/3"></div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {nfts?.map((nft) => (
                  <Card
                    key={nft.id}
                    className="hover-elevate cursor-pointer overflow-hidden"
                    onClick={() => setLocation(`/onfa/${nft.id}`)}
                    data-testid={`card-nft-${nft.id}`}
                  >
                    <CardContent className="p-0">
                      <div
                        className="aspect-square bg-cover bg-center"
                        style={{ backgroundImage: `url(${nft.imageUrl})` }}
                      />
                      <div className="p-4">
                        <h4 className="font-semibold mb-1 line-clamp-2 text-sm">
                          {nft.name}
                        </h4>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-muted-foreground">Value:</span>
                          <span className="text-sm font-semibold text-yellow-600">
                            {parseFloat(nft.priceOFT).toLocaleString()} OFT
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground line-clamp-1">
                            {nft.collection?.name}
                          </span>
                          {nft.rarity && (
                            <Badge className={`text-xs ${getRarityColor(nft.rarity)}`}>
                              {nft.rarity}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {!isLoading && (!nfts || nfts.length === 0) && (
              <Card>
                <CardContent className="p-12 text-center">
                  <p className="text-muted-foreground">No NFTs available in this collection</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="mynfts">
            {!user ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <p className="text-muted-foreground mb-4">Please log in to view your NFTs</p>
                  <Link href="/auth">
                    <Button>Login</Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {myNfts?.map((nft) => (
                  <Card
                    key={nft.id}
                    className="hover-elevate overflow-hidden"
                    data-testid={`card-my-nft-${nft.id}`}
                  >
                    <CardContent className="p-0">
                      <div
                        className="aspect-square bg-cover bg-center cursor-pointer"
                        style={{ backgroundImage: `url(${nft.imageUrl})` }}
                        onClick={() => setLocation(`/onfa/${nft.id}`)}
                      />
                      <div className="p-4 space-y-2">
                        <h4 className="font-semibold mb-1 line-clamp-2 text-sm">
                          {nft.name}
                        </h4>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-muted-foreground">Value:</span>
                          <span className="text-sm font-semibold text-green-600">
                            {parseFloat(nft.priceOFT).toLocaleString()} OFT
                          </span>
                        </div>
                        
                        {nft.isListed ? (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <Badge className="bg-green-600 text-white text-xs">Listed</Badge>
                              {nft.listingPrice && (
                                <span className="text-xs font-semibold text-yellow-600">
                                  {parseFloat(nft.listingPrice).toLocaleString()} OFT
                                </span>
                              )}
                            </div>
                            <Button
                              size="sm"
                              variant="outline"
                              className="w-full"
                              onClick={(e) => handleCancelListing(nft.id, e)}
                              disabled={cancelListingMutation.isPending}
                              data-testid={`button-cancel-listing-${nft.id}`}
                            >
                              <X className="h-3 w-3 mr-1" />
                              Cancel Listing
                            </Button>
                          </div>
                        ) : (
                          <Button
                            size="sm"
                            className="w-full bg-green-600 hover:bg-green-700 text-white"
                            onClick={(e) => handleOpenListDialog(nft, e)}
                            data-testid={`button-list-nft-${nft.id}`}
                          >
                            <Tag className="h-3 w-3 mr-1" />
                            List for Sale
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {myNfts && myNfts.length === 0 && (
              <Card>
                <CardContent className="p-12 text-center">
                  <p className="text-muted-foreground">You don't own any NFTs yet</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="competitions">
            <Card>
              <CardContent className="p-12 text-center">
                <Trophy className="h-16 w-16 mx-auto mb-4 text-yellow-600" />
                <h3 className="text-2xl font-bold mb-2">Competitions Coming Soon</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Join exclusive NFT competitions and win rare digital assets. Stay tuned for upcoming events!
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* List NFT Dialog */}
      <Dialog open={listDialogOpen} onOpenChange={setListDialogOpen}>
        <DialogContent data-testid="dialog-list-nft">
          <DialogHeader>
            <DialogTitle>List NFT for Sale</DialogTitle>
            <DialogDescription>
              Set a price for "{selectedNft?.name}" to list it on the ONFA Exchange
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="price">Price (OFT)</Label>
              <Input
                id="price"
                type="number"
                min="0"
                step="0.01"
                placeholder="Enter price in OFT"
                value={listPrice}
                onChange={(e) => setListPrice(e.target.value)}
                data-testid="input-list-price"
              />
              <p className="text-xs text-muted-foreground">
                Original value: {selectedNft && parseFloat(selectedNft.priceOFT).toLocaleString()} OFT
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setListDialogOpen(false)}
              data-testid="button-cancel-list"
            >
              Cancel
            </Button>
            <Button
              className="bg-green-600 hover:bg-green-700 text-white"
              onClick={handleListNft}
              disabled={listNftMutation.isPending}
              data-testid="button-confirm-list"
            >
              {listNftMutation.isPending ? "Listing..." : "List NFT"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
