import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useAuth } from "@/hooks/useAuth";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { DollarSign } from "lucide-react";

interface MakeOfferDialogProps {
  listingId: number;
  currentPrice: string;
  itemName: string;
  children?: React.ReactNode;
  variant?: "default" | "outline" | "ghost" | "destructive" | "secondary";
  className?: string;
}

export function MakeOfferDialog({
  listingId,
  currentPrice,
  itemName,
  children,
  variant = "outline",
  className = "",
}: MakeOfferDialogProps) {
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [offerAmount, setOfferAmount] = useState("");
  const [message, setMessage] = useState("");

  const currentPriceNum = parseFloat(currentPrice);
  const suggestedOffer = Math.round(currentPriceNum * 0.9); // Suggest 10% off

  const createOfferMutation = useMutation({
    mutationFn: async (data: { listingId: number; offerAmount: string; message?: string }) => {
      return apiRequest('POST', '/api/offers', data);
    },
    onSuccess: () => {
      toast({
        title: "Offer Sent!",
        description: "The seller will be notified of your offer.",
      });
      setOpen(false);
      setOfferAmount("");
      setMessage("");
      queryClient.invalidateQueries({ queryKey: ['/api/offers/sent'] });
    },
    onError: (error: any) => {
      toast({
        variant: "destructive",
        title: "Failed to Send Offer",
        description: error.message || "An error occurred. Please try again.",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isAuthenticated) {
      toast({
        variant: "destructive",
        title: "Login Required",
        description: "Please log in to make an offer.",
      });
      return;
    }

    const offerAmountNum = parseFloat(offerAmount);
    if (isNaN(offerAmountNum) || offerAmountNum <= 0) {
      toast({
        variant: "destructive",
        title: "Invalid Offer",
        description: "Please enter a valid offer amount.",
      });
      return;
    }

    if (offerAmountNum >= currentPriceNum) {
      toast({
        variant: "destructive",
        title: "Offer Too High",
        description: `Your offer must be less than the asking price of $${currentPriceNum.toLocaleString()}.`,
      });
      return;
    }

    createOfferMutation.mutate({
      listingId,
      offerAmount,
      message,
    });
  };

  const defaultTrigger = (
    <Button 
      variant={variant} 
      size="lg" 
      className={className}
      data-testid="button-make-offer"
    >
      <DollarSign className="h-5 w-5 mr-2" />
      Make an Offer
    </Button>
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children || defaultTrigger}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle data-testid="text-dialog-title">Make an Offer</DialogTitle>
            <DialogDescription>
              Submit your best offer for "{itemName}". The seller will review and respond within 3 days.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <div className="text-sm text-muted-foreground mb-2">
                Asking Price: <span className="font-semibold text-foreground">${currentPriceNum.toLocaleString()}</span>
              </div>
              <div className="text-sm text-muted-foreground">
                Suggested Offer: ${suggestedOffer.toLocaleString()} (10% off)
              </div>
            </div>

            <div>
              <Label htmlFor="offer-amount">Your Offer *</Label>
              <div className="relative mt-1.5">
                <span className="absolute left-3 top-2.5 text-muted-foreground">$</span>
                <Input
                  id="offer-amount"
                  type="number"
                  placeholder="Enter your offer"
                  value={offerAmount}
                  onChange={(e) => setOfferAmount(e.target.value)}
                  className="pl-7"
                  min="1"
                  step="0.01"
                  required
                  data-testid="input-offer-amount"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="offer-message">Message to Seller (Optional)</Label>
              <Textarea
                id="offer-message"
                placeholder="Add a personal message to strengthen your offer..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                className="mt-1.5"
                data-testid="input-offer-message"
              />
              <p className="text-xs text-muted-foreground mt-1.5">
                Tip: Explain why you're interested or share your collecting story!
              </p>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              data-testid="button-cancel-offer"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={createOfferMutation.isPending}
              data-testid="button-submit-offer"
            >
              {createOfferMutation.isPending ? "Sending..." : "Send Offer"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
