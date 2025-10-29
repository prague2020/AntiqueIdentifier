import { useEffect } from "react";
import { useLocation, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CheckCircle2, Package, ArrowRight, Home } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function CheckoutSuccessPage() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(location.split('?')[1] || '');
  const sessionId = searchParams.get('session_id');

  const { data: session, isLoading, error } = useQuery<any>({
    queryKey: ['/api/checkout/session', sessionId],
    enabled: !!sessionId,
  });

  if (!sessionId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-6">
        <Card className="max-w-md w-full">
          <CardHeader>
            <CardTitle>Invalid Session</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              No session ID was provided. Please check your link.
            </p>
            <Link href="/marketplace/browse">
              <Button className="w-full" data-testid="button-back-to-marketplace">
                Back to Marketplace
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-6">
        <Card className="max-w-2xl w-full">
          <CardHeader className="text-center">
            <Skeleton className="h-16 w-16 rounded-full mx-auto mb-4" />
            <Skeleton className="h-8 w-3/4 mx-auto mb-2" />
            <Skeleton className="h-4 w-1/2 mx-auto" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-20 w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error || !session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-6">
        <Card className="max-w-md w-full">
          <CardHeader>
            <CardTitle>Error Loading Payment Details</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              We couldn't load your payment details. Please contact support if you were charged.
            </p>
            <Link href="/marketplace/browse">
              <Button className="w-full" data-testid="button-back-to-marketplace">
                Back to Marketplace
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const amountTotal = session.amount_total ? (session.amount_total / 100).toFixed(2) : '0.00';
  const itemName = session.line_items?.data?.[0]?.description || 'Your Purchase';
  const isAuction = session.metadata?.isAuction === 'true';
  const reserveFee = session.metadata?.reserveFee ? parseFloat(session.metadata.reserveFee) : 0;

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <Card className="max-w-2xl w-full">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mb-4">
            <CheckCircle2 className="h-10 w-10 text-green-600 dark:text-green-500" data-testid="icon-success" />
          </div>
          <CardTitle className="text-3xl font-bold" data-testid="text-title">
            {isAuction ? "Congratulations! You Won the Auction!" : "Payment Successful!"}
          </CardTitle>
          <CardDescription className="text-base mt-2">
            {isAuction 
              ? "Your winning bid has been confirmed and payment processed"
              : "Your order has been confirmed and is being processed"
            }
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <Separator />
          
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">{isAuction ? "Auction Details" : "Order Details"}</h3>
            
            <div className="bg-muted rounded-lg p-4 space-y-3">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground mb-1">Item</p>
                  <p className="font-medium" data-testid="text-item-name">{itemName}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground mb-1">Total Paid</p>
                  <p className="font-bold text-xl" data-testid="text-amount">
                    ${amountTotal}
                  </p>
                </div>
              </div>
              
              {isAuction && reserveFee > 0 && (
                <>
                  <Separator />
                  <div className="text-sm space-y-1">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Winning Bid</span>
                      <span className="font-medium">${(parseFloat(amountTotal) - reserveFee).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Reserve Fee</span>
                      <span className="font-medium">${reserveFee.toFixed(2)}</span>
                    </div>
                  </div>
                </>
              )}
              
              <Separator />
              
              <div>
                <p className="text-sm text-muted-foreground mb-1">Payment ID</p>
                <p className="font-mono text-xs" data-testid="text-session-id">
                  {sessionId}
                </p>
              </div>
              
              {session.customer_email && (
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Confirmation Email</p>
                  <p className="text-sm" data-testid="text-email">
                    {session.customer_email}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <div className="flex gap-3">
              <Package className="h-5 w-5 text-blue-600 dark:text-blue-500 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-medium text-sm text-blue-900 dark:text-blue-100">
                  What happens next?
                </p>
                <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                  {isAuction 
                    ? "You'll receive a confirmation email shortly with your auction win details. The seller will be notified and will arrange delivery of your item soon."
                    : "You'll receive a confirmation email shortly with your order details. The seller will be notified and will process your order soon."
                  }
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/marketplace/browse" className="flex-1">
              <Button 
                variant="outline" 
                className="w-full gap-2"
                data-testid="button-continue-shopping"
              >
                <Home className="h-4 w-4" />
                Continue Shopping
              </Button>
            </Link>
            <Link href="/marketplace" className="flex-1">
              <Button 
                className="w-full gap-2"
                data-testid="button-view-marketplace"
              >
                View Marketplace
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
