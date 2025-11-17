import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertPosSaleSchema, type InsertPosSale, type PosSale, type PosStats, type UserInventory } from "@shared/schema";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { AppHeader } from "@/components/app-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { ReceiptModal } from "@/components/receipt-modal";
import { DollarSign, CreditCard, TrendingUp, Package } from "lucide-react";
import { format } from "date-fns";

export default function PosPage() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [selectedSale, setSelectedSale] = useState<PosSale | null>(null);
  const [showReceiptModal, setShowReceiptModal] = useState(false);

  const form = useForm({
    defaultValues: {
      dealerId: user?.id || "",
      inventoryId: null as number | null,
      itemName: "",
      salePrice: "0",
      paymentMethod: "cash",
      customerName: "",
      customerEmail: "",
      customerPhone: "",
      notes: "",
    },
  });

  const { data: inventory = [] } = useQuery<UserInventory[]>({
    queryKey: ['/api/inventory'],
    enabled: isAuthenticated && user?.accountType === 'dealer',
  });

  const { data: stats } = useQuery<PosStats>({
    queryKey: ['/api/pos/stats'],
    enabled: isAuthenticated && user?.accountType === 'dealer',
  });

  const { data: recentSales = [] } = useQuery<PosSale[]>({
    queryKey: ['/api/pos/sales'],
    enabled: isAuthenticated && user?.accountType === 'dealer',
  });

  const createSaleMutation = useMutation({
    mutationFn: async (data: any) => {
      // Convert empty strings to null for optional fields
      const cleanData = {
        ...data,
        customerName: data.customerName || null,
        customerEmail: data.customerEmail || null,
        customerPhone: data.customerPhone || null,
        notes: data.notes || null,
      };
      return await apiRequest('POST', '/api/pos/sales', cleanData);
    },
    onSuccess: (sale: any) => {
      toast({
        title: "Sale completed!",
        description: `Receipt #${sale.receiptNumber} created successfully.`,
      });
      queryClient.invalidateQueries({ queryKey: ['/api/pos/stats'] });
      queryClient.invalidateQueries({ queryKey: ['/api/pos/sales'] });
      setSelectedSale(sale);
      setShowReceiptModal(true);
      form.reset({
        dealerId: user?.id || "",
        inventoryId: null,
        itemName: "",
        salePrice: "0",
        paymentMethod: "cash",
        customerName: "",
        customerEmail: "",
        customerPhone: "",
        notes: "",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create sale",
        variant: "destructive",
      });
    },
  });

  if (!isAuthenticated) {
    return (
      <div>
        <AppHeader />
        <div className="flex items-center justify-center min-h-[calc(100vh-80px)]">
          <Card className="max-w-md">
            <CardHeader>
              <CardTitle>Authentication Required</CardTitle>
              <CardDescription>Please log in to access the POS system.</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    );
  }

  if (user?.accountType !== 'dealer') {
    return (
      <div>
        <AppHeader />
        <div className="flex items-center justify-center min-h-[calc(100vh-80px)]">
          <Card className="max-w-md">
            <CardHeader>
              <CardTitle>Dealer Account Required</CardTitle>
              <CardDescription>
                The POS system is only available for dealer accounts. Please upgrade your account to access this feature.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    );
  }

  const onSubmit = (data: InsertPosSale) => {
    createSaleMutation.mutate(data);
  };

  const handleInventorySelect = (inventoryId: string) => {
    if (inventoryId === "manual") {
      form.setValue("inventoryId", null);
      form.setValue("itemName", "");
    } else {
      const item = inventory.find((i) => i.id.toString() === inventoryId);
      if (item) {
        form.setValue("inventoryId", item.id);
        form.setValue("itemName", item.itemName || "");
      }
    }
  };

  const handleSaleClick = (sale: PosSale) => {
    setSelectedSale(sale);
    setShowReceiptModal(true);
  };

  const dealerName = user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email || 'Dealer' : 'Dealer';

  return (
    <div data-testid="page-pos">
      <AppHeader />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Point of Sale</h1>
          <p className="text-muted-foreground">Manage in-person sales and track your revenue</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <Card>
              <CardHeader>
                <CardTitle>New Sale</CardTitle>
                <CardDescription>Complete a transaction</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" data-testid="form-new-sale">
                    <FormField
                      control={form.control}
                      name="inventoryId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Item</FormLabel>
                          <Select
                            onValueChange={handleInventorySelect}
                            value={field.value?.toString() || "manual"}
                          >
                            <FormControl>
                              <SelectTrigger data-testid="select-inventory-item">
                                <SelectValue placeholder="Select from inventory or enter manually" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="manual">Enter manually</SelectItem>
                              {inventory.map((item) => (
                                <SelectItem key={item.id} value={item.id.toString()}>
                                  {item.itemName} {item.estimatedValueMin && `($${parseFloat(item.estimatedValueMin).toFixed(0)})`}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="itemName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Item Name</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Enter item name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="salePrice"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Sale Price *</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              type="number"
                              step="0.01"
                              placeholder="0.00"
                              data-testid="input-sale-price"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="paymentMethod"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Payment Method *</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-payment-method">
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="cash">Cash</SelectItem>
                              <SelectItem value="card">Card</SelectItem>
                              <SelectItem value="check">Check</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="customerName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Customer Name (optional)</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="John Doe" data-testid="input-customer-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="customerEmail"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Customer Email (optional)</FormLabel>
                          <FormControl>
                            <Input {...field} type="email" placeholder="customer@example.com" data-testid="input-customer-email" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="customerPhone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Customer Phone (optional)</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="(555) 123-4567" data-testid="input-customer-phone" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="notes"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Notes (optional)</FormLabel>
                          <FormControl>
                            <Textarea {...field} placeholder="Additional notes..." data-testid="textarea-notes" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      className="w-full"
                      disabled={createSaleMutation.isPending}
                      data-testid="button-complete-sale"
                    >
                      {createSaleMutation.isPending ? "Processing..." : "Complete Sale"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            {stats && (
              <div className="grid grid-cols-2 gap-4">
                <Card data-testid="stats-today">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      Today
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">${parseFloat(stats.today.total).toFixed(2)}</div>
                    <p className="text-xs text-muted-foreground">{stats.today.count} sales</p>
                  </CardContent>
                </Card>

                <Card data-testid="stats-week">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-muted-foreground" />
                      This Week
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">${parseFloat(stats.week.total).toFixed(2)}</div>
                    <p className="text-xs text-muted-foreground">{stats.week.count} sales</p>
                  </CardContent>
                </Card>

                <Card data-testid="stats-month">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                      <CreditCard className="h-4 w-4 text-muted-foreground" />
                      This Month
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">${parseFloat(stats.month.total).toFixed(2)}</div>
                    <p className="text-xs text-muted-foreground">{stats.month.count} sales</p>
                  </CardContent>
                </Card>

                <Card data-testid="stats-all-time">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                      <Package className="h-4 w-4 text-muted-foreground" />
                      All Time
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">${parseFloat(stats.allTime.total).toFixed(2)}</div>
                    <p className="text-xs text-muted-foreground">{stats.allTime.count} sales</p>
                  </CardContent>
                </Card>
              </div>
            )}

            <Card>
              <CardHeader>
                <CardTitle>Recent Sales</CardTitle>
                <CardDescription>Last 20 transactions</CardDescription>
              </CardHeader>
              <CardContent>
                {recentSales.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-8">No sales yet</p>
                ) : (
                  <div className="space-y-2">
                    {recentSales.slice(0, 20).map((sale) => (
                      <div
                        key={sale.id}
                        onClick={() => handleSaleClick(sale)}
                        className="flex items-center justify-between p-3 rounded-md hover-elevate cursor-pointer border border-border"
                        data-testid={`sale-${sale.receiptNumber}`}
                      >
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{sale.itemName}</p>
                          <p className="text-xs text-muted-foreground font-mono">{sale.receiptNumber}</p>
                        </div>
                        <div className="text-right ml-4">
                          <p className="text-sm font-bold">${parseFloat(sale.salePrice).toFixed(2)}</p>
                          <p className="text-xs text-muted-foreground capitalize">{sale.paymentMethod}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <ReceiptModal
        open={showReceiptModal}
        onOpenChange={setShowReceiptModal}
        sale={selectedSale}
        dealerName={dealerName}
      />
    </div>
  );
}
