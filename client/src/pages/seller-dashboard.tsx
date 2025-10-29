import { useQuery, useMutation } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { 
  Package, 
  TrendingUp, 
  CheckCircle2, 
  DollarSign,
  Camera,
  Eye,
  Edit,
  Trash2,
  Plus,
  Clock,
  Tag,
  ArrowLeft
} from "lucide-react";
import type { Listing, Transaction } from "@shared/schema";
import { format } from "date-fns";
import { StripeConnectOnboarding } from "@/components/stripe-connect-onboarding";

interface DashboardData {
  listings: Listing[];
  transactions: Transaction[];
  stats: {
    totalListings: number;
    activeListings: number;
    soldListings: number;
    totalSales: number;
    totalCommissions: number;
    netEarnings: number;
  };
}

interface Payout {
  id: number;
  sellerId: string;
  transactionId: number | null;
  amount: string;
  stripeTransferId: string | null;
  status: string;
  failureReason: string | null;
  createdAt: string;
  completedAt: string | null;
}

export default function SellerDashboardPage() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const { data, isLoading, isError } = useQuery<DashboardData>({
    queryKey: ["/api/seller/dashboard"],
    enabled: isAuthenticated,
  });

  const { data: payouts, isLoading: payoutsLoading } = useQuery<Payout[]>({
    queryKey: ['/api/payouts'],
    enabled: isAuthenticated,
  });

  const deleteMutation = useMutation({
    mutationFn: async (listingId: number) => {
      await apiRequest("DELETE", `/api/listings/${listingId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/seller/dashboard"] });
      toast({
        title: "Success",
        description: "Listing deleted successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete listing",
        variant: "destructive",
      });
    },
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardHeader>
            <CardTitle data-testid="text-login-required">Login Required</CardTitle>
            <CardDescription>Please sign in to access your seller dashboard</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/">
              <Button className="w-full" data-testid="button-sign-in">
                Sign In
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const activeListings = data?.listings.filter(l => l.status === 'active') || [];
  const soldListings = data?.listings.filter(l => l.status === 'sold') || [];

  const formatCurrency = (value: number | string) => {
    const num = typeof value === 'string' ? parseFloat(value) : value;
    return `$${num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const avgCommissionRate = data?.stats.totalSales 
    ? (data.stats.totalCommissions / data.stats.totalSales) * 100 
    : 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/marketplace">
              <Button variant="ghost" size="icon" data-testid="button-back">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-foreground" data-testid="text-page-title">
                Seller Dashboard
              </h1>
              <p className="text-sm text-muted-foreground" data-testid="text-page-subtitle">
                Manage your listings and track your sales
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/inventory">
              <Button variant="outline" size="sm" data-testid="link-inventory">
                <Package className="h-4 w-4 mr-2" />
                My Inventory
              </Button>
            </Link>
            <Link href="/">
              <Button variant="outline" size="sm" data-testid="link-identify">
                <Camera className="h-4 w-4 mr-2" />
                Identify Item
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Stats Cards */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i} data-testid={`skeleton-stat-${i}`}>
                <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-8 w-8 rounded-md" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-8 w-20 mb-2" />
                  <Skeleton className="h-3 w-32" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : isError ? (
          <Card data-testid="error-stats">
            <CardContent className="p-6 text-center text-muted-foreground">
              Failed to load dashboard data
            </CardContent>
          </Card>
        ) : data ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover-elevate" data-testid="card-total-listings">
              <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Listings
                </CardTitle>
                <Package className="h-8 w-8 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground" data-testid="stat-total-listings">
                  {data.stats.totalListings}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  All your marketplace items
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate" data-testid="card-active-listings">
              <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Active Listings
                </CardTitle>
                <TrendingUp className="h-8 w-8 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground" data-testid="stat-active-listings">
                  {data.stats.activeListings}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Currently available for sale
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate" data-testid="card-sold-items">
              <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Sold Items
                </CardTitle>
                <CheckCircle2 className="h-8 w-8 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground" data-testid="stat-sold-items">
                  {data.stats.soldListings}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Successfully completed sales
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate" data-testid="card-net-earnings">
              <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Net Earnings
                </CardTitle>
                <DollarSign className="h-8 w-8 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground" data-testid="stat-net-earnings">
                  {formatCurrency(data.stats.netEarnings)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  After commission deductions
                </p>
              </CardContent>
            </Card>
          </div>
        ) : null}

        {/* Stripe Connect Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-foreground">Payment Setup</h2>
              <p className="text-sm text-muted-foreground">Connect your account to receive payouts</p>
            </div>
          </div>
          <StripeConnectOnboarding />
        </div>

        {/* Tabs */}
        <Tabs defaultValue="active" className="space-y-6">
          <TabsList data-testid="tabs-list">
            <TabsTrigger value="active" data-testid="tab-active-listings">
              Active Listings ({activeListings.length})
            </TabsTrigger>
            <TabsTrigger value="sold" data-testid="tab-sold-items">
              Sold Items ({soldListings.length})
            </TabsTrigger>
            <TabsTrigger value="sales" data-testid="tab-sales-history">
              Sales History ({data?.transactions.length || 0})
            </TabsTrigger>
            <TabsTrigger value="payouts" data-testid="tab-payouts">
              Payouts ({payouts?.length || 0})
            </TabsTrigger>
          </TabsList>

          {/* Active Listings Tab */}
          <TabsContent value="active" className="space-y-4">
            {isLoading ? (
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="flex items-center gap-4">
                        <Skeleton className="h-20 w-20 rounded-md" />
                        <div className="flex-1 space-y-2">
                          <Skeleton className="h-5 w-48" />
                          <Skeleton className="h-4 w-32" />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ) : activeListings.length === 0 ? (
              <Card data-testid="empty-active-listings">
                <CardContent className="p-12 text-center space-y-4">
                  <Package className="h-16 w-16 text-muted-foreground mx-auto" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      No Active Listings
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      You don't have any active listings yet. Start by identifying an item.
                    </p>
                    <Link href="/">
                      <Button data-testid="button-create-first-listing">
                        <Plus className="h-4 w-4 mr-2" />
                        Create Your First Listing
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Item</TableHead>
                          <TableHead>Price</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {activeListings.map((listing) => (
                          <TableRow key={listing.id} data-testid={`row-listing-${listing.id}`}>
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <div className="h-12 w-12 rounded-md bg-muted flex items-center justify-center overflow-hidden">
                                  {listing.imageUrl ? (
                                    <img
                                      src={listing.imageUrl}
                                      alt={listing.itemName || 'Item'}
                                      className="h-full w-full object-cover"
                                      data-testid={`img-listing-${listing.id}`}
                                    />
                                  ) : (
                                    <Package className="h-6 w-6 text-muted-foreground" />
                                  )}
                                </div>
                                <div>
                                  <p className="font-medium text-foreground" data-testid={`text-name-${listing.id}`}>
                                    {listing.itemName}
                                  </p>
                                  {listing.category && (
                                    <p className="text-xs text-muted-foreground">
                                      {listing.category}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell data-testid={`text-price-${listing.id}`}>
                              {listing.listingType === 'auction' && listing.currentBid
                                ? formatCurrency(listing.currentBid)
                                : listing.price
                                ? formatCurrency(listing.price)
                                : 'N/A'}
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant={listing.listingType === 'auction' ? 'default' : 'secondary'}
                                data-testid={`badge-type-${listing.id}`}
                              >
                                {listing.listingType === 'auction' ? (
                                  <>
                                    <Clock className="h-3 w-3 mr-1" />
                                    Auction
                                  </>
                                ) : (
                                  <>
                                    <Tag className="h-3 w-3 mr-1" />
                                    Fixed-Price
                                  </>
                                )}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline" data-testid={`badge-status-${listing.id}`}>
                                {listing.status}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex items-center justify-end gap-2">
                                <Link href={`/marketplace/${listing.id}`}>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    data-testid={`button-view-${listing.id}`}
                                  >
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                </Link>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  data-testid={`button-delete-${listing.id}`}
                                  onClick={() => {
                                    if (confirm('Are you sure you want to delete this listing?')) {
                                      deleteMutation.mutate(listing.id);
                                    }
                                  }}
                                  disabled={deleteMutation.isPending}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Sold Items Tab */}
          <TabsContent value="sold" className="space-y-4">
            {isLoading ? (
              <Card>
                <CardContent className="p-6">
                  <Skeleton className="h-40 w-full" />
                </CardContent>
              </Card>
            ) : soldListings.length === 0 ? (
              <Card data-testid="empty-sold-items">
                <CardContent className="p-12 text-center space-y-4">
                  <CheckCircle2 className="h-16 w-16 text-muted-foreground mx-auto" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      No Sold Items Yet
                    </h3>
                    <p className="text-muted-foreground">
                      Your sold items will appear here once you complete a sale.
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Item</TableHead>
                          <TableHead>Sale Price</TableHead>
                          <TableHead>Sold Date</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {soldListings.map((listing) => {
                          const transaction = data?.transactions.find(t => t.listingId === listing.id);
                          return (
                            <TableRow key={listing.id} data-testid={`row-sold-${listing.id}`}>
                              <TableCell>
                                <div className="flex items-center gap-3">
                                  <div className="h-12 w-12 rounded-md bg-muted flex items-center justify-center overflow-hidden">
                                    {listing.imageUrl ? (
                                      <img
                                        src={listing.imageUrl}
                                        alt={listing.itemName || 'Item'}
                                        className="h-full w-full object-cover"
                                      />
                                    ) : (
                                      <Package className="h-6 w-6 text-muted-foreground" />
                                    )}
                                  </div>
                                  <div>
                                    <p className="font-medium text-foreground">
                                      {listing.itemName}
                                    </p>
                                    {listing.category && (
                                      <p className="text-xs text-muted-foreground">
                                        {listing.category}
                                      </p>
                                    )}
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell className="font-semibold text-foreground" data-testid={`text-sale-price-${listing.id}`}>
                                {transaction ? formatCurrency(transaction.salePrice) : 'N/A'}
                              </TableCell>
                              <TableCell data-testid={`text-sold-date-${listing.id}`}>
                                {listing.updatedAt ? format(new Date(listing.updatedAt), 'MMM d, yyyy') : 'N/A'}
                              </TableCell>
                              <TableCell className="text-right">
                                <Link href={`/marketplace/${listing.id}`}>
                                  <Button variant="ghost" size="sm" data-testid={`button-view-sold-${listing.id}`}>
                                    <Eye className="h-4 w-4 mr-2" />
                                    View
                                  </Button>
                                </Link>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Sales History Tab */}
          <TabsContent value="sales" className="space-y-4">
            {isLoading ? (
              <Card>
                <CardContent className="p-6">
                  <Skeleton className="h-40 w-full" />
                </CardContent>
              </Card>
            ) : !data?.transactions || data.transactions.length === 0 ? (
              <Card data-testid="empty-sales-history">
                <CardContent className="p-12 text-center space-y-4">
                  <DollarSign className="h-16 w-16 text-muted-foreground mx-auto" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      No Sales Yet
                    </h3>
                    <p className="text-muted-foreground">
                      Your sales history will appear here once you complete a transaction.
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Date</TableHead>
                          <TableHead>Item</TableHead>
                          <TableHead className="text-right">Sale Price</TableHead>
                          <TableHead className="text-right">Commission</TableHead>
                          <TableHead className="text-right">Your Payout</TableHead>
                          <TableHead>Payment ID</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {data?.transactions.map((transaction) => {
                          const listing = data?.listings.find(l => l.id === transaction.listingId);
                          const commissionRate = parseFloat(transaction.commissionRate);
                          return (
                            <TableRow key={transaction.id} data-testid={`row-transaction-${transaction.id}`}>
                              <TableCell data-testid={`text-date-${transaction.id}`}>
                                {transaction.createdAt 
                                  ? format(new Date(transaction.createdAt), 'MMM d, yyyy')
                                  : 'N/A'}
                              </TableCell>
                              <TableCell data-testid={`text-item-${transaction.id}`}>
                                {listing?.itemName || 'Unknown Item'}
                              </TableCell>
                              <TableCell className="text-right font-semibold text-foreground" data-testid={`text-sale-${transaction.id}`}>
                                {formatCurrency(transaction.salePrice)}
                              </TableCell>
                              <TableCell className="text-right text-muted-foreground" data-testid={`text-commission-${transaction.id}`}>
                                {formatCurrency(transaction.commissionAmount)}
                                <span className="text-xs ml-1">
                                  ({commissionRate.toFixed(1)}%)
                                </span>
                              </TableCell>
                              <TableCell className="text-right font-semibold text-foreground" data-testid={`text-payout-${transaction.id}`}>
                                {formatCurrency(transaction.sellerPayout)}
                              </TableCell>
                              <TableCell className="font-mono text-xs text-muted-foreground" data-testid={`text-payment-id-${transaction.id}`}>
                                {transaction.stripePaymentId 
                                  ? transaction.stripePaymentId.substring(0, 20) + '...'
                                  : 'N/A'}
                              </TableCell>
                            </TableRow>
                          );
                        })}
                        {/* Total Row */}
                        {data && (
                          <TableRow className="font-bold bg-muted/50" data-testid="row-totals">
                            <TableCell colSpan={2}>Totals</TableCell>
                            <TableCell className="text-right" data-testid="text-total-sales">
                              {formatCurrency(data.stats.totalSales)}
                            </TableCell>
                            <TableCell className="text-right" data-testid="text-total-commissions">
                              {formatCurrency(data.stats.totalCommissions)}
                            </TableCell>
                            <TableCell className="text-right" data-testid="text-total-payout">
                              {formatCurrency(data.stats.netEarnings)}
                            </TableCell>
                            <TableCell></TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Payouts Tab */}
          <TabsContent value="payouts" className="space-y-4">
            {payoutsLoading ? (
              <Card>
                <CardContent className="p-6">
                  <Skeleton className="h-40 w-full" />
                </CardContent>
              </Card>
            ) : !payouts || payouts.length === 0 ? (
              <Card data-testid="empty-payouts">
                <CardContent className="p-12 text-center space-y-4">
                  <DollarSign className="h-16 w-16 text-muted-foreground mx-auto" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      No Payouts Yet
                    </h3>
                    <p className="text-muted-foreground">
                      Your payout history will appear here after you connect Stripe and complete a sale.
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <>
                <Card className="mb-4" data-testid="card-payout-summary">
                  <CardHeader>
                    <CardTitle>Payout Summary</CardTitle>
                    <CardDescription>Track your earnings and transfers</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">Total Paid Out</p>
                        <p className="text-2xl font-bold text-foreground" data-testid="text-total-paid">
                          {formatCurrency(
                            payouts
                              .filter(p => p.status === 'completed')
                              .reduce((sum, p) => sum + parseFloat(p.amount), 0)
                          )}
                        </p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">Pending Balance</p>
                        <p className="text-2xl font-bold text-foreground" data-testid="text-pending-balance">
                          {formatCurrency(
                            payouts
                              .filter(p => p.status === 'pending')
                              .reduce((sum, p) => sum + parseFloat(p.amount), 0)
                          )}
                        </p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">Total Payouts</p>
                        <p className="text-2xl font-bold text-foreground" data-testid="text-payout-count">
                          {payouts.length}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Date</TableHead>
                            <TableHead>Transaction</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Transfer ID</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {payouts.map((payout) => {
                            const transaction = data?.transactions.find(t => t.id === payout.transactionId);
                            const listing = transaction 
                              ? data?.listings.find(l => l.id === transaction.listingId)
                              : null;
                            return (
                              <TableRow key={payout.id} data-testid={`row-payout-${payout.id}`}>
                                <TableCell data-testid={`text-payout-date-${payout.id}`}>
                                  {payout.createdAt 
                                    ? format(new Date(payout.createdAt), 'MMM d, yyyy')
                                    : 'N/A'}
                                </TableCell>
                                <TableCell data-testid={`text-payout-item-${payout.id}`}>
                                  {listing?.itemName || `Transaction #${payout.transactionId || 'N/A'}`}
                                </TableCell>
                                <TableCell className="text-right font-semibold text-foreground" data-testid={`text-payout-amount-${payout.id}`}>
                                  {formatCurrency(payout.amount)}
                                </TableCell>
                                <TableCell>
                                  <Badge
                                    variant={
                                      payout.status === 'completed' ? 'default' :
                                      payout.status === 'pending' ? 'secondary' :
                                      payout.status === 'failed' ? 'destructive' :
                                      'outline'
                                    }
                                    data-testid={`badge-payout-status-${payout.id}`}
                                  >
                                    {payout.status}
                                  </Badge>
                                  {payout.failureReason && (
                                    <p className="text-xs text-destructive mt-1">
                                      {payout.failureReason}
                                    </p>
                                  )}
                                </TableCell>
                                <TableCell className="font-mono text-xs text-muted-foreground" data-testid={`text-transfer-id-${payout.id}`}>
                                  {payout.stripeTransferId 
                                    ? payout.stripeTransferId.substring(0, 20) + '...'
                                    : 'N/A'}
                                </TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </TabsContent>
        </Tabs>

        {/* Financial Summary Card */}
        {!isLoading && data && data.transactions.length > 0 && (
          <Card data-testid="card-financial-summary">
            <CardHeader>
              <CardTitle>Financial Summary</CardTitle>
              <CardDescription>Overview of your sales performance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Total Sales Revenue</p>
                  <p className="text-2xl font-bold text-foreground" data-testid="text-summary-sales">
                    {formatCurrency(data.stats.totalSales)}
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Total Commission Paid (Avg {avgCommissionRate.toFixed(1)}%)
                  </p>
                  <p className="text-2xl font-bold text-foreground" data-testid="text-summary-commission">
                    {formatCurrency(data.stats.totalCommissions)}
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Net Earnings</p>
                  <p className="text-2xl font-bold text-primary" data-testid="text-summary-earnings">
                    {formatCurrency(data.stats.netEarnings)}
                  </p>
                </div>
              </div>
              
              <div className="pt-4 border-t border-border">
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-4 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ 
                        width: `${data.stats.totalSales > 0 
                          ? (data.stats.netEarnings / data.stats.totalSales) * 100 
                          : 0}%` 
                      }}
                      data-testid="progress-earnings"
                    />
                  </div>
                  <p className="text-sm text-muted-foreground whitespace-nowrap">
                    {data.stats.totalSales > 0 
                      ? ((data.stats.netEarnings / data.stats.totalSales) * 100).toFixed(1)
                      : 0}% 
                    kept after commission
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
