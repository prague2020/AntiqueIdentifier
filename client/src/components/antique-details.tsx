import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { AntiqueWithDetails } from "@shared/schema";
import { Calendar, MapPin, User, Tag, DollarSign, TrendingUp, Clock, Info, Save, Check } from "lucide-react";
import { format } from "date-fns";
import { useAuth } from "@/hooks/useAuth";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Link } from "wouter";

type IdentificationResult = AntiqueWithDetails & {
  nyckelResults?: Array<{ sampleId: string; distance: number; externalId?: string }>;
  topMatch?: { label: string; distance: number; sampleId: string; matchedImageUrl?: string };
  googleLensResults?: {
    visual_matches?: Array<{
      position: number;
      title: string;
      link: string;
      source?: string;
      thumbnail?: string;
      price?: { value: string; extracted_value: number; currency: string };
    }>;
  };
  gptAnalysis?: {
    itemName: string;
    description: string;
    history?: string;
    maker?: string;
    dateCreated?: string;
    culture?: string;
    category?: string;
    estimatedValueMin?: number;
    estimatedValueMax?: number;
    confidence: number;
  };
  source?: string;
  usedFallback?: boolean;
  message?: string;
};

interface AntiqueDetailsProps {
  antique: IdentificationResult;
}

export function AntiqueDetails({ antique }: AntiqueDetailsProps) {
  // Check if this is just Nyckel results without a database match
  const isNyckelOnly = !antique.id && antique.topMatch;
  const hasGptAnalysis = !!antique.gptAnalysis;
  const hasGoogleLens = !!antique.googleLensResults?.visual_matches;
  
  // Debug logging
  console.log('AntiqueDetails received:', antique);
  console.log('isNyckelOnly:', isNyckelOnly);
  console.log('hasGptAnalysis:', hasGptAnalysis);
  console.log('hasGoogleLens:', hasGoogleLens);
  console.log('source:', antique.source);
  
  const price = antique.prices?.[0];
  const auctions = antique.auctions || [];
  const visualMatches = antique.googleLensResults?.visual_matches || [];

  // Auth and inventory state
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [isSaved, setIsSaved] = useState(false);

  // Save to inventory mutation
  const saveToInventoryMutation = useMutation({
    mutationFn: async () => {
      const inventoryData = {
        itemName: antique.gptAnalysis?.itemName || antique.descr || antique.topMatch?.label || null,
        category: antique.gptAnalysis?.category || antique.category || null,
        description: antique.gptAnalysis?.description || antique.descr || null,
        history: antique.gptAnalysis?.history || antique.history || null,
        maker: antique.gptAnalysis?.maker || antique.maker || null,
        dateCreated: antique.gptAnalysis?.dateCreated || antique.cyear || null,
        culture: antique.gptAnalysis?.culture || antique.culture || null,
        materials: null,
        imageUrl: antique.imgsrc || antique.smallimg || antique.topMatch?.matchedImageUrl || null,
        estimatedValueMin: antique.gptAnalysis?.estimatedValueMin || null,
        estimatedValueMax: antique.gptAnalysis?.estimatedValueMax || null,
        gptAnalysis: antique.gptAnalysis || null,
        googleLensResults: antique.googleLensResults || null,
      };

      const response = await apiRequest('POST', '/api/inventory', inventoryData);
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/inventory"] });
      setIsSaved(true);
      toast({
        title: "Saved to your inventory!",
        description: "This item has been added to your collection.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to save",
        description: error.message || "An error occurred while saving to your inventory.",
        variant: "destructive",
      });
    },
  });

  return (
    <div className="space-y-6">
      {/* Source Indicator Alert */}
      {antique.source && (
        <Alert variant={hasGptAnalysis ? "default" : "default"}>
          <Info className="h-4 w-4" />
          <AlertTitle>
            {hasGptAnalysis && antique.gptAnalysis ? 'Confidence Score:' : 
             antique.source === 'google_lens' ? 'Confidence Score:' : 
             'Identified by Nyckel AI'}
          </AlertTitle>
          <AlertDescription className="space-y-2">
            {hasGptAnalysis && antique.gptAnalysis && (
              <p>
                <strong>{antique.gptAnalysis.confidence}%</strong>
              </p>
            )}
            {antique.topMatch && !hasGptAnalysis && (
              <p>
                Nyckel identified this as: <strong>{antique.topMatch.label}</strong>
                {antique.topMatch.distance !== undefined && (
                  <> (match score: {((1 - antique.topMatch.distance) * 100).toFixed(1)}%)</>
                )}
              </p>
            )}
          </AlertDescription>
        </Alert>
      )}

      {/* Nyckel-only Results Alert (legacy, if no database match and no GPT) */}
      {isNyckelOnly && antique.topMatch && !hasGptAnalysis && (
        <Alert>
          <Info className="h-4 w-4" />
          <AlertTitle>Item Recognized by AI</AlertTitle>
          <AlertDescription className="space-y-2">
            <p>
              Nyckel identified this as: <strong>{antique.topMatch.label}</strong>
              {antique.topMatch.distance !== undefined && (
                <> (match score: {((1 - antique.topMatch.distance) * 100).toFixed(1)}%)</>
              )}
            </p>
            <p className="text-sm">
              This item is not yet in our antiques database. The matched image and information are from Nyckel's database.
            </p>
          </AlertDescription>
        </Alert>
      )}

      {/* Save to Inventory Button */}
      {isAuthenticated && (hasGptAnalysis || isNyckelOnly) && (
        <div className="flex justify-center">
          {!isSaved ? (
            <Button
              onClick={() => saveToInventoryMutation.mutate()}
              disabled={saveToInventoryMutation.isPending}
              size="lg"
              className="gap-2"
              data-testid="button-save-to-inventory"
            >
              {saveToInventoryMutation.isPending ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-5 w-5" />
                  Save to My Inventory
                </>
              )}
            </Button>
          ) : (
            <Button
              asChild
              size="lg"
              variant="outline"
              className="gap-2"
              data-testid="button-view-inventory"
            >
              <Link href="/inventory">
                <Check className="h-5 w-5" />
                View in Inventory
              </Link>
            </Button>
          )}
        </div>
      )}

      {/* Header Card */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="flex-1">
              <CardTitle className="text-2xl sm:text-3xl mb-2" data-testid="text-antique-name">
                {antique.gptAnalysis?.itemName || antique.descr || antique.topMatch?.label || "Unidentified Antique"}
              </CardTitle>
              {(antique.gptAnalysis?.category || antique.category) && !isNyckelOnly && (
                <Badge variant="secondary" className="text-sm" data-testid="badge-category">
                  {antique.gptAnalysis?.category || antique.category}
                </Badge>
              )}
            </div>
            {antique.sku && !antique.sku.startsWith('gpt_') && (
              <div className="text-sm text-muted-foreground font-mono" data-testid="text-sku">
                SKU: {antique.sku}
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Image */}
          {(antique.imgsrc || antique.smallimg || (isNyckelOnly && antique.topMatch?.matchedImageUrl)) && (
            <div className="aspect-video rounded-lg overflow-hidden bg-muted border border-card-border">
              <img
                src={antique.imgsrc || antique.smallimg || antique.topMatch?.matchedImageUrl || ''}
                alt={antique.descr || antique.topMatch?.label || 'Antique item'}
                className="w-full h-full object-contain"
                data-testid="img-antique"
              />
            </div>
          )}

          {/* Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {antique.maker && (
              <div className="flex items-start gap-3">
                <User className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-sm text-muted-foreground">Maker</div>
                  <div className="font-medium" data-testid="text-maker">{antique.maker}</div>
                </div>
              </div>
            )}
            {antique.country && (
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-sm text-muted-foreground">Country</div>
                  <div className="font-medium" data-testid="text-country">{antique.country}</div>
                </div>
              </div>
            )}
            {(antique.cyear || antique.cyear2) && (
              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-sm text-muted-foreground">Year</div>
                  <div className="font-medium" data-testid="text-year">
                    {antique.cyear}
                    {antique.cyear2 && ` - ${antique.cyear2}`}
                  </div>
                </div>
              </div>
            )}
            {antique.funcid && (
              <div className="flex items-start gap-3">
                <Tag className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-sm text-muted-foreground">Function ID</div>
                  <div className="font-medium font-mono text-sm" data-testid="text-funcid">{antique.funcid}</div>
                </div>
              </div>
            )}
          </div>

          {antique.history && (
            <>
              <Separator />
              <div>
                <h3 className="font-semibold mb-2">History</h3>
                <p className="text-muted-foreground leading-relaxed" data-testid="text-history">
                  {antique.history}
                </p>
              </div>
            </>
          )}

          {antique.sourceurl && (
            <div className="pt-2">
              <a
                href={antique.sourceurl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary hover:underline"
                data-testid="link-source"
              >
                View Source →
              </a>
            </div>
          )}
        </CardContent>
      </Card>

      {/* GPT Analysis Card */}
      {hasGptAnalysis && antique.gptAnalysis && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="h-5 w-5 text-primary" />
              About
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {antique.gptAnalysis.description && (
              <div>
                <p className="text-muted-foreground leading-relaxed break-words" data-testid="text-gpt-description">
                  {antique.gptAnalysis.description}
                </p>
              </div>
            )}

            {antique.gptAnalysis.history && (
              <>
                <Separator />
                <div>
                  <h4 className="font-semibold mb-2">Historical Context</h4>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-line" data-testid="text-gpt-history">
                    {antique.gptAnalysis.history}
                  </p>
                </div>
              </>
            )}

            <Separator />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {antique.gptAnalysis.maker && (
                <div className="flex items-start gap-3">
                  <User className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-sm text-muted-foreground">Artist/Maker</div>
                    <div className="font-medium" data-testid="text-gpt-maker">{antique.gptAnalysis.maker}</div>
                  </div>
                </div>
              )}
              {antique.gptAnalysis.dateCreated && (
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-sm text-muted-foreground">Date/Period</div>
                    <div className="font-medium" data-testid="text-gpt-date">{antique.gptAnalysis.dateCreated}</div>
                  </div>
                </div>
              )}
              {antique.gptAnalysis.culture && (
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-sm text-muted-foreground">Culture/Origin</div>
                    <div className="font-medium" data-testid="text-gpt-culture">{antique.gptAnalysis.culture}</div>
                  </div>
                </div>
              )}
              {antique.gptAnalysis.category && (
                <div className="flex items-start gap-3">
                  <Tag className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-sm text-muted-foreground">Category</div>
                    <div className="font-medium" data-testid="text-gpt-category">{antique.gptAnalysis.category}</div>
                  </div>
                </div>
              )}
            </div>

            {(antique.gptAnalysis.estimatedValueMin || antique.gptAnalysis.estimatedValueMax) && (
              <>
                <Separator />
                <div className="flex items-start gap-3">
                  <DollarSign className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-sm text-muted-foreground">Estimated Value</div>
                    <div className="font-medium text-lg" data-testid="text-gpt-value">
                      ${antique.gptAnalysis.estimatedValueMin?.toLocaleString() || '?'} - ${antique.gptAnalysis.estimatedValueMax?.toLocaleString() || '?'}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Based on AI analysis of visual matches and historical data
                    </p>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      )}

      {/* Google Lens Visual Matches */}
      {hasGoogleLens && visualMatches.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Similar Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {visualMatches.slice(0, 8).map((match, index) => (
                <a
                  key={index}
                  href={match.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                  data-testid={`link-visual-match-${index}`}
                >
                  <div className="aspect-square rounded-lg overflow-hidden bg-muted border border-card-border hover-elevate active-elevate-2">
                    {match.thumbnail && (
                      <img
                        src={match.thumbnail}
                        alt={match.title}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div className="mt-2 space-y-1">
                    <p className="text-xs font-medium line-clamp-2 group-hover:text-primary">
                      {match.title}
                    </p>
                    {match.source && (
                      <p className="text-xs text-muted-foreground">
                        {match.source}
                      </p>
                    )}
                    {match.price && (
                      <p className="text-xs font-semibold text-primary">
                        {match.price.value}
                      </p>
                    )}
                  </div>
                </a>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tabs for Pricing and Auction History */}
      <Tabs defaultValue="pricing" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="pricing" data-testid="tab-pricing">
            <DollarSign className="h-4 w-4 mr-2" />
            Pricing
          </TabsTrigger>
          <TabsTrigger value="history" data-testid="tab-history">
            <TrendingUp className="h-4 w-4 mr-2" />
            Auction History
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pricing" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Price Information</CardTitle>
            </CardHeader>
            <CardContent>
              {price ? (
                <div className="space-y-6">
                  {/* Price by Condition */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {price.priceExcellent && (
                      <div className="p-4 rounded-lg border border-card-border bg-card">
                        <div className="text-sm text-muted-foreground mb-1">Excellent</div>
                        <div className="text-2xl font-bold text-foreground" data-testid="text-price-excellent">
                          ${Number(price.priceExcellent).toLocaleString()}
                        </div>
                      </div>
                    )}
                    {price.priceGood && (
                      <div className="p-4 rounded-lg border border-card-border bg-card">
                        <div className="text-sm text-muted-foreground mb-1">Good</div>
                        <div className="text-2xl font-bold text-foreground" data-testid="text-price-good">
                          ${Number(price.priceGood).toLocaleString()}
                        </div>
                      </div>
                    )}
                    {price.priceFair && (
                      <div className="p-4 rounded-lg border border-card-border bg-card">
                        <div className="text-sm text-muted-foreground mb-1">Fair</div>
                        <div className="text-2xl font-bold text-foreground" data-testid="text-price-fair">
                          ${Number(price.priceFair).toLocaleString()}
                        </div>
                      </div>
                    )}
                    {price.pricePoor && (
                      <div className="p-4 rounded-lg border border-card-border bg-card">
                        <div className="text-sm text-muted-foreground mb-1">Poor</div>
                        <div className="text-2xl font-bold text-foreground" data-testid="text-price-poor">
                          ${Number(price.pricePoor).toLocaleString()}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Last Auction Price */}
                  {price.lastAuctionPrice && (
                    <>
                      <Separator />
                      <div className="space-y-2">
                        <h4 className="font-semibold">Last Auction Sale</h4>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 p-4 rounded-lg bg-muted/50">
                          <div>
                            <div className="text-2xl font-bold text-foreground" data-testid="text-last-auction-price">
                              ${Number(price.lastAuctionPrice).toLocaleString()}
                            </div>
                            {price.lastAuctionDate && (
                              <div className="text-sm text-muted-foreground mt-1" data-testid="text-last-auction-date">
                                {format(new Date(price.lastAuctionDate), 'MMMM d, yyyy')}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {/* Estimated Value */}
                  {price.estimatedValue && (
                    <>
                      <Separator />
                      <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                        <div className="text-sm text-muted-foreground mb-1">Estimated Value</div>
                        <div className="text-3xl font-bold text-primary" data-testid="text-estimated-value">
                          ${Number(price.estimatedValue).toLocaleString()}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  No pricing information available for this item.
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Auction History</CardTitle>
            </CardHeader>
            <CardContent>
              {auctions.length > 0 ? (
                <div className="space-y-4">
                  {auctions.map((auction, index) => (
                    <div
                      key={auction.id}
                      className="p-4 rounded-lg border border-card-border hover-elevate"
                      data-testid={`auction-record-${index}`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                        <div className="flex-1 space-y-2">
                          {auction.description && (
                            <div className="font-medium text-foreground" data-testid={`text-auction-desc-${index}`}>
                              {auction.description}
                            </div>
                          )}
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                            {auction.auctionHouse && (
                              <div className="flex items-center gap-1">
                                <User className="h-4 w-4" />
                                <span data-testid={`text-auction-house-${index}`}>{auction.auctionHouse}</span>
                              </div>
                            )}
                            {auction.itemYear && (
                              <div className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                <span data-testid={`text-auction-year-${index}`}>{auction.itemYear}</span>
                              </div>
                            )}
                            {auction.saleDate && (
                              <div className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                <span data-testid={`text-auction-sale-date-${index}`}>
                                  {format(new Date(auction.saleDate), 'MMM d, yyyy')}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="text-2xl font-bold text-primary flex-shrink-0" data-testid={`text-auction-price-${index}`}>
                          ${Number(auction.salePrice).toLocaleString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  No auction history available for this item.
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Debug Section - Collapsible at Bottom */}
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="debug">
          <AccordionTrigger className="text-sm text-muted-foreground hover:text-foreground">
            Debug Information
          </AccordionTrigger>
          <AccordionContent>
            <Card className="border-primary">
              <CardHeader>
                <CardTitle className="text-sm text-primary">Raw Response Data</CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="text-xs bg-muted p-4 rounded overflow-auto max-h-96">
                  {JSON.stringify(antique, null, 2)}
                </pre>
                {antique.topMatch?.matchedImageUrl && (
                  <div className="mt-4">
                    <div className="font-semibold mb-2">Matched Image URL:</div>
                    <div className="text-xs break-all bg-muted p-2 rounded">
                      {antique.topMatch.matchedImageUrl}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
