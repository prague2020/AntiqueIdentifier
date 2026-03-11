import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { AppHeader } from "@/components/app-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Shield, Loader2, Database, Tag, ChevronRight, ShieldCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { format } from "date-fns";
import { Link } from "wouter";

type AdminSetting = {
  id: number;
  settingKey: string;
  settingValue: string;
  description: string | null;
  updatedAt: Date | null;
};

export default function AdminPanel() {
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  
  const [fixedCommission, setFixedCommission] = useState("");
  const [auctionCommission, setAuctionCommission] = useState("");
  const [reserveFee, setReserveFee] = useState("");

  const { data: adminCheck, isLoading: isCheckingAdmin } = useQuery<{ isAdmin: boolean }>({
    queryKey: ['/api/admin/check'],
    enabled: isAuthenticated,
  });

  const { data: settings, isLoading: isLoadingSettings } = useQuery<AdminSetting[]>({
    queryKey: ['/api/admin/settings'],
    enabled: isAuthenticated && adminCheck?.isAdmin === true,
  });

  useEffect(() => {
    if (settings) {
      const fixedSetting = settings.find((s: AdminSetting) => s.settingKey === 'fixed_price_commission');
      const auctionSetting = settings.find((s: AdminSetting) => s.settingKey === 'auction_commission');
      const reserveSetting = settings.find((s: AdminSetting) => s.settingKey === 'reserve_fee');
      
      if (fixedSetting) setFixedCommission(fixedSetting.settingValue);
      if (auctionSetting) setAuctionCommission(auctionSetting.settingValue);
      if (reserveSetting) setReserveFee(reserveSetting.settingValue);
    }
  }, [settings]);

  const updateSettingMutation = useMutation({
    mutationFn: async ({ key, value }: { key: string; value: string }) => {
      return await apiRequest('PATCH', `/api/admin/settings/${key}`, { value });
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/settings'] });
      toast({
        title: "Setting updated",
        description: `Successfully updated ${variables.key.replace(/_/g, ' ')}`,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update setting",
        variant: "destructive",
      });
    },
  });

  const seedDemoDataMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest('POST', '/api/admin/seed-demo-data', {});
    },
    onSuccess: (data: any) => {
      toast({
        title: "Success!",
        description: `Demo data seeded: ${data.details.auctions} auctions, ${data.details.catalogItems} catalog items, ${data.details.fractionalAssets} fractional assets`,
      });
      queryClient.invalidateQueries({ queryKey: ['/api/listings'] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to seed demo data",
        variant: "destructive",
      });
    },
  });

  const validateAndUpdate = (key: string, value: string) => {
    const numValue = parseFloat(value);
    
    if (isNaN(numValue) || numValue < 0) {
      toast({
        title: "Invalid value",
        description: "Please enter a positive number",
        variant: "destructive",
      });
      return;
    }

    updateSettingMutation.mutate({ key, value });
  };

  if (!isAuthenticated) {
    return (
      <>
        <AppHeader />
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
          <Card className="max-w-md">
            <CardHeader>
              <CardTitle>Authentication Required</CardTitle>
              <CardDescription>Please log in to access the admin panel.</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </>
    );
  }

  if (isCheckingAdmin) {
    return (
      <>
        <AppHeader />
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </>
    );
  }

  if (!adminCheck?.isAdmin) {
    return (
      <>
        <AppHeader />
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
          <Card className="max-w-md">
            <CardHeader>
              <CardTitle>Access Denied</CardTitle>
              <CardDescription>
                You do not have permission to access the admin panel.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </>
    );
  }

  const fixedSetting = settings?.find(s => s.settingKey === 'fixed_price_commission');
  const auctionSetting = settings?.find(s => s.settingKey === 'auction_commission');
  const reserveSetting = settings?.find(s => s.settingKey === 'reserve_fee');

  return (
    <>
      <AppHeader />
      <div className="min-h-screen bg-background" data-testid="page-admin">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center gap-3 mb-8">
            <Shield className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-3xl font-bold text-foreground">Admin Panel</h1>
              <p className="text-muted-foreground">Manage platform commission rates and fees</p>
            </div>
          </div>

          {isLoadingSettings ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="h-5 w-5" />
                    Database Management
                  </CardTitle>
                  <CardDescription>
                    Seed the database with demo data for showcasing the platform
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="rounded-md border border-border bg-muted/30 p-4">
                      <p className="text-sm text-muted-foreground mb-3">
                        This will add demo auction listings, catalog items, and fractional assets to your database. 
                        Perfect for production sites being used as demos.
                      </p>
                      <ul className="text-sm text-muted-foreground space-y-1 mb-4">
                        <li>• 8 Auction Listings (various categories)</li>
                        <li>• 6 Fixed-Price Catalog Items</li>
                        <li>• 5 Fractional Investment Assets</li>
                        <li>• 1 Demo Dealer Account</li>
                      </ul>
                    </div>
                    <Button
                      onClick={() => seedDemoDataMutation.mutate()}
                      disabled={seedDemoDataMutation.isPending}
                      className="w-full"
                      data-testid="button-seed-demo-data"
                    >
                      {seedDemoDataMutation.isPending ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Seeding Database...
                        </>
                      ) : (
                        <>
                          <Database className="h-4 w-4 mr-2" />
                          Seed Demo Data
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Tag className="h-5 w-5" />
                    Brand Category Management
                  </CardTitle>
                  <CardDescription>
                    Train AI to identify authentic vs. counterfeit luxury items
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="rounded-md border border-border bg-muted/30 p-4">
                      <p className="text-sm text-muted-foreground mb-3">
                        Create brand classes (e.g., "Louis Vuitton" and "Fake Louis Vuitton") and add sample images 
                        to train the AI recognition system.
                      </p>
                      <ul className="text-sm text-muted-foreground space-y-1 mb-4">
                        <li>• Create authentic and counterfeit classes for each brand</li>
                        <li>• Upload 10-20+ sample images per class</li>
                        <li>• AI automatically retrains when images are added</li>
                      </ul>
                    </div>
                    <Link href="/admin/brands">
                      <Button
                        className="w-full"
                        data-testid="button-go-brand-management"
                      >
                        <Tag className="h-4 w-4 mr-2" />
                        Manage Brand Categories
                        <ChevronRight className="h-4 w-4 ml-auto" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5" />
                    Authentication Review Queue
                  </CardTitle>
                  <CardDescription>
                    Review paid human authentication requests and override AI verdicts
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href="/admin/auth-review">
                    <Button className="w-full" data-testid="button-go-auth-review">
                      <ShieldCheck className="h-4 w-4 mr-2" />
                      Open Review Queue
                      <ChevronRight className="h-4 w-4 ml-auto" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Fixed-Price Commission Rate</CardTitle>
                  <CardDescription>
                    {fixedSetting?.description || "Commission rate for fixed-price sales (%)"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-end gap-4">
                      <div className="flex-1">
                        <Label htmlFor="fixed-commission">Commission Rate (%)</Label>
                        <Input
                          id="fixed-commission"
                          type="number"
                          step="0.01"
                          min="0"
                          value={fixedCommission}
                          onChange={(e) => setFixedCommission(e.target.value)}
                          placeholder="2.5"
                          data-testid="input-fixed-commission"
                        />
                      </div>
                      <Button
                        onClick={() => validateAndUpdate('fixed_price_commission', fixedCommission)}
                        disabled={updateSettingMutation.isPending}
                        data-testid="button-save-fixed-commission"
                      >
                        {updateSettingMutation.isPending ? (
                          <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            Saving...
                          </>
                        ) : (
                          'Save'
                        )}
                      </Button>
                    </div>
                    {fixedSetting?.updatedAt && (
                      <p className="text-sm text-muted-foreground">
                        Last updated: {format(new Date(fixedSetting.updatedAt), 'PPpp')}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Auction Commission Rate</CardTitle>
                  <CardDescription>
                    {auctionSetting?.description || "Commission rate for auction sales (%)"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-end gap-4">
                      <div className="flex-1">
                        <Label htmlFor="auction-commission">Commission Rate (%)</Label>
                        <Input
                          id="auction-commission"
                          type="number"
                          step="0.01"
                          min="0"
                          value={auctionCommission}
                          onChange={(e) => setAuctionCommission(e.target.value)}
                          placeholder="10"
                          data-testid="input-auction-commission"
                        />
                      </div>
                      <Button
                        onClick={() => validateAndUpdate('auction_commission', auctionCommission)}
                        disabled={updateSettingMutation.isPending}
                        data-testid="button-save-auction-commission"
                      >
                        {updateSettingMutation.isPending ? (
                          <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            Saving...
                          </>
                        ) : (
                          'Save'
                        )}
                      </Button>
                    </div>
                    {auctionSetting?.updatedAt && (
                      <p className="text-sm text-muted-foreground">
                        Last updated: {format(new Date(auctionSetting.updatedAt), 'PPpp')}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Auction Reserve Fee</CardTitle>
                  <CardDescription>
                    {reserveSetting?.description || "Reserve fee for auctions when reserve equals market price ($)"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-end gap-4">
                      <div className="flex-1">
                        <Label htmlFor="reserve-fee">Reserve Fee ($)</Label>
                        <Input
                          id="reserve-fee"
                          type="number"
                          step="1"
                          min="0"
                          value={reserveFee}
                          onChange={(e) => setReserveFee(e.target.value)}
                          placeholder="50"
                          data-testid="input-reserve-fee"
                        />
                      </div>
                      <Button
                        onClick={() => validateAndUpdate('reserve_fee', reserveFee)}
                        disabled={updateSettingMutation.isPending}
                        data-testid="button-save-reserve-fee"
                      >
                        {updateSettingMutation.isPending ? (
                          <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            Saving...
                          </>
                        ) : (
                          'Save'
                        )}
                      </Button>
                    </div>
                    {reserveSetting?.updatedAt && (
                      <p className="text-sm text-muted-foreground">
                        Last updated: {format(new Date(reserveSetting.updatedAt), 'PPpp')}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
