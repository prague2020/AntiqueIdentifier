import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/hooks/useAuth';
import { AppHeader } from '@/components/app-header';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { TrendingUp, Eye, DollarSign, ShoppingCart, Target, Star } from 'lucide-react';
import { Link } from 'wouter';

type AnalyticsData = {
  totalViews: number;
  totalUniqueViews: number;
  totalSales: number;
  totalRevenue: number;
  totalCommission: number;
  conversionRate: string;
  activeListings: number;
  totalListings: number;
  bestPerformers: Array<{
    id: number;
    title: string;
    views: number;
    uniqueViews: number;
    watches: number;
    price: string | null;
    status: string;
  }>;
};

export default function AnalyticsDashboardPage() {
  const { isAuthenticated } = useAuth();

  const { data: analytics, isLoading } = useQuery<AnalyticsData>({
    queryKey: ['/api/seller/analytics'],
    enabled: isAuthenticated,
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background">
        <AppHeader />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-foreground mb-6" data-testid="text-page-title">
            Analytics Dashboard
          </h1>
          <Card className="p-12 text-center">
            <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">Login Required</h2>
            <p className="text-muted-foreground mb-6">
              Please log in to view your analytics.
            </p>
            <Button onClick={() => window.location.href = '/api/login'} data-testid="button-login">
              Log In
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground" data-testid="text-page-title">
              Analytics Dashboard
            </h1>
            <p className="text-muted-foreground mt-1">
              Track your performance and optimize your listings
            </p>
          </div>
          <Link href="/seller/dashboard">
            <Button variant="outline" data-testid="button-seller-dashboard">
              Seller Dashboard
            </Button>
          </Link>
        </div>

        {isLoading ? (
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-4">
              {[1, 2, 3, 4].map((i) => (
                <Card key={i} className="p-6">
                  <Skeleton className="h-4 w-24 mb-2" />
                  <Skeleton className="h-8 w-16" />
                </Card>
              ))}
            </div>
            <Card className="p-6">
              <Skeleton className="h-6 w-48 mb-4" />
              <Skeleton className="h-32 w-full" />
            </Card>
          </div>
        ) : analytics ? (
          <div className="space-y-6">
            {/* Key Metrics */}
            <div className="grid gap-4 md:grid-cols-4">
              <Card className="p-6" data-testid="card-total-views">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Total Views</span>
                  <Eye className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="text-3xl font-bold text-foreground">
                  {analytics.totalViews.toLocaleString()}
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  {analytics.totalUniqueViews.toLocaleString()} unique
                </p>
              </Card>

              <Card className="p-6" data-testid="card-total-sales">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Total Sales</span>
                  <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="text-3xl font-bold text-foreground">
                  {analytics.totalSales}
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  {analytics.activeListings} active listings
                </p>
              </Card>

              <Card className="p-6" data-testid="card-total-revenue">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Total Revenue</span>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="text-3xl font-bold text-foreground">
                  ${analytics.totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  ${analytics.totalCommission.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} fees
                </p>
              </Card>

              <Card className="p-6" data-testid="card-conversion-rate">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Conversion Rate</span>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="text-3xl font-bold text-foreground">
                  {analytics.conversionRate}%
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Sales / Unique Views
                </p>
              </Card>
            </div>

            {/* Best Performing Listings */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-6">
                <Star className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-bold text-foreground">Top Performing Listings</h2>
              </div>

              {analytics.bestPerformers.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  No listings yet. Create your first listing to see performance data.
                </p>
              ) : (
                <div className="space-y-4">
                  {analytics.bestPerformers.map((listing, index) => (
                    <Link key={listing.id} href={`/marketplace/${listing.id}`}>
                      <div 
                        className="flex items-center justify-between p-4 rounded-md bg-muted/50 hover-elevate active-elevate-2 cursor-pointer"
                        data-testid={`listing-${listing.id}`}
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl font-bold text-muted-foreground">
                              #{index + 1}
                            </span>
                            <div>
                              <h3 className="font-semibold text-foreground">{listing.title}</h3>
                              <p className="text-sm text-muted-foreground">
                                {listing.status === 'active' ? 'Active' : 'Inactive'} · ${listing.price}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-6 text-sm">
                          <div className="text-center">
                            <div className="font-semibold text-foreground">{listing.views}</div>
                            <div className="text-muted-foreground">Views</div>
                          </div>
                          <div className="text-center">
                            <div className="font-semibold text-foreground">{listing.uniqueViews}</div>
                            <div className="text-muted-foreground">Unique</div>
                          </div>
                          <div className="text-center">
                            <div className="font-semibold text-foreground">{listing.watches}</div>
                            <div className="text-muted-foreground">Watches</div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </Card>

            {/* Insights */}
            <Card className="p-6 bg-primary/5 border-primary/20">
              <h3 className="font-semibold text-foreground mb-2">💡 Insights</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                {parseFloat(analytics.conversionRate) < 1 && (
                  <p>• Your conversion rate is below 1%. Consider improving your listing titles, photos, and descriptions.</p>
                )}
                {analytics.totalUniqueViews > 0 && analytics.totalSales === 0 && (
                  <p>• You have views but no sales yet. Try adjusting your pricing or offering promotions.</p>
                )}
                {analytics.activeListings < 5 && (
                  <p>• Adding more active listings can increase your visibility and sales opportunities.</p>
                )}
                {parseFloat(analytics.conversionRate) >= 3 && (
                  <p>• Great job! Your {analytics.conversionRate}% conversion rate is excellent. Keep up the good work!</p>
                )}
              </div>
            </Card>
          </div>
        ) : (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground">No analytics data available yet.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
