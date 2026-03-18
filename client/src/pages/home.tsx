import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { PhotoUpload } from "@/components/photo-upload";
import { AntiqueDetails } from "@/components/antique-details";
import { AuthenticationFlow } from "@/components/authentication-flow";
import { AuthenticateDialog } from "@/components/authenticate-dialog";
import { SubscriptionPaywall } from "@/components/subscription-paywall";
import { useSubscription } from "@/hooks/use-subscription";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import type { AntiqueWithDetails } from "@shared/schema";
import {
  Search, AlertCircle, Database, FlaskConical, Package, LogIn, UserPlus,
  Loader2, Sparkles, Shield, ShieldCheck, History, Camera, RefreshCw,
  Menu, ShoppingBag, Gavel, TrendingUp, Heart, MessageSquare, Bell,
  CreditCard, LayoutDashboard, LogOut, User, X as XIcon, FileText, Map
} from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import logoImage from "@assets/METTI-ART-01.png";

// ─── PAYMENTS TOGGLE ───────────────────────────────────────────────────────────
// false = all logged-in users get free access (soft-launch / paywall disabled).
// true  = paywall is active and a subscription is required.
const PAYMENTS_ENABLED = false;
// ───────────────────────────────────────────────────────────────────────────────

type IdentificationResult = AntiqueWithDetails & {
  nyckelResults?: Array<{ sampleId: string; distance: number; externalId?: string }>;
  topMatch?: { label: string; distance: number; sampleId: string; matchedImageUrl?: string };
  googleLensResults?: any;
  gptAnalysis?: any;
  source?: string;
  usedFallback?: boolean;
  message?: string;
};

