import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Shield,
  ShieldCheck,
  ShieldAlert,
  ShieldX,
  Loader2,
  Cpu,
  UserCheck,
  Lock,
  Check,
  AlertTriangle,
  ArrowRight,
  Info,
} from "lucide-react";

interface AuthenticateDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  brandName: string;
  productName: string;
  mainPhotoUrl?: string;
}

function getScoreColor(score: number): string {
  if (score >= 85) return 'text-green-600 dark:text-green-400';
  if (score >= 60) return 'text-amber-600 dark:text-amber-400';
  return 'text-red-600 dark:text-red-400';
}

function getVerdictLabel(verdict: string): string {
  switch (verdict) {
    case 'authentic': return 'Authentic';
    case 'likely_authentic': return 'Likely Authentic';
    case 'uncertain': return 'Unsure';
    case 'likely_fake': return 'Likely Fake';
    case 'fake': return 'Fake';
    default: return verdict;
  }
}

function getVerdictIcon(verdict: string) {
  switch (verdict) {
    case 'authentic':
    case 'likely_authentic':
      return <ShieldCheck className="h-10 w-10 text-green-600 dark:text-green-400" />;
    case 'uncertain':
      return <ShieldAlert className="h-10 w-10 text-amber-600 dark:text-amber-400" />;
    case 'likely_fake':
    case 'fake':
      return <ShieldX className="h-10 w-10 text-red-600 dark:text-red-400" />;
    default:
      return <Shield className="h-10 w-10 text-muted-foreground" />;
  }
}

function getVerdictBg(verdict: string): string {
  switch (verdict) {
    case 'authentic':
    case 'likely_authentic':
      return 'bg-green-500/10 border-green-500/30';
    case 'uncertain':
      return 'bg-amber-500/10 border-amber-500/30';
    case 'likely_fake':
    case 'fake':
      return 'bg-red-500/10 border-red-500/30';
    default:
      return 'bg-muted/50 border-border';
  }
}

type DialogView = 'choose' | 'ai_running' | 'ai_result' | 'human_submitted';

