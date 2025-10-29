import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { DollarSign, Gavel, Clock, ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useAuth } from "@/hooks/useAuth";
import type { UserInventory } from "@shared/schema";

const listingFormSchema = z.object({
  listingType: z.enum(["fixed-price", "auction"]),
  price: z.string().optional(),
  reservePrice: z.string().optional(),
  auctionDuration: z.string().optional(),
  agreedToTerms: z.boolean().refine((val) => val === true, {
    message: "You must agree to the terms and conditions",
  }),
});

type ListingFormData = z.infer<typeof listingFormSchema>;

export default function CreateListingPage() {
  const { inventoryId } = useParams<{ inventoryId: string }>();
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const { user, isLoading: authLoading } = useAuth();
  const [step, setStep] = useState(1);

  const form = useForm<ListingFormData>({
    resolver: zodResolver(listingFormSchema),
    defaultValues: {
      listingType: undefined,
      price: "",
      reservePrice: "",
      auctionDuration: "7",
      agreedToTerms: false,
    },
  });

  const listingType = form.watch("listingType");
  const price = form.watch("price");
  const reservePrice = form.watch("reservePrice");
  const auctionDuration = form.watch("auctionDuration");
  const agreedToTerms = form.watch("agreedToTerms");

  // Fetch inventory item
  const { data: inventoryItem, isLoading: inventoryLoading } = useQuery<UserInventory>({
    queryKey: ["/api/inventory", inventoryId],
    enabled: !!inventoryId && !!user,
  });

  // Create listing mutation
  const createListingMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("POST", "/api/listings", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/listings"] });
      queryClient.invalidateQueries({ queryKey: ["/api/inventory"] });
      toast({
        title: "Success!",
        description: "Listing published successfully!",
      });
      navigate("/inventory");
    },
    onError: (error: Error) => {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "Failed to create listing",
      });
    },
  });

  // Redirect if not authenticated
  if (!authLoading && !user) {
    navigate("/");
    return null;
  }

  // Loading state
  if (authLoading || inventoryLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  // Not found state
  if (!inventoryItem) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Item Not Found</CardTitle>
            <CardDescription>The inventory item could not be found.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => navigate("/inventory")} data-testid="button-back-to-inventory">
              Back to Inventory
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Calculate market price
  const marketPriceMin = parseFloat(inventoryItem.estimatedValueMin || "0");
  const marketPriceMax = parseFloat(inventoryItem.estimatedValueMax || "0");
  const marketPrice = marketPriceMax || marketPriceMin || 0;
  const recommendedReserve = marketPrice * 0.9;

  // Commission calculations (placeholder rates)
  const fixedPriceCommissionRate = 0.025; // 2.5%
  const auctionCommissionRate = 0.1; // 10%

  const calculateFixedPriceProfit = (priceStr: string) => {
    const priceNum = parseFloat(priceStr || "0");
    const commission = priceNum * fixedPriceCommissionRate;
    return priceNum - commission;
  };

  const calculateAuctionProfit = (salePrice: number) => {
    const commission = salePrice * auctionCommissionRate;
    return salePrice - commission;
  };

  const isReserveAtMarket = () => {
    const reserve = parseFloat(reservePrice || "0");
    return reserve > 0 && Math.abs(reserve - marketPrice) < 1;
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(value);
  };

  const handleNext = () => {
    if (step === 1 && !listingType) {
      toast({
        variant: "destructive",
        title: "Selection Required",
        description: "Please select a listing type",
      });
      return;
    }

    if (step === 2) {
      if (listingType === "fixed-price" && !price) {
        toast({
          variant: "destructive",
          title: "Price Required",
          description: "Please enter a price for your listing",
        });
        return;
      }
      if (listingType === "fixed-price" && parseFloat(price || "0") <= 0) {
        toast({
          variant: "destructive",
          title: "Invalid Price",
          description: "Price must be greater than 0",
        });
        return;
      }
    }

    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSubmit = async () => {
    if (!agreedToTerms) {
      toast({
        variant: "destructive",
        title: "Agreement Required",
        description: "You must agree to the terms and conditions",
      });
      return;
    }

    const auctionEndDate =
      listingType === "auction"
        ? new Date(Date.now() + parseInt(auctionDuration || "7") * 24 * 60 * 60 * 1000)
        : null;

    const listingData = {
      inventoryId: parseInt(inventoryId!),
      itemName: inventoryItem.itemName || "Untitled Item",
      category: inventoryItem.category,
      description: inventoryItem.description,
      imageUrl: inventoryItem.imageUrl,
      listingType,
      price: listingType === "fixed-price" ? price : null,
      reservePrice: listingType === "auction" && reservePrice ? reservePrice : null,
      marketPrice: marketPrice.toString(),
      currentBid: null,
      status: "active",
      auctionEndDate,
      reserveFeePaid: false,
    };

    createListingMutation.mutate(listingData);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-4xl py-8 px-4">
        {/* Progress Indicator */}
        <div className="mb-8" data-testid="progress-indicator">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Step {step} of 3</span>
          </div>
          <div className="flex gap-2">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`flex-1 h-2 rounded-full ${
                  s <= step ? "bg-primary" : "bg-muted"
                }`}
                data-testid={`progress-step-${s}`}
              />
            ))}
          </div>
        </div>

        {/* Step 1: Choose Listing Type */}
        {step === 1 && (
          <div className="space-y-6" data-testid="step-listing-type">
            <div>
              <h1 className="text-3xl font-bold mb-2">Choose Listing Type</h1>
              <p className="text-muted-foreground">
                Select how you'd like to sell your item
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Fixed-Price Card */}
              <Card
                className={`cursor-pointer transition-all hover-elevate ${
                  listingType === "fixed-price"
                    ? "border-primary ring-2 ring-primary"
                    : ""
                }`}
                onClick={() => form.setValue("listingType", "fixed-price")}
                data-testid="card-fixed-price"
              >
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <DollarSign className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle>Fixed-Price Listing</CardTitle>
                  <CardDescription className="mt-2">
                    Sell at a set price with a small commission
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    variant={listingType === "fixed-price" ? "default" : "outline"}
                    className="w-full"
                    data-testid="button-select-fixed-price"
                  >
                    {listingType === "fixed-price" ? (
                      <>
                        <Check className="w-4 h-4 mr-2" /> Selected
                      </>
                    ) : (
                      "Select"
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* Auction Card */}
              <Card
                className={`cursor-pointer transition-all hover-elevate ${
                  listingType === "auction"
                    ? "border-primary ring-2 ring-primary"
                    : ""
                }`}
                onClick={() => form.setValue("listingType", "auction")}
                data-testid="card-auction"
              >
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <Gavel className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle>Auction Listing</CardTitle>
                  <CardDescription className="mt-2">
                    Let buyers bid, higher commission, reserve options
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    variant={listingType === "auction" ? "default" : "outline"}
                    className="w-full"
                    data-testid="button-select-auction"
                  >
                    {listingType === "auction" ? (
                      <>
                        <Check className="w-4 h-4 mr-2" /> Selected
                      </>
                    ) : (
                      "Select"
                    )}
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-end">
              <Button
                onClick={handleNext}
                disabled={!listingType}
                data-testid="button-next-step1"
              >
                Next <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Set Pricing */}
        {step === 2 && (
          <div className="space-y-6" data-testid="step-pricing">
            <div>
              <h1 className="text-3xl font-bold mb-2">Set Pricing</h1>
              <p className="text-muted-foreground">
                Configure the pricing for your listing
              </p>
            </div>

            {/* Item Context Card */}
            <Card>
              <CardContent className="flex gap-4 p-6">
                {inventoryItem.imageUrl && (
                  <img
                    src={inventoryItem.imageUrl}
                    alt={inventoryItem.itemName || "Item"}
                    className="w-24 h-24 object-cover rounded-md"
                    data-testid="image-item-preview"
                  />
                )}
                <div className="flex-1">
                  <h3 className="font-semibold text-lg" data-testid="text-item-name">
                    {inventoryItem.itemName}
                  </h3>
                  {inventoryItem.category && (
                    <Badge variant="secondary" className="mt-1" data-testid="badge-category">
                      {inventoryItem.category}
                    </Badge>
                  )}
                  {marketPrice > 0 && (
                    <p className="text-sm text-muted-foreground mt-2" data-testid="text-market-price">
                      Estimated Market Value: {formatCurrency(marketPriceMin)} -{" "}
                      {formatCurrency(marketPriceMax)}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Fixed-Price Pricing */}
            {listingType === "fixed-price" && (
              <Card>
                <CardHeader>
                  <CardTitle>Fixed Price</CardTitle>
                  <CardDescription>Set your selling price</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="price">Price *</Label>
                    <Input
                      id="price"
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Enter price"
                      value={price}
                      onChange={(e) => form.setValue("price", e.target.value)}
                      data-testid="input-price"
                    />
                  </div>

                  {price && parseFloat(price) > 0 && (
                    <div className="bg-muted p-4 rounded-md space-y-2" data-testid="pricing-summary-fixed">
                      <div className="flex justify-between text-sm">
                        <span>Listing Price:</span>
                        <span className="font-medium">{formatCurrency(parseFloat(price))}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Commission (est. 2.5%):</span>
                        <span className="font-medium">
                          -{formatCurrency(parseFloat(price) * fixedPriceCommissionRate)}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm font-semibold pt-2 border-t">
                        <span>Estimated Profit:</span>
                        <span className="text-primary">
                          {formatCurrency(calculateFixedPriceProfit(price))}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        * Actual commission displayed at checkout
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Auction Pricing */}
            {listingType === "auction" && (
              <Card>
                <CardHeader>
                  <CardTitle>Auction Settings</CardTitle>
                  <CardDescription>Configure your auction</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="duration">Auction Duration</Label>
                    <Select
                      value={auctionDuration}
                      onValueChange={(value) => form.setValue("auctionDuration", value)}
                    >
                      <SelectTrigger data-testid="select-duration">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="3">3 days</SelectItem>
                        <SelectItem value="5">5 days</SelectItem>
                        <SelectItem value="7">7 days</SelectItem>
                        <SelectItem value="10">10 days</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="reservePrice">Reserve Price (Optional)</Label>
                    <Input
                      id="reservePrice"
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Enter reserve price"
                      value={reservePrice}
                      onChange={(e) => form.setValue("reservePrice", e.target.value)}
                      data-testid="input-reserve-price"
                    />
                    {marketPrice > 0 && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Recommended reserve: {formatCurrency(recommendedReserve)} (10% below
                        market)
                      </p>
                    )}
                  </div>

                  {isReserveAtMarket() && (
                    <div className="bg-destructive/10 border border-destructive/20 p-3 rounded-md" data-testid="warning-reserve-fee">
                      <p className="text-sm text-destructive font-medium">
                        ⚠️ Reserve at market price requires $50 fee
                      </p>
                    </div>
                  )}

                  {marketPrice > 0 && (
                    <div className="bg-muted p-4 rounded-md space-y-2" data-testid="pricing-summary-auction">
                      <div className="flex justify-between text-sm">
                        <span>If sold at market price:</span>
                        <span className="font-medium">{formatCurrency(marketPrice)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Commission (est. 10%):</span>
                        <span className="font-medium">
                          -{formatCurrency(marketPrice * auctionCommissionRate)}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm font-semibold pt-2 border-t">
                        <span>Estimated Profit:</span>
                        <span className="text-primary">
                          {formatCurrency(calculateAuctionProfit(marketPrice))}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        * Actual commission based on final sale price
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            <div className="flex justify-between">
              <Button variant="outline" onClick={handleBack} data-testid="button-back-step2">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back
              </Button>
              <Button onClick={handleNext} data-testid="button-next-step2">
                Next <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Review & Publish */}
        {step === 3 && (
          <div className="space-y-6" data-testid="step-review">
            <div>
              <h1 className="text-3xl font-bold mb-2">Review & Publish</h1>
              <p className="text-muted-foreground">
                Review your listing before publishing
              </p>
            </div>

            {/* Listing Preview */}
            <Card>
              <CardHeader>
                <CardTitle>Listing Preview</CardTitle>
                <CardDescription>How your listing will appear</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {inventoryItem.imageUrl && (
                    <img
                      src={inventoryItem.imageUrl}
                      alt={inventoryItem.itemName || "Item"}
                      className="w-full h-64 object-cover rounded-md"
                      data-testid="image-listing-preview"
                    />
                  )}
                  <div>
                    <h3 className="text-2xl font-semibold" data-testid="text-preview-name">
                      {inventoryItem.itemName}
                    </h3>
                    {inventoryItem.category && (
                      <Badge variant="secondary" className="mt-2" data-testid="badge-preview-category">
                        {inventoryItem.category}
                      </Badge>
                    )}
                  </div>
                  {listingType === "fixed-price" && price && (
                    <div className="text-3xl font-bold text-primary" data-testid="text-preview-price">
                      {formatCurrency(parseFloat(price))}
                    </div>
                  )}
                  {listingType === "auction" && (
                    <div className="space-y-1" data-testid="text-preview-auction">
                      <p className="text-lg font-medium">
                        <Clock className="inline w-4 h-4 mr-1" />
                        Auction - {auctionDuration} days
                      </p>
                      {reservePrice && parseFloat(reservePrice) > 0 && (
                        <p className="text-muted-foreground">
                          Reserve: {formatCurrency(parseFloat(reservePrice))}
                        </p>
                      )}
                    </div>
                  )}
                  {inventoryItem.description && (
                    <p className="text-muted-foreground" data-testid="text-preview-description">
                      {inventoryItem.description}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between" data-testid="summary-listing-type">
                  <span className="text-muted-foreground">Listing Type:</span>
                  <span className="font-medium capitalize">
                    {listingType === "fixed-price" ? "Fixed-Price" : "Auction"}
                  </span>
                </div>
                {listingType === "fixed-price" && price && (
                  <div className="flex justify-between" data-testid="summary-price">
                    <span className="text-muted-foreground">Price:</span>
                    <span className="font-medium">{formatCurrency(parseFloat(price))}</span>
                  </div>
                )}
                {listingType === "auction" && (
                  <>
                    <div className="flex justify-between" data-testid="summary-duration">
                      <span className="text-muted-foreground">Duration:</span>
                      <span className="font-medium">{auctionDuration} days</span>
                    </div>
                    {reservePrice && parseFloat(reservePrice) > 0 && (
                      <div className="flex justify-between" data-testid="summary-reserve">
                        <span className="text-muted-foreground">Reserve Price:</span>
                        <span className="font-medium">
                          {formatCurrency(parseFloat(reservePrice))}
                        </span>
                      </div>
                    )}
                  </>
                )}
                <div className="flex justify-between text-sm pt-2 border-t">
                  <span className="text-muted-foreground">Commission:</span>
                  <span>
                    {listingType === "fixed-price"
                      ? "~2.5% (estimated)"
                      : "~10% (estimated)"}
                  </span>
                </div>
                {isReserveAtMarket() && (
                  <div className="flex justify-between text-sm text-destructive" data-testid="summary-reserve-fee">
                    <span>Reserve Fee:</span>
                    <span className="font-medium">$50.00</span>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Terms Agreement */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="terms"
                    checked={agreedToTerms}
                    onCheckedChange={(checked) =>
                      form.setValue("agreedToTerms", checked as boolean)
                    }
                    data-testid="checkbox-terms"
                  />
                  <div className="flex-1">
                    <label
                      htmlFor="terms"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      I agree to the marketplace terms and conditions
                    </label>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-between">
              <Button variant="outline" onClick={handleBack} data-testid="button-back-step3">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={!agreedToTerms || createListingMutation.isPending}
                size="lg"
                data-testid="button-publish-listing"
              >
                {createListingMutation.isPending ? "Publishing..." : "Publish Listing"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