const CONFIDENCE_THRESHOLD = 92; // Threshold for prompting second pass

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [identifiedAntique, setIdentifiedAntique] = useState<IdentificationResult | null>(null);
  const [useNyckel, setUseNyckel] = useState(false);
  const { toast } = useToast();
  const { user, isLoading, isAuthenticated } = useAuth();
  const { hasBasic, hasAuth, isLoading: subLoading } = useSubscription();
  const [, setLocation] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  
  // Second pass state
  const [firstPassResult, setFirstPassResult] = useState<IdentificationResult | null>(null);
  const [isSecondPass, setIsSecondPass] = useState(false);
  const [showSecondPassPrompt, setShowSecondPassPrompt] = useState(false);
  
  // Authentication flow state
  const [showAuthFlow, setShowAuthFlow] = useState(false);
  const [showAuthPaywall, setShowAuthPaywall] = useState(false);

  const { data: unreadMessagesCount = 0 } = useQuery<number>({
    queryKey: ['/api/messages/unread-count'],
    enabled: isAuthenticated,
    refetchInterval: 30000,
  });

  const { data: notificationData } = useQuery<{ count: number }>({
    queryKey: ['/api/notifications/unread-count'],
    enabled: isAuthenticated,
    refetchInterval: 30000,
  });

  const unreadNotificationCount = notificationData?.count || 0;

  const { data: adminCheck } = useQuery<{ isAdmin: boolean }>({
    queryKey: ['/api/admin/check'],
    enabled: isAuthenticated,
  });

  const closeMenu = () => setMenuOpen(false);

  const analyzeImage = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('skipNyckel', String(!useNyckel));
      
      const response = await apiRequest('POST', '/api/search/identify', formData);
      const data = await response.json();
      console.log('RAW RESPONSE FROM BACKEND:', data);
      console.log('Response type:', typeof data);
      console.log('Response keys:', Object.keys(data || {}));
      return data as IdentificationResult;
    },
    onSuccess: (data) => {
      console.log('onSuccess received data:', data);
      
      // Get confidence score from the result
      const confidence = data.gptAnalysis?.confidence || 
        (data.topMatch?.distance !== undefined ? (1 - data.topMatch.distance) * 100 : 0);
      
      if (isSecondPass && firstPassResult) {
        // Compare with first pass result
        const firstConfidence = firstPassResult.gptAnalysis?.confidence || 
          (firstPassResult.topMatch?.distance !== undefined ? (1 - firstPassResult.topMatch.distance) * 100 : 0);
        
        console.log(`Comparing: First pass ${firstConfidence}% vs Second pass ${confidence}%`);
        
        if (confidence > firstConfidence) {
          setIdentifiedAntique(data);
          toast({
            title: "Better Match Found",
            description: `Second angle provided higher confidence (${confidence.toFixed(0)}% vs ${firstConfidence.toFixed(0)}%)`,
          });
        } else {
          setIdentifiedAntique(firstPassResult);
          toast({
            title: "Using First Result",
            description: `First angle had higher confidence (${firstConfidence.toFixed(0)}% vs ${confidence.toFixed(0)}%)`,
          });
        }
        // Reset second pass state
        setIsSecondPass(false);
        setFirstPassResult(null);
        setShowSecondPassPrompt(false);
      } else {
        // First pass - check if confidence is below threshold
        setIdentifiedAntique(data);
        
        if (confidence < CONFIDENCE_THRESHOLD) {
          // Low confidence - prompt for second photo
          setFirstPassResult(data);
          setShowSecondPassPrompt(true);
          toast({
            title: "Low Confidence Detection",
            description: `Confidence: ${confidence.toFixed(0)}%. Consider taking another photo from a different angle for better accuracy.`,
          });
        } else {
          // High confidence - no second pass needed
          setShowSecondPassPrompt(false);
          if (data.id) {
            toast({
              title: "Antique Identified",
              description: "Successfully identified the antique item in our database.",
            });
          } else if (data.topMatch) {
            const matchScore = data.topMatch.distance !== undefined 
              ? ((1 - data.topMatch.distance) * 100).toFixed(1)
              : 'high';
            toast({
              title: "Item Recognized",
              description: `Nyckel identified this as: ${data.topMatch.label} (${matchScore}% match)`,
            });
          }
        }
      }
    },
    onError: (error: Error) => {
      toast({
        title: "Identification Failed",
        description: error.message || "Unable to identify the antique. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handlePhotoSelected = (file: File) => {
    setSelectedFile(file);
    if (!isSecondPass) {
      setIdentifiedAntique(null);
    }
    analyzeImage.mutate(file);
  };

  const handleNewSearch = () => {
    setSelectedFile(null);
    setIdentifiedAntique(null);
    setFirstPassResult(null);
    setIsSecondPass(false);
    setShowSecondPassPrompt(false);
    setShowAuthFlow(false);
  };
  
  const handleSecondPass = () => {
    setIsSecondPass(true);
    setShowSecondPassPrompt(false);
    setSelectedFile(null); // Clear to allow new photo
  };
  
  const handleSkipSecondPass = () => {
    setShowSecondPassPrompt(false);
    setFirstPassResult(null);
  };

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const unauthMenuContent = (
    <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" data-testid="button-hamburger-menu">
          <Menu className="h-6 w-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-80 p-0">
        <SheetHeader className="p-4 pb-2">
          <SheetTitle className="flex items-center gap-2">
            <img src={logoImage} alt="Metti Art" className="h-8 w-auto" />
            <span>Metti Art</span>
          </SheetTitle>
        </SheetHeader>
        <ScrollArea className="h-[calc(100vh-60px)]">
          <div className="p-4 pt-2 space-y-1">
            <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wider px-3 py-2">Marketplace</p>
            <Link href="/catalog">
              <Button variant="ghost" className="w-full justify-start" onClick={closeMenu} data-testid="menu-catalog">
                <ShoppingBag className="h-4 w-4 mr-3" />
                Catalog (Buy Now)
              </Button>
            </Link>
            <Link href="/auctions">
              <Button variant="ghost" className="w-full justify-start" onClick={closeMenu} data-testid="menu-auctions">
                <Gavel className="h-4 w-4 mr-3" />
                Auctions
              </Button>
            </Link>
            <Link href="/invest">
              <Button variant="ghost" className="w-full justify-start" onClick={closeMenu} data-testid="menu-invest">
                <TrendingUp className="h-4 w-4 mr-3" />
                Invest (Fractional)
              </Button>
            </Link>

            <Separator className="my-2" />
            <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wider px-3 py-2">Company</p>
            <Link href="/">
              <Button variant="ghost" className="w-full justify-start" onClick={closeMenu} data-testid="menu-about">
                <Sparkles className="h-4 w-4 mr-3" />
                About Metti Art
              </Button>
            </Link>
            <Link href="/metti-ai">
              <Button variant="ghost" className="w-full justify-start" onClick={closeMenu} data-testid="menu-metti-ai">
                <FileText className="h-4 w-4 mr-3" />
                Metti AI / NFT
              </Button>
            </Link>
            <Link href="/roadmap">
              <Button variant="ghost" className="w-full justify-start" onClick={closeMenu} data-testid="menu-roadmap">
                <Map className="h-4 w-4 mr-3" />
                Roadmap
              </Button>
            </Link>

            <Separator className="my-2" />
            <div className="px-3 py-2 space-y-2">
              <Link href="/auth?redirect=/identify">
                <Button className="w-full" onClick={closeMenu} data-testid="menu-login">
                  <LogIn className="h-4 w-4 mr-2" />
                  Log In
                </Button>
              </Link>
              <Link href="/auth?tab=register&redirect=/identify">
                <Button variant="outline" className="w-full" onClick={closeMenu} data-testid="menu-register">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Create Account
                </Button>
              </Link>
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );

  // Show login/signup prompt if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <img src={logoImage} alt="Metti Art" className="h-10 w-auto" data-testid="logo-image" />
              <span className="text-lg font-bold text-foreground hidden sm:inline">Metti Art</span>
            </div>
            <div className="flex items-center gap-2">
              {unauthMenuContent}
            </div>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
              <Search className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-4">Collector AI</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our AI-powered tool identifies antiques instantly. Upload a photo and get detailed 
              information including estimated value, history, and more.
            </p>
          </div>

          <Card className="max-w-md mx-auto mb-8">
            <CardHeader className="text-center">
              <CardTitle>Sign in to Continue</CardTitle>
              <CardDescription>
                Create a free account or log in to use Collector AI and save items to your inventory.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Link href="/auth?redirect=/identify">
                <Button className="w-full py-6 text-xl" size="lg" data-testid="button-login-to-identify">
                  <LogIn className="h-6 w-6 mr-2" />
                  Log In
                </Button>
              </Link>
              <Link href="/auth?tab=register&redirect=/identify">
                <Button variant="outline" className="w-full py-6 text-xl" size="lg" data-testid="button-signup-to-identify">
                  <UserPlus className="h-6 w-6 mr-2" />
                  Create Account
                </Button>
              </Link>
            </CardContent>
          </Card>

          <div className="grid grid-cols-3 gap-4 max-w-3xl mx-auto">
            <div className="text-center p-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-1 text-sm sm:text-base">AI-Powered</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Advanced AI analyzes your photos
              </p>
            </div>
            <div className="text-center p-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3">
                <History className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-1 text-sm sm:text-base">Save Items</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Build your personal collection
              </p>
            </div>
            <div className="text-center p-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-1 text-sm sm:text-base">Authenticate</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Verify item authenticity with AI
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Show subscription paywall if logged in but no active subscription
  if (PAYMENTS_ENABLED && isAuthenticated && !subLoading && !hasBasic) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <img src={logoImage} alt="Metti Art" className="h-10 w-auto" data-testid="logo-image" />
              <span className="text-lg font-bold text-foreground hidden sm:inline">Metti Art</span>
            </div>
          </div>
        </header>
        <SubscriptionPaywall requiredTier="basic" />
      </div>
    );
  }

  const handleLogout = async () => {
    closeMenu();
    setLocation('/auth');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header with Hamburger Menu */}
      <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <img 
              src={logoImage}
              alt="Metti Art" 
              className="h-10 w-auto"
              data-testid="logo-image"
            />
            <span className="text-lg font-bold text-foreground hidden sm:inline">Metti Art</span>
          </div>

          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <>
                <Link href="/notifications">
                  <Button variant="ghost" size="icon" className="relative" data-testid="button-notifications">
                    <Bell className="h-5 w-5" />
                    {unreadNotificationCount > 0 && (
                      <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs">
                        {unreadNotificationCount}
                      </Badge>
                    )}
                  </Button>
                </Link>
                <Link href="/messages">
                  <Button variant="ghost" size="icon" className="relative" data-testid="button-messages-header">
                    <MessageSquare className="h-5 w-5" />
                    {unreadMessagesCount > 0 && (
                      <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs">
                        {unreadMessagesCount}
                      </Badge>
                    )}
                  </Button>
                </Link>
              </>
            )}

            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" data-testid="button-hamburger-menu">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 p-0">
                <SheetHeader className="p-4 pb-2">
                  <SheetTitle className="flex items-center gap-2">
                    <img src={logoImage} alt="Metti Art" className="h-8 w-auto" />
                    <span>Metti Art</span>
                  </SheetTitle>
                </SheetHeader>
                <ScrollArea className="h-[calc(100vh-60px)]">
                  <div className="p-4 pt-2 space-y-1">
                    <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wider px-3 py-2">Identify</p>
                    <Link href="/">
                      <Button variant="ghost" className="w-full justify-start" onClick={closeMenu} data-testid="menu-identify">
                        <Search className="h-4 w-4 mr-3" />
                        AI Identifier
                      </Button>
                    </Link>

                    <Separator className="my-2" />
                    <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wider px-3 py-2">Marketplace</p>
                    <Link href="/catalog">
                      <Button variant="ghost" className="w-full justify-start" onClick={closeMenu} data-testid="menu-catalog">
                        <ShoppingBag className="h-4 w-4 mr-3" />
                        Catalog (Buy Now)
                      </Button>
                    </Link>
                    <Link href="/auctions">
                      <Button variant="ghost" className="w-full justify-start" onClick={closeMenu} data-testid="menu-auctions">
                        <Gavel className="h-4 w-4 mr-3" />
                        Auctions
                      </Button>
                    </Link>
                    <Link href="/invest">
                      <Button variant="ghost" className="w-full justify-start" onClick={closeMenu} data-testid="menu-invest">
                        <TrendingUp className="h-4 w-4 mr-3" />
                        Invest (Fractional)
                      </Button>
                    </Link>

                    {isAuthenticated && (
                      <>
                        <Separator className="my-2" />
                        <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wider px-3 py-2">My Account</p>
                        <Link href="/inventory">
                          <Button variant="ghost" className="w-full justify-start" onClick={closeMenu} data-testid="menu-inventory">
                            <Package className="h-4 w-4 mr-3" />
                            My Collection
                          </Button>
                        </Link>
                        <Link href="/watchlist">
                          <Button variant="ghost" className="w-full justify-start" onClick={closeMenu} data-testid="menu-watchlist">
                            <Heart className="h-4 w-4 mr-3" />
                            Watchlist
                          </Button>
                        </Link>
                        <Link href="/messages">
                          <Button variant="ghost" className="w-full justify-start relative" onClick={closeMenu} data-testid="menu-messages">
                            <MessageSquare className="h-4 w-4 mr-3" />
                            Messages
                            {unreadMessagesCount > 0 && (
                              <Badge className="ml-auto">{unreadMessagesCount}</Badge>
                            )}
                          </Button>
                        </Link>
                        <Link href="/notifications">
                          <Button variant="ghost" className="w-full justify-start relative" onClick={closeMenu} data-testid="menu-notifications">
                            <Bell className="h-4 w-4 mr-3" />
                            Notifications
                            {unreadNotificationCount > 0 && (
                              <Badge className="ml-auto">{unreadNotificationCount}</Badge>
                            )}
                          </Button>
                        </Link>
                        <Link href="/seller/dashboard">
                          <Button variant="ghost" className="w-full justify-start" onClick={closeMenu} data-testid="menu-seller-dashboard">
                            <LayoutDashboard className="h-4 w-4 mr-3" />
                            Seller Dashboard
                          </Button>
                        </Link>

                        {user?.accountType === 'dealer' && (
                          <Link href="/pos">
                            <Button variant="ghost" className="w-full justify-start" onClick={closeMenu} data-testid="menu-pos">
                              <CreditCard className="h-4 w-4 mr-3" />
                              Point of Sale
                            </Button>
                          </Link>
                        )}

                        {adminCheck?.isAdmin && (
                          <>
                            <Separator className="my-2" />
                            <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wider px-3 py-2">Admin</p>
                            <Link href="/admin">
                              <Button variant="ghost" className="w-full justify-start" onClick={closeMenu} data-testid="menu-admin">
                                <Shield className="h-4 w-4 mr-3" />
                                Admin Panel
                              </Button>
                            </Link>
                          </>
                        )}
                      </>
                    )}

                    <Separator className="my-2" />
                    <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wider px-3 py-2">Company</p>
                    <Link href="/">
                      <Button variant="ghost" className="w-full justify-start" onClick={closeMenu} data-testid="menu-about">
                        <Sparkles className="h-4 w-4 mr-3" />
                        About Metti Art
                      </Button>
                    </Link>
                    <Link href="/metti-ai">
                      <Button variant="ghost" className="w-full justify-start" onClick={closeMenu} data-testid="menu-metti-ai">
                        <FileText className="h-4 w-4 mr-3" />
                        Metti AI / NFT
                      </Button>
                    </Link>
                    <Link href="/roadmap">
                      <Button variant="ghost" className="w-full justify-start" onClick={closeMenu} data-testid="menu-roadmap">
                        <Map className="h-4 w-4 mr-3" />
                        Roadmap
                      </Button>
                    </Link>

                    <Separator className="my-2" />

                    {isAuthenticated ? (
                      <div className="px-3 py-2">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                            <User className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm font-medium">{user?.firstName || 'User'}</p>
                            <p className="text-xs text-muted-foreground">{user?.email || ''}</p>
                          </div>
                        </div>
                        <Button variant="outline" className="w-full" onClick={handleLogout} data-testid="menu-logout">
                          <LogOut className="h-4 w-4 mr-2" />
                          Log Out
                        </Button>
                      </div>
                    ) : (
                      <div className="px-3 py-2 space-y-2">
                        <Link href="/auth">
                          <Button className="w-full" onClick={closeMenu} data-testid="menu-login">
                            <LogIn className="h-4 w-4 mr-2" />
                            Log In
                          </Button>
                        </Link>
                        <Link href="/auth?tab=register">
                          <Button variant="outline" className="w-full" onClick={closeMenu} data-testid="menu-register">
                            <UserPlus className="h-4 w-4 mr-2" />
                            Create Account
                          </Button>
                        </Link>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left Column - Upload */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Identify an Antique</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Upload a photo or take a picture to identify antique items and get detailed information.
                </p>
              </CardContent>
            </Card>

            <PhotoUpload 
              onPhotoSelected={handlePhotoSelected}
              isAnalyzing={analyzeImage.isPending}
            />

            {selectedFile && identifiedAntique && (
              <Button
                onClick={handleNewSearch}
                variant="outline"
                className="w-full"
                data-testid="button-new-search"
              >
                Start New Search
              </Button>
            )}

            <div className="flex items-center space-x-2 p-3 rounded-lg bg-muted/50 border border-border">
              <Checkbox 
                id="use-nyckel" 
                checked={useNyckel}
                onCheckedChange={(checked) => setUseNyckel(checked as boolean)}
                data-testid="checkbox-use-nyckel"
              />
              <div className="flex-1">
                <Label 
                  htmlFor="use-nyckel" 
                  className="text-sm font-medium leading-none cursor-pointer"
                >
                  Version Switch
                </Label>
              </div>
            </div>
          </div>

          {/* Right Column - Results */}
          <div className="lg:col-span-3">
            {analyzeImage.isPending && (
              <Card>
                <CardContent className="p-12 text-center">
                  <div className="flex flex-col items-center gap-4">
                    <div className="h-12 w-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Analyzing Image</h3>
                      <p className="text-muted-foreground">
                        Please wait while we identify your antique...
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {!analyzeImage.isPending && !identifiedAntique && !selectedFile && !isSecondPass && (
              <Card>
                <CardContent className="p-12 text-center">
                  <div className="flex flex-col items-center gap-4">
                    <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                      <Search className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">No Search Yet</h3>
                      <p className="text-muted-foreground">
                        Upload a photo to start identifying antiques
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
            
            {/* Second Pass Mode - Waiting for second photo */}
            {isSecondPass && !selectedFile && !analyzeImage.isPending && (
              <Card className="border-amber-500/50 bg-amber-500/5">
                <CardContent className="p-8 text-center">
                  <div className="flex flex-col items-center gap-4">
                    <div className="h-16 w-16 rounded-full bg-amber-500/20 flex items-center justify-center">
                      <Camera className="h-8 w-8 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Take Another Photo</h3>
                      <p className="text-muted-foreground mb-4">
                        Upload a photo from a different angle for better accuracy
                      </p>
                      <p className="text-sm text-muted-foreground">
                        We'll compare both results and use the one with higher confidence
                      </p>
                    </div>
                    <Button variant="outline" size="sm" onClick={handleNewSearch} data-testid="button-cancel-second-pass">
                      Cancel & Keep Current Result
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {!analyzeImage.isPending && !identifiedAntique && selectedFile && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>No Match Found</AlertTitle>
                <AlertDescription>
                  We couldn't identify this antique in our database. Please try another photo or check back later as we continuously update our catalog.
                </AlertDescription>
              </Alert>
            )}

            {identifiedAntique && (
              <>
                <AntiqueDetails antique={identifiedAntique} />
                
                {/* Authenticate Button - Only shows after successful identification */}
                {!showSecondPassPrompt && (
                  <div className="mt-4">
                    {(hasAuth || !PAYMENTS_ENABLED) ? (
                      <Button 
                        onClick={() => setShowAuthFlow(true)}
                        className="w-full"
                        size="lg"
                        data-testid="button-authenticate"
                      >
                        <ShieldCheck className="h-5 w-5 mr-2" />
                        Authenticate
                      </Button>
                    ) : (
                      <div className="rounded-md border border-border bg-muted/30 p-4 flex items-center gap-4" data-testid="auth-upsell">
                        <ShieldCheck className="h-8 w-8 text-muted-foreground flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium">Full Authentication</p>
                          <p className="text-xs text-muted-foreground">Upgrade to verify provenance — $18.99/mo</p>
                        </div>
                        <Button size="sm" onClick={() => setShowAuthPaywall(true)} data-testid="button-upgrade-auth">
                          Upgrade
                        </Button>
                      </div>
                    )}
                  </div>
                )}

                {/* Authentication Dialog */}
                <AuthenticateDialog
                  open={showAuthFlow}
                  onOpenChange={setShowAuthFlow}
                  brandName={identifiedAntique.gptAnalysis?.brand || identifiedAntique.topMatch?.label?.split(' ')[0] || 'Unknown'}
                  productName={identifiedAntique.gptAnalysis?.model || identifiedAntique.topMatch?.label || (identifiedAntique as any).name || 'Unknown'}
                  mainPhotoUrl={selectedFile ? URL.createObjectURL(selectedFile) : undefined}
                />
                
                {/* Second Pass Prompt - Show when confidence is below threshold */}
                {showSecondPassPrompt && !showAuthFlow && (
                  <Card className="mt-4 border-amber-500/50 bg-amber-500/5">
                    <CardContent className="p-6">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <div className="h-12 w-12 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                          <RefreshCw className="h-6 w-6 text-amber-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold mb-1">Want Better Accuracy?</h3>
                          <p className="text-sm text-muted-foreground">
                            The confidence score is below 92%. Take another photo from a different angle to improve accuracy.
                          </p>
                        </div>
                        <div className="flex gap-2 w-full sm:w-auto">
                          <Button 
                            onClick={handleSecondPass} 
                            size="sm"
                            data-testid="button-take-another-angle"
                          >
                            <Camera className="h-4 w-4 mr-2" />
                            Take Another Angle
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={handleSkipSecondPass}
                            data-testid="button-skip-second-pass"
                          >
                            Skip
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </>
            )}
          </div>
        </div>
      </main>

      {/* Auth upgrade paywall sheet */}
      <Sheet open={showAuthPaywall} onOpenChange={setShowAuthPaywall}>
        <SheetContent side="bottom" className="max-h-[90vh] overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Upgrade Your Plan</SheetTitle>
          </SheetHeader>
          <SubscriptionPaywall requiredTier="auth" />
        </SheetContent>
      </Sheet>
    </div>
  );
}
