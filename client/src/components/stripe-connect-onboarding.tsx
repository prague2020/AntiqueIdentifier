import { useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { CheckCircle2, AlertCircle, ExternalLink, Loader2 } from "lucide-react";

interface StripeConnectStatus {
  connected: boolean;
  onboardingComplete: boolean;
  payoutsEnabled: boolean;
  accountId: string | null;
}

export function StripeConnectOnboarding() {
  const { user } = useAuth();
  const { toast } = useToast();

  const { data: status, isLoading, refetch } = useQuery<StripeConnectStatus>({
    queryKey: ['/api/stripe/connect/status'],
    enabled: !!user,
  });

  const connectMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest<{ url: string }>('/api/stripe/connect/onboard', 'POST', {});
    },
    onSuccess: (data) => {
      window.location.href = data.url;
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to start Stripe Connect onboarding. Please try again.",
        variant: "destructive",
      });
    },
  });

  const dashboardMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest<{ url: string }>('/api/stripe/connect/dashboard', 'GET');
    },
    onSuccess: (data) => {
      window.open(data.url, '_blank');
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to open Stripe Dashboard. Please try again.",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    
    if (params.get('stripe_onboarding') === 'complete') {
      refetch();
      toast({
        title: "Stripe Connected!",
        description: "Your account is ready to receive payouts.",
      });
      window.history.replaceState({}, '', window.location.pathname);
    } else if (params.get('stripe_refresh') === 'true') {
      refetch();
      toast({
        title: "Connection Incomplete",
        description: "Please complete the Stripe onboarding process to receive payouts.",
        variant: "destructive",
      });
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, [refetch, toast]);

  if (isLoading) {
    return (
      <Card data-testid="card-stripe-onboarding">
        <CardHeader>
          <Skeleton className="h-6 w-48 mb-2" />
          <Skeleton className="h-4 w-full" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-10 w-full" />
        </CardContent>
      </Card>
    );
  }

  if (!status?.connected) {
    return (
      <Card data-testid="card-stripe-onboarding" className="border-primary/20">
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div>
              <CardTitle className="text-foreground">Connect Stripe to Receive Payouts</CardTitle>
              <CardDescription className="mt-2">
                Set up your Stripe account to automatically receive earnings from your sales. 
                Stripe will securely transfer funds directly to your bank account.
              </CardDescription>
            </div>
            <AlertCircle className="h-6 w-6 text-primary flex-shrink-0" />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              <span>Automatic transfers after each sale</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              <span>Secure bank account linking via Stripe</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              <span>Track all payouts in your dashboard</span>
            </div>
          </div>
          <Button
            onClick={() => connectMutation.mutate()}
            disabled={connectMutation.isPending}
            className="w-full"
            data-testid="button-stripe-connect"
          >
            {connectMutation.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Connecting...
              </>
            ) : (
              'Connect with Stripe'
            )}
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="card-stripe-onboarding">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <CardTitle className="text-foreground">Stripe Connected</CardTitle>
              {status.payoutsEnabled ? (
                <Badge variant="default" className="bg-green-500 hover:bg-green-600" data-testid="text-stripe-status">
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  Active
                </Badge>
              ) : (
                <Badge variant="secondary" data-testid="text-stripe-status">
                  <AlertCircle className="h-3 w-3 mr-1" />
                  Pending Setup
                </Badge>
              )}
            </div>
            <CardDescription>
              {status.payoutsEnabled 
                ? "Your account is ready to receive automatic payouts from sales."
                : "Complete your Stripe setup to enable automatic payouts."}
            </CardDescription>
          </div>
          <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0" />
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="text-sm space-y-1">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Account ID:</span>
            <span className="font-mono text-xs text-foreground">{status.accountId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Onboarding:</span>
            <span className="text-foreground">
              {status.onboardingComplete ? 'Complete' : 'Incomplete'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Payouts:</span>
            <span className="text-foreground">
              {status.payoutsEnabled ? 'Enabled' : 'Disabled'}
            </span>
          </div>
        </div>
        <Button
          onClick={() => dashboardMutation.mutate()}
          disabled={dashboardMutation.isPending}
          variant="outline"
          className="w-full"
          data-testid="link-stripe-dashboard"
        >
          {dashboardMutation.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Opening...
            </>
          ) : (
            <>
              <ExternalLink className="mr-2 h-4 w-4" />
              Open Stripe Dashboard
            </>
          )}
        </Button>
        {!status.payoutsEnabled && (
          <Button
            onClick={() => connectMutation.mutate()}
            disabled={connectMutation.isPending}
            className="w-full"
            data-testid="button-stripe-reconnect"
          >
            {connectMutation.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Connecting...
              </>
            ) : (
              'Complete Stripe Setup'
            )}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