export function AuthenticateDialog({
  open,
  onOpenChange,
  brandName,
  productName,
  mainPhotoUrl,
}: AuthenticateDialogProps) {
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();
  const [view, setView] = useState<DialogView>('choose');
  const [aiResult, setAiResult] = useState<{
    score: number;
    verdict: string;
    classification: string;
    confidence: number;
    isAuthentic: boolean;
    brand?: string;
  } | null>(null);

  const { data: brandAvailability, isLoading: checkingBrand } = useQuery<{
    available: boolean;
    reason?: string;
    brandId?: number;
    brandName?: string;
    inputBrand?: string;
    matchMethod?: string;
    matchConfidence?: number;
    suggestHuman?: boolean;
    matchedBrand?: string;
  }>({
    queryKey: ['/api/brand-auth-availability', brandName],
    queryFn: async () => {
      const res = await fetch(`/api/brand-auth-availability?brandName=${encodeURIComponent(brandName)}`);
      if (!res.ok) throw new Error('Failed to check brand availability');
      return res.json();
    },
    enabled: open && !!brandName,
  });

  const aiAuthenticate = useMutation({
    mutationFn: async () => {
      if (!mainPhotoUrl) throw new Error('No photo available');

      let imageData = mainPhotoUrl;
      if (mainPhotoUrl.startsWith('blob:')) {
        const response = await fetch(mainPhotoUrl);
        const blob = await response.blob();
        imageData = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(blob);
        });
      }

      const res = await apiRequest('POST', '/api/authenticate-image', {
        brandName,
        imageData,
      });
      return res.json();
    },
    onSuccess: (data) => {
      setAiResult(data);
      setView('ai_result');
    },
    onError: (error: Error) => {
      toast({
        title: "Authentication Failed",
        description: error.message || "Unable to authenticate. Please try again.",
        variant: "destructive",
      });
      setView('choose');
    },
  });

  const humanAuthCheckout = useMutation({
    mutationFn: async () => {
      const res = await apiRequest('POST', '/api/human-auth-checkout', {
        brandName,
        productName,
        imageUrl: mainPhotoUrl,
      });
      return res.json();
    },
    onSuccess: (data) => {
      if (data.url) {
        window.location.href = data.url;
      }
    },
    onError: (error: Error) => {
      toast({
        title: "Checkout Failed",
        description: error.message || "Unable to start checkout. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleAiAuth = () => {
    setView('ai_running');
    aiAuthenticate.mutate();
  };

  const handleHumanAuth = () => {
    if (!isAuthenticated) {
      toast({
        title: "Sign in Required",
        description: "Please log in to request human authentication.",
        variant: "destructive",
      });
      return;
    }
    humanAuthCheckout.mutate();
  };

  const handleClose = (newOpen: boolean) => {
    if (!newOpen) {
      setView('choose');
      setAiResult(null);
    }
    onOpenChange(newOpen);
  };

  const aiAvailable = brandAvailability?.available === true;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg">
        {view === 'choose' && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Authenticate Item
              </DialogTitle>
              <DialogDescription>
                Choose how you'd like to verify the authenticity of this {brandAvailability?.brandName || brandName} {productName}.
                {brandAvailability?.matchMethod && brandAvailability.matchMethod !== 'exact' && brandAvailability.available && (
                  <span className="block mt-1 text-xs">
                    Matched "{brandName}" to {brandAvailability.brandName} in our database.
                  </span>
                )}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-3 mt-2">
              <Card
                className={`cursor-pointer transition-colors ${
                  aiAvailable
                    ? 'hover-elevate'
                    : 'opacity-50 cursor-not-allowed'
                }`}
                onClick={aiAvailable ? handleAiAuth : undefined}
                data-testid="option-ai-auth"
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className={`h-12 w-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                      aiAvailable ? 'bg-primary/10' : 'bg-muted'
                    }`}>
                      {aiAvailable ? (
                        <Cpu className="h-6 w-6 text-primary" />
                      ) : (
                        <Lock className="h-6 w-6 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold">AI Authentication</h3>
                        {aiAvailable ? (
                          <Badge variant="secondary" className="text-xs">Free</Badge>
                        ) : (
                          <Badge variant="outline" className="text-xs">Unavailable</Badge>
                        )}
                      </div>
                      {checkingBrand ? (
                        <p className="text-sm text-muted-foreground mt-1 flex items-center gap-1">
                          <Loader2 className="h-3 w-3 animate-spin" />
                          Checking availability...
                        </p>
                      ) : aiAvailable ? (
                        <p className="text-sm text-muted-foreground mt-1">
                          Instant AI-powered real vs. fake analysis using our trained classifier for {brandAvailability?.brandName || brandName}.
                        </p>
                      ) : (
                        <p className="text-sm text-muted-foreground mt-1">
                          {brandAvailability?.suggestHuman
                            ? `AI not available for "${brandName}". We recommend human expert authentication instead.`
                            : brandAvailability?.reason || 'AI authentication is not available for this brand yet.'}
                        </p>
                      )}
                    </div>
                    {aiAvailable && (
                      <ArrowRight className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-1" />
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card
                className="cursor-pointer hover-elevate"
                onClick={handleHumanAuth}
                data-testid="option-human-auth"
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <UserCheck className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold">Human Authentication</h3>
                        <Badge variant="secondary" className="text-xs">$50</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        A certified expert will manually inspect your item photos and provide a detailed authentication report within 24-48 hours.
                      </p>
                    </div>
                    {humanAuthCheckout.isPending ? (
                      <Loader2 className="h-5 w-5 animate-spin text-muted-foreground flex-shrink-0 mt-1" />
                    ) : (
                      <ArrowRight className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-1" />
                    )}
                  </div>
                </CardContent>
              </Card>

              <div className="flex items-start gap-2 px-1 pt-1">
                <Info className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                <p className="text-xs text-muted-foreground">
                  AI authentication uses machine learning trained on real and fake examples of each brand. Human authentication provides expert review with a detailed written report.
                </p>
              </div>
            </div>
          </>
        )}

        {view === 'ai_running' && (
          <div className="py-8 text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Analyzing Authenticity</h3>
                <p className="text-muted-foreground">
                  Running AI real vs. fake classification on your {brandName} item...
                </p>
              </div>
            </div>
          </div>
        )}

        {view === 'ai_result' && aiResult && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                {getVerdictIcon(aiResult.verdict)}
                AI Authentication Result
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-4 mt-2">
              <div className={`rounded-md border p-5 text-center ${getVerdictBg(aiResult.verdict)}`}>
                <div className="flex flex-col items-center gap-3">
                  {getVerdictIcon(aiResult.verdict)}
                  <div>
                    <p className={`text-3xl font-bold ${getScoreColor(aiResult.score)}`}>
                      {aiResult.score.toFixed(1)}%
                    </p>
                    <p className="text-lg font-semibold mt-1">
                      {getVerdictLabel(aiResult.verdict)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-muted-foreground">Brand</span>
                  <span className="font-medium">{aiResult.brand || brandName}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-muted-foreground">Classification</span>
                  <Badge variant={aiResult.isAuthentic ? 'default' : 'destructive'}>
                    {aiResult.classification}
                  </Badge>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-muted-foreground">AI Confidence</span>
                  <span className="font-medium">{aiResult.confidence.toFixed(1)}%</span>
                </div>
              </div>

              <Separator />

              <div className="flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-muted-foreground">
                  AI results are indicative, not definitive. For a conclusive authentication, consider requesting Human Authentication from a certified expert.
                </p>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => handleClose(false)}
                  data-testid="button-close-result"
                >
                  Close
                </Button>
                <Button
                  className="flex-1"
                  onClick={() => {
                    setView('choose');
                    setAiResult(null);
                  }}
                  data-testid="button-try-human-auth"
                >
                  <UserCheck className="h-4 w-4 mr-2" />
                  Get Expert Opinion
                </Button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
