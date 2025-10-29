import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { XCircle, ArrowLeft, Home } from "lucide-react";

export default function CheckoutCancelPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <Card className="max-w-md w-full">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-amber-100 dark:bg-amber-900/20 rounded-full flex items-center justify-center mb-4">
            <XCircle className="h-10 w-10 text-amber-600 dark:text-amber-500" data-testid="icon-cancel" />
          </div>
          <CardTitle className="text-2xl font-bold" data-testid="text-title">
            Payment Cancelled
          </CardTitle>
          <CardDescription className="text-base mt-2">
            Your order was not completed
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <div className="bg-muted rounded-lg p-4 text-center">
            <p className="text-muted-foreground">
              Don't worry, you haven't been charged. You can return to the item and try again when you're ready.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <Button 
              variant="outline" 
              className="w-full gap-2"
              onClick={() => window.history.back()}
              data-testid="button-back-to-listing"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Listing
            </Button>
            
            <Link href="/marketplace/browse">
              <Button 
                className="w-full gap-2"
                data-testid="button-browse-marketplace"
              >
                <Home className="h-4 w-4" />
                Browse Marketplace
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
