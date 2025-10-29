import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";
import type { PosSale } from "@shared/schema";
import { format } from "date-fns";

interface ReceiptModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sale: PosSale | null;
  dealerName?: string;
}

export function ReceiptModal({ open, onOpenChange, sale, dealerName }: ReceiptModalProps) {
  if (!sale) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md" data-testid="modal-receipt">
        <DialogHeader>
          <DialogTitle>Sales Receipt</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="border-y border-border py-4 space-y-3">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Receipt #</p>
              <p className="font-mono font-semibold" data-testid="text-receipt-number">
                {sale.receiptNumber}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Date</p>
              <p className="text-sm">
                {sale.createdAt ? format(new Date(sale.createdAt), "MMM dd, yyyy h:mm a") : "N/A"}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground">Item</p>
              <p className="font-medium">{sale.itemName}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Price</p>
              <p className="text-2xl font-bold">${parseFloat(sale.salePrice).toFixed(2)}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Payment Method</p>
              <p className="capitalize">{sale.paymentMethod}</p>
            </div>

            {sale.customerName && (
              <div>
                <p className="text-sm text-muted-foreground">Customer</p>
                <p>{sale.customerName}</p>
                {sale.customerEmail && <p className="text-sm text-muted-foreground">{sale.customerEmail}</p>}
                {sale.customerPhone && <p className="text-sm text-muted-foreground">{sale.customerPhone}</p>}
              </div>
            )}

            {sale.notes && (
              <div>
                <p className="text-sm text-muted-foreground">Notes</p>
                <p className="text-sm">{sale.notes}</p>
              </div>
            )}

            {dealerName && (
              <div className="pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground">Sold by</p>
                <p className="text-sm">{dealerName}</p>
              </div>
            )}
          </div>

          <div className="text-center text-sm text-muted-foreground border-t border-border pt-4">
            Thank you for your purchase!
          </div>
        </div>

        <div className="flex gap-2">
          <Button 
            onClick={handlePrint} 
            className="flex-1"
            data-testid="button-print-receipt"
          >
            <Printer className="h-4 w-4 mr-2" />
            Print Receipt
          </Button>
          <Button 
            onClick={() => onOpenChange(false)} 
            variant="outline" 
            className="flex-1"
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
