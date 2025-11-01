import { useMutation } from "@tanstack/react-query";
import { AppHeader } from "@/components/app-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Database, Loader2, CheckCircle, Package } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { useState } from "react";

export default function SeedDemo() {
  const { toast } = useToast();
  const [seeded, setSeeded] = useState(false);

  const seedMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest('POST', '/api/admin/seed-demo-data');
      return await response.json();
    },
    onSuccess: (data: any) => {
      setSeeded(true);
      toast({
        title: "Demo Data Seeded!",
        description: `Added ${data.details.auctions} auctions, ${data.details.catalogItems} catalog items, ${data.details.fractionalAssets} fractional assets`,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to seed demo data",
        variant: "destructive",
      });
    },
  });

  return (
    <>
      <AppHeader />
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-6 w-6 text-primary" />
              Seed Demo Data
            </CardTitle>
            <CardDescription>
              Populate the database with demo content for showcasing
            </CardDescription>
          </CardHeader>
          <CardContent>
            {seeded ? (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                  <CheckCircle className="h-5 w-5" />
                  <p className="font-medium">Demo data seeded successfully!</p>
                </div>
                <div className="rounded-md border border-border bg-muted/30 p-4 space-y-2">
                  <p className="text-sm font-medium">What was added:</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>✓ 8 Auction listings</li>
                    <li>✓ 6 Fixed-price catalog items</li>
                    <li>✓ 5 Fractional investment assets</li>
                    <li>✓ 1 Demo dealer account</li>
                  </ul>
                </div>
                <Button
                  onClick={() => window.location.href = '/'}
                  className="w-full"
                  data-testid="button-goto-home"
                >
                  Go to Homepage
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="rounded-md border border-border bg-muted/30 p-4">
                  <p className="text-sm text-muted-foreground mb-3">
                    This will populate your database with demo content including:
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li className="flex items-center gap-2">
                      <Package className="h-3 w-3" />
                      8 Auction listings (live bidding items)
                    </li>
                    <li className="flex items-center gap-2">
                      <Package className="h-3 w-3" />
                      6 Fixed-price catalog items
                    </li>
                    <li className="flex items-center gap-2">
                      <Package className="h-3 w-3" />
                      5 Fractional investment assets
                    </li>
                    <li className="flex items-center gap-2">
                      <Package className="h-3 w-3" />
                      1 Demo dealer user account
                    </li>
                  </ul>
                </div>
                <Button
                  onClick={() => seedMutation.mutate()}
                  disabled={seedMutation.isPending}
                  className="w-full"
                  data-testid="button-seed-demo"
                >
                  {seedMutation.isPending ? (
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
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
