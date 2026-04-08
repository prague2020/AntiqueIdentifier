import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { 
  ChevronDown, 
  Zap, 
  Tag, 
  X, 
  Wallet,
  ShoppingCart,
  Gavel,
  Hash,
  Clock,
  LogOut,
  FileCode,
  ArrowLeft,
} from "lucide-react";
import { Link, useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ONFANft {
  serialNumber: string;
  name: string;
  description: string;
  imageUrl: string;
  collectionId: string;
  collectionName: string;
  rarity: string;
  createdAt: string;
  metadata: Record<string, any>;
}

interface ONFAListing {
  listingId: string;
  serialNumber: string;
  nft: ONFANft;
  sellerAddress: string;
  priceOFT: string;
  listingType: 'fixed' | 'auction';
  auctionEndTime?: string;
  highestBid?: string;
  highestBidder?: string;
  status: string;
  createdAt: string;
}

interface ONFAUserAsset {
  serialNumber: string;
  nft: ONFANft;
  acquiredAt: string;
  isListed: boolean;
  listingId?: string;
}

interface ONFAPassUser {
  passId: string;
  walletAddress: string;
  displayName: string;
  avatarUrl?: string;
  verifiedAt: string;
}

interface ONFACollection {
  id: string;
  name: string;
  totalItems: number;
  floorPrice: string;
}

export default function ONFAMarketplace() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [selectedCollection, setSelectedCollection] = useState<string | null>(null);
  const [selectedCollectionName, setSelectedCollectionName] = useState("All Collections");
  const [sortBy, setSortBy] = useState("newest");
  const [sortLabel, setSortLabel] = useState("Sort By");
  
  const [onfaUser, setOnfaUser] = useState<ONFAPassUser | null>(null);
  const [passIdInput, setPassIdInput] = useState("");
  const [loginDialogOpen, setLoginDialogOpen] = useState(false);
  
  const [listDialogOpen, setListDialogOpen] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<ONFAUserAsset | null>(null);
  const [listPrice, setListPrice] = useState("");
  const [listingType, setListingType] = useState<'fixed' | 'auction'>('fixed');
  const [auctionDuration, setAuctionDuration] = useState("24");
  
  const [buyDialogOpen, setBuyDialogOpen] = useState(false);
  const [selectedListing, setSelectedListing] = useState<ONFAListing | null>(null);
  const [bidAmount, setBidAmount] = useState("");

  // Detect native iOS app (Capacitor) — NFT purchases must use Apple IAP on iOS
  const isNativeApp = typeof (window as any).Capacitor !== 'undefined';

  const { data: collections } = useQuery<ONFACollection[]>({
    queryKey: ['/api/onfa/collections'],
  });

  const { data: listings, isLoading } = useQuery<ONFAListing[]>({
    queryKey: ['/api/onfa/listings', selectedCollection, sortBy],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (selectedCollection) {
        params.append('collectionId', selectedCollection);
      }
      if (sortBy) {
        params.append('sortBy', sortBy);
      }
      const response = await fetch(`/api/onfa/listings?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch listings');
      return response.json();
    },
  });

  const { data: userAssets, refetch: refetchAssets } = useQuery<ONFAUserAsset[]>({
    queryKey: ['/api/onfa/assets', onfaUser?.passId],
    enabled: !!onfaUser?.passId,
    queryFn: async () => {
      const response = await fetch(`/api/onfa/assets/${onfaUser!.passId}`);
      if (!response.ok) throw new Error('Failed to fetch assets');
      return response.json();
    },
  });

  const loginMutation = useMutation({
    mutationFn: async (passId: string) => {
      const response = await fetch('/api/onfa/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passId, signature: 'mock-signature' }),
      });
      if (!response.ok) throw new Error('Authentication failed');
      return response.json();
    },
    onSuccess: (user: ONFAPassUser) => {
      setOnfaUser(user);
      setLoginDialogOpen(false);
      toast({
        title: "Connected to ONFA",
        description: `Welcome, ${user.displayName}!`,
      });
    },
    onError: () => {
      toast({
        title: "Connection Failed",
        description: "Could not connect with ONFA Pass",
        variant: "destructive",
      });
    },
  });

  const listMutation = useMutation({
    mutationFn: async (data: { 
      serialNumber: string; 
      priceOFT: string; 
      listingType: 'fixed' | 'auction';
      auctionDurationHours?: number;
    }) => {
      return await apiRequest('POST', '/api/onfa/listings', {
        passId: onfaUser!.passId,
        ...data,
      });
    },
    onSuccess: () => {
      toast({
        title: "Listed Successfully",
        description: "Your NFT is now listed on the ONFA Exchange",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/onfa/listings'] });
      refetchAssets();
      setListDialogOpen(false);
      setListPrice("");
      setSelectedAsset(null);
    },
    onError: (error: any) => {
      toast({
        title: "Listing Failed",
        description: error.message || "Failed to list NFT",
        variant: "destructive",
      });
    },
  });

  const cancelListingMutation = useMutation({
    mutationFn: async (listingId: string) => {
      const response = await fetch(`/api/onfa/listings/${listingId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passId: onfaUser!.passId }),
      });
      if (!response.ok) throw new Error('Failed to cancel listing');
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Listing Cancelled",
        description: "Your NFT has been removed from the exchange",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/onfa/listings'] });
      refetchAssets();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to cancel listing",
        variant: "destructive",
      });
    },
  });

  const buyMutation = useMutation({
    mutationFn: async (listingId: string) => {
      return await apiRequest('POST', `/api/onfa/listings/${listingId}/buy`, {
        buyerAddress: onfaUser?.walletAddress || 'guest-buyer',
      });
    },
    onSuccess: () => {
      toast({
        title: "Purchase Successful",
        description: "NFT has been transferred to your wallet",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/onfa/listings'] });
      refetchAssets();
      setBuyDialogOpen(false);
    },
    onError: (error: any) => {
      toast({
        title: "Purchase Failed",
        description: error.message || "Failed to purchase NFT",
        variant: "destructive",
      });
    },
  });

  const bidMutation = useMutation({
    mutationFn: async ({ listingId, amount }: { listingId: string; amount: string }) => {
      return await apiRequest('POST', `/api/onfa/listings/${listingId}/bid`, {
        bidderAddress: onfaUser?.walletAddress || 'guest-bidder',
        bidAmountOFT: amount,
      });
    },
    onSuccess: () => {
      toast({
        title: "Bid Placed",
        description: "Your bid has been recorded",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/onfa/listings'] });
      setBuyDialogOpen(false);
      setBidAmount("");
    },
    onError: (error: any) => {
      toast({
        title: "Bid Failed",
        description: error.message || "Failed to place bid",
        variant: "destructive",
      });
    },
  });

  const handleCollectionFilter = (collectionId: string | null, name: string) => {
    setSelectedCollection(collectionId);
    setSelectedCollectionName(name);
  };

  const handleSort = (sort: string, label: string) => {
    setSortBy(sort);
    setSortLabel(label);
  };

  const handleLogout = () => {
    setOnfaUser(null);
    toast({
      title: "Disconnected",
      description: "ONFA Pass disconnected",
    });
  };

  const handleOpenListDialog = (asset: ONFAUserAsset) => {
    setSelectedAsset(asset);
    setListPrice("");
    setListingType('fixed');
    setAuctionDuration("24");
    setListDialogOpen(true);
  };

  const handleListNft = () => {
    if (!selectedAsset || !listPrice || parseFloat(listPrice) <= 0) {
      toast({
        title: "Invalid Price",
        description: "Please enter a valid price",
        variant: "destructive",
      });
      return;
    }
    listMutation.mutate({
      serialNumber: selectedAsset.serialNumber,
      priceOFT: listPrice,
      listingType,
      auctionDurationHours: listingType === 'auction' ? parseInt(auctionDuration) : undefined,
    });
  };

  const handleOpenBuyDialog = (listing: ONFAListing) => {
    setSelectedListing(listing);
    setBidAmount("");
    setBuyDialogOpen(true);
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

  const formatTimeLeft = (endTime: string) => {
    const end = new Date(endTime).getTime();
    const now = Date.now();
    const diff = end - now;
    if (diff <= 0) return "Ended";
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m left`;
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/holdings">
              <Button variant="ghost" size="icon" data-testid="button-back">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <Zap className="h-7 w-7 text-green-600" />
            <div>
              <h1 className="text-2xl font-bold text-foreground">ONFA NFT Exchange</h1>
              <p className="text-sm text-muted-foreground">Powered by ONFA Blockchain</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/onfa-api-docs">
              <Button variant="outline" size="sm" data-testid="button-api-docs">
                <FileCode className="h-4 w-4 mr-2" />
                API Docs
              </Button>
            </Link>
            
            {onfaUser ? (
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="py-1 px-3">
                  <Wallet className="h-3 w-3 mr-1" />
                  {onfaUser.displayName}
                </Badge>
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={handleLogout}
                  data-testid="button-logout"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <Button 
                onClick={() => setLoginDialogOpen(true)}
                className="bg-green-600 hover:bg-green-700 text-white"
                data-testid="button-connect-onfa"
              >
                <Wallet className="h-4 w-4 mr-2" />
                Connect ONFA Pass
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="marketplace" className="w-full">
          <div className="flex justify-center mb-6">
            <TabsList className="grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="marketplace" data-testid="tab-marketplace">
                <ShoppingCart className="h-4 w-4 mr-2" />
                Marketplace
              </TabsTrigger>
              <TabsTrigger 
                value="my-assets" 
                data-testid="tab-my-assets" 
                disabled={!onfaUser}
              >
                <Wallet className="h-4 w-4 mr-2" />
                My Assets
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="marketplace">
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="default" className="gap-2" data-testid="dropdown-collections">
                    {selectedCollectionName}
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => handleCollectionFilter(null, "All Collections")}>
                    All Collections
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  {collections?.map((col) => (
                    <DropdownMenuItem
                      key={col.id}
                      onClick={() => handleCollectionFilter(col.id, col.name)}
                    >
                      {col.name} ({col.totalItems})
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
                  <DropdownMenuItem onClick={() => handleSort('price_asc', 'Price ↑')}>Price ↑</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleSort('price_desc', 'Price ↓')}>Price ↓</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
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
                {listings?.map((listing) => (
                  <Card
                    key={listing.listingId}
                    className="hover-elevate cursor-pointer overflow-hidden"
                    onClick={() => handleOpenBuyDialog(listing)}
                    data-testid={`card-listing-${listing.listingId}`}
                  >
                    <CardContent className="p-0">
                      <div
                        className="aspect-square bg-cover bg-center relative"
                        style={{ backgroundImage: `url(${listing.nft.imageUrl})` }}
                      >
                        {listing.listingType === 'auction' && (
                          <div className="absolute top-2 left-2">
                            <Badge className="bg-purple-600 text-white">
                              <Gavel className="h-3 w-3 mr-1" />
                              Auction
                            </Badge>
                          </div>
                        )}
                        {listing.nft.rarity && (
                          <div className="absolute top-2 right-2">
                            <Badge className={getRarityColor(listing.nft.rarity)}>
                              {listing.nft.rarity}
                            </Badge>
                          </div>
                        )}
                      </div>
                      <div className="p-4 space-y-2">
                        <h4 className="font-semibold line-clamp-1 text-base">
                          {listing.nft.name}
                        </h4>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Hash className="h-3 w-3" />
                          <span className="font-mono">{listing.serialNumber}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">
                            {listing.listingType === 'auction' ? 'Current Bid:' : 'Price:'}
                          </span>
                          <span className="text-base font-bold text-yellow-600">
                            {parseFloat(listing.highestBid || listing.priceOFT).toLocaleString()} OFT
                          </span>
                        </div>
                        {listing.listingType === 'auction' && listing.auctionEndTime && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {formatTimeLeft(listing.auctionEndTime)}
                          </div>
                        )}
                        <div className="text-xs text-muted-foreground line-clamp-1">
                          {listing.nft.collectionName}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {!isLoading && (!listings || listings.length === 0) && (
              <Card>
                <CardContent className="p-12 text-center">
                  <ShoppingCart className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">No NFTs currently listed for sale</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="my-assets">
            {!onfaUser ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <Wallet className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground mb-4">Connect your ONFA Pass to view your assets</p>
                  <Button 
                    onClick={() => setLoginDialogOpen(true)}
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    Connect ONFA Pass
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <>
                <Card className="mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Wallet className="h-5 w-5" />
                      Connected Wallet
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Pass ID</p>
                        <p className="font-mono font-semibold">{onfaUser.passId}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Wallet Address</p>
                        <p className="font-mono text-xs truncate">{onfaUser.walletAddress}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Display Name</p>
                        <p className="font-semibold">{onfaUser.displayName}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Total Assets</p>
                        <p className="font-semibold">{userAssets?.length || 0} NFTs</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {userAssets?.map((asset) => (
                    <Card
                      key={asset.serialNumber}
                      className="hover-elevate overflow-hidden"
                      data-testid={`card-asset-${asset.serialNumber}`}
                    >
                      <CardContent className="p-0">
                        <div
                          className="aspect-square bg-cover bg-center relative"
                          style={{ backgroundImage: `url(${asset.nft.imageUrl})` }}
                        >
                          {asset.isListed && (
                            <div className="absolute top-2 left-2">
                              <Badge className="bg-green-600 text-white">
                                <Tag className="h-3 w-3 mr-1" />
                                Listed
                              </Badge>
                            </div>
                          )}
                          {asset.nft.rarity && (
                            <div className="absolute top-2 right-2">
                              <Badge className={getRarityColor(asset.nft.rarity)}>
                                {asset.nft.rarity}
                              </Badge>
                            </div>
                          )}
                        </div>
                        <div className="p-4 space-y-2">
                          <h4 className="font-semibold line-clamp-1 text-base">
                            {asset.nft.name}
                          </h4>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Hash className="h-3 w-3" />
                            <span className="font-mono">{asset.serialNumber}</span>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {asset.nft.collectionName}
                          </div>
                          
                          {asset.isListed ? (
                            <Button
                              size="sm"
                              variant="outline"
                              className="w-full"
                              onClick={() => cancelListingMutation.mutate(asset.listingId!)}
                              disabled={cancelListingMutation.isPending}
                              data-testid={`button-cancel-${asset.serialNumber}`}
                            >
                              <X className="h-3 w-3 mr-1" />
                              Cancel Listing
                            </Button>
                          ) : isNativeApp ? (
                            <Button
                              size="sm"
                              variant="outline"
                              className="w-full"
                              onClick={() => window.open('https://mettiart.live/onfa', '_blank')}
                              data-testid={`button-list-web-${asset.serialNumber}`}
                            >
                              List on Web
                            </Button>
                          ) : (
                            <Button
                              size="sm"
                              className="w-full bg-green-600 hover:bg-green-700 text-white"
                              onClick={() => handleOpenListDialog(asset)}
                              data-testid={`button-list-${asset.serialNumber}`}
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

                {userAssets && userAssets.length === 0 && (
                  <Card>
                    <CardContent className="p-12 text-center">
                      <p className="text-muted-foreground">You don't own any NFTs on ONFA yet</p>
                    </CardContent>
                  </Card>
                )}
              </>
            )}
          </TabsContent>
        </Tabs>
      </main>

      <Dialog open={loginDialogOpen} onOpenChange={setLoginDialogOpen}>
        <DialogContent data-testid="dialog-onfa-login">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Wallet className="h-5 w-5 text-green-600" />
              Connect ONFA Pass
            </DialogTitle>
            <DialogDescription>
              Enter your ONFA Pass ID to connect and manage your NFTs
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="passId">ONFA Pass ID</Label>
              <Input
                id="passId"
                placeholder="e.g., demo-pass-001"
                value={passIdInput}
                onChange={(e) => setPassIdInput(e.target.value)}
                data-testid="input-pass-id"
              />
              <p className="text-xs text-muted-foreground">
                Use "demo-pass-001" to try with demo assets
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setLoginDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              className="bg-green-600 hover:bg-green-700 text-white"
              onClick={() => loginMutation.mutate(passIdInput)}
              disabled={!passIdInput || loginMutation.isPending}
              data-testid="button-confirm-connect"
            >
              {loginMutation.isPending ? "Connecting..." : "Connect"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={listDialogOpen} onOpenChange={setListDialogOpen}>
        <DialogContent data-testid="dialog-list-nft">
          <DialogHeader>
            <DialogTitle>List NFT for Sale</DialogTitle>
            <DialogDescription>
              Set a price for "{selectedAsset?.nft.name}" on the ONFA Exchange
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex items-center gap-2 p-3 bg-muted rounded-md">
              <Hash className="h-4 w-4 text-muted-foreground" />
              <span className="font-mono text-sm">{selectedAsset?.serialNumber}</span>
            </div>
            
            <div className="space-y-2">
              <Label>Listing Type</Label>
              <Select value={listingType} onValueChange={(v: 'fixed' | 'auction') => setListingType(v)}>
                <SelectTrigger data-testid="select-listing-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fixed">Fixed Price</SelectItem>
                  <SelectItem value="auction">Auction</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="price">
                {listingType === 'auction' ? 'Starting Price (OFT)' : 'Price (OFT)'}
              </Label>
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
            </div>

            {listingType === 'auction' && (
              <div className="space-y-2">
                <Label>Auction Duration</Label>
                <Select value={auctionDuration} onValueChange={setAuctionDuration}>
                  <SelectTrigger data-testid="select-auction-duration">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="12">12 Hours</SelectItem>
                    <SelectItem value="24">24 Hours</SelectItem>
                    <SelectItem value="48">48 Hours</SelectItem>
                    <SelectItem value="72">72 Hours</SelectItem>
                    <SelectItem value="168">7 Days</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setListDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              className="bg-green-600 hover:bg-green-700 text-white"
              onClick={handleListNft}
              disabled={listMutation.isPending}
              data-testid="button-confirm-list"
            >
              {listMutation.isPending ? "Listing..." : "List NFT"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={buyDialogOpen} onOpenChange={setBuyDialogOpen}>
        <DialogContent data-testid="dialog-buy-nft">
          <DialogHeader>
            <DialogTitle>
              {selectedListing?.listingType === 'auction' ? 'Place Bid' : 'Buy NFT'}
            </DialogTitle>
            <DialogDescription>
              {selectedListing?.nft.name}
            </DialogDescription>
          </DialogHeader>
          {selectedListing && (
            <div className="space-y-4 py-4">
              <div className="aspect-video bg-cover bg-center rounded-md" 
                style={{ backgroundImage: `url(${selectedListing.nft.imageUrl})` }} 
              />
              
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Hash className="h-4 w-4 text-muted-foreground" />
                  <span className="font-mono">{selectedListing.serialNumber}</span>
                </div>
                <p className="text-sm text-muted-foreground">{selectedListing.nft.description}</p>
              </div>

              <div className="p-4 bg-muted rounded-md space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {selectedListing.listingType === 'auction' ? 'Current Bid' : 'Price'}
                  </span>
                  <span className="font-bold text-yellow-600">
                    {parseFloat(selectedListing.highestBid || selectedListing.priceOFT).toLocaleString()} OFT
                  </span>
                </div>
                {selectedListing.listingType === 'auction' && selectedListing.auctionEndTime && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Time Left</span>
                    <span>{formatTimeLeft(selectedListing.auctionEndTime)}</span>
                  </div>
                )}
              </div>

              {selectedListing.listingType === 'auction' && (
                <div className="space-y-2">
                  <Label htmlFor="bid">Your Bid (OFT)</Label>
                  <Input
                    id="bid"
                    type="number"
                    min={parseFloat(selectedListing.highestBid || selectedListing.priceOFT) + 1}
                    step="1"
                    placeholder={`Min: ${parseFloat(selectedListing.highestBid || selectedListing.priceOFT) + 1} OFT`}
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                    data-testid="input-bid-amount"
                  />
                </div>
              )}
            </div>
          )}
          {isNativeApp && (
            <div className="p-3 bg-muted rounded-md text-sm text-muted-foreground" data-testid="notice-web-only">
              NFT transactions are available through our website. Tap "Open in Browser" to continue.
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setBuyDialogOpen(false)}>
              Cancel
            </Button>
            {isNativeApp ? (
              <Button
                variant="outline"
                onClick={() => {
                  setBuyDialogOpen(false);
                  window.open('https://mettiart.live/onfa', '_blank');
                }}
                data-testid="button-open-web"
              >
                Open in Browser
              </Button>
            ) : selectedListing?.listingType === 'auction' ? (
              <Button
                className="bg-purple-600 hover:bg-purple-700 text-white"
                onClick={() => bidMutation.mutate({ 
                  listingId: selectedListing.listingId, 
                  amount: bidAmount 
                })}
                disabled={!bidAmount || bidMutation.isPending}
                data-testid="button-place-bid"
              >
                <Gavel className="h-4 w-4 mr-2" />
                {bidMutation.isPending ? "Placing Bid..." : "Place Bid"}
              </Button>
            ) : (
              <Button
                className="bg-green-600 hover:bg-green-700 text-white"
                onClick={() => buyMutation.mutate(selectedListing!.listingId)}
                disabled={buyMutation.isPending}
                data-testid="button-buy-now"
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                {buyMutation.isPending ? "Processing..." : "Buy Now"}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
