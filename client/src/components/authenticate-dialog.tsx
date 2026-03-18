import { useState, useRef } from "react";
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
  AlertTriangle,
  ArrowRight,
  Info,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ImagePlus,
} from "lucide-react";

// Set to true to require $50 Stripe payment for human authentication.
// Keep false during soft launch / App Store review.
const HUMAN_AUTH_PAYMENTS_ENABLED = false;

interface AuthenticateDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  brandName: string;
  productName: string;
  mainPhotoUrl?: string;
}

interface AuthCheckpoint {
  id: number;
  checkpointName: string;
  photoInstructions?: string;
  description?: string;
}

function getScoreColor(score: number): string {
  if (score >= 85) return "text-green-600 dark:text-green-400";
  if (score >= 60) return "text-amber-600 dark:text-amber-400";
  return "text-red-600 dark:text-red-400";
}

function getVerdictLabel(verdict: string): string {
  switch (verdict) {
    case "authentic": return "Authentic";
    case "likely_authentic": return "Likely Authentic";
    case "uncertain": return "Unsure";
    case "likely_fake": return "Likely Fake";
    case "fake": return "Fake";
    default: return verdict;
  }
}

function getVerdictIcon(verdict: string) {
  switch (verdict) {
    case "authentic":
    case "likely_authentic":
      return <ShieldCheck className="h-10 w-10 text-green-600 dark:text-green-400" />;
    case "uncertain":
      return <ShieldAlert className="h-10 w-10 text-amber-600 dark:text-amber-400" />;
    case "likely_fake":
    case "fake":
      return <ShieldX className="h-10 w-10 text-red-600 dark:text-red-400" />;
    default:
      return <Shield className="h-10 w-10 text-muted-foreground" />;
  }
}

function getVerdictBg(verdict: string): string {
  switch (verdict) {
    case "authentic":
    case "likely_authentic":
      return "bg-green-500/10 border-green-500/30";
    case "uncertain":
      return "bg-amber-500/10 border-amber-500/30";
    case "likely_fake":
    case "fake":
      return "bg-red-500/10 border-red-500/30";
    default:
      return "bg-muted/50 border-border";
  }
}

type DialogView = "choose" | "photo_guide" | "ai_running" | "ai_result" | "human_submitted" | "no_match";
type AuthMode = "ai" | "human";

export function AuthenticateDialog({
  open,
  onOpenChange,
  brandName,
  productName,
  mainPhotoUrl,
}: AuthenticateDialogProps) {
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();
  const [view, setView] = useState<DialogView>("choose");
  const [selectedMode, setSelectedMode] = useState<AuthMode | null>(null);
  const [capturedPhotos, setCapturedPhotos] = useState<Record<number, string>>({});
  const [aiResult, setAiResult] = useState<{
    score: number;
    verdict: string;
    classification: string;
    confidence: number;
    isAuthentic: boolean;
    brand?: string;
  } | null>(null);

  const fileInputRefs = useRef<Record<number, HTMLInputElement | null>>({});

  const displayBrand = (!brandName || brandName === "Unknown") ? null : brandName;
  const displayProduct = (!productName || productName === "Unknown") ? null : productName;
  const itemLabel = [displayBrand, displayProduct].filter(Boolean).join(" ") || "this item";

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
    queryKey: ["/api/brand-auth-availability", brandName],
    queryFn: async () => {
      if (!brandName || brandName === "Unknown") return { available: false, suggestHuman: true };
      const res = await fetch(`/api/brand-auth-availability?brandName=${encodeURIComponent(brandName)}`);
      if (!res.ok) throw new Error("Failed to check brand availability");
      return res.json();
    },
    enabled: open,
  });

  const { data: checkpoints = [] } = useQuery<AuthCheckpoint[]>({
    queryKey: ["/api/auth-checkpoints", brandName, productName],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (brandName && brandName !== "Unknown") params.set("brand", brandName);
      if (productName && productName !== "Unknown") params.set("product", productName);
      const res = await fetch(`/api/auth-checkpoints?${params}`);
      if (!res.ok) return [];
      return res.json();
    },
    enabled: open,
  });

  const aiAuthenticate = useMutation({
    mutationFn: async () => {
      const photoToUse = Object.values(capturedPhotos)[0] || mainPhotoUrl;
      if (!photoToUse) throw new Error("No photo available. Please take a photo first.");

      let imageData = photoToUse;
      if (photoToUse.startsWith("blob:")) {
        const response = await fetch(photoToUse);
        const blob = await response.blob();
        imageData = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(blob);
        });
      }

      const res = await apiRequest("POST", "/api/authenticate-image", {
        brandName: displayBrand || "Unknown",
        imageData,
      });
      return res.json();
    },
    onSuccess: (data) => {
      setAiResult(data);
      setView("ai_result");
    },
    onError: (error: Error) => {
      toast({
        title: "Authentication Failed",
        description: error.message || "Unable to authenticate. Please try again.",
        variant: "destructive",
      });
      setView("photo_guide");
    },
  });

  const humanAuthCheckout = useMutation({
    mutationFn: async () => {
      const endpoint = HUMAN_AUTH_PAYMENTS_ENABLED
        ? "/api/human-auth-checkout"
        : "/api/human-auth-submit";
      const res = await apiRequest("POST", endpoint, {
        brandName: displayBrand || "Unknown Item",
        productName: displayProduct || "Unidentified",
        imageUrl: mainPhotoUrl?.startsWith("http") ? mainPhotoUrl : undefined,
      });
      return res.json();
    },
    onSuccess: (data) => {
      if (HUMAN_AUTH_PAYMENTS_ENABLED && data.url) {
        window.location.href = data.url;
      } else {
        setView("human_submitted");
      }
    },
    onError: (error: Error) => {
      toast({
        title: "Submission Failed",
        description: error.message || "Unable to submit request. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSelectMode = (mode: AuthMode) => {
    if (mode === "ai" && !aiAvailable) return;
    if (mode === "human" && !isAuthenticated) {
      toast({
        title: "Sign in Required",
        description: "Please log in to request human authentication.",
        variant: "destructive",
      });
      return;
    }
    setSelectedMode(mode);
    setView("photo_guide");
  };

  const handlePhotoCapture = (checkpointId: number, file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setCapturedPhotos((prev) => ({
        ...prev,
        [checkpointId]: reader.result as string,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleContinueFromPhotoGuide = () => {
    if (selectedMode === "ai") {
      setView("ai_running");
      aiAuthenticate.mutate();
    } else {
      humanAuthCheckout.mutate();
    }
  };

  const handleClose = (newOpen: boolean) => {
    if (!newOpen) {
      setView("choose");
      setSelectedMode(null);
      setAiResult(null);
      setCapturedPhotos({});
    }
    onOpenChange(newOpen);
  };

  const aiAvailable = brandAvailability?.available === true;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">

        {view === "choose" && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Authenticate Item
              </DialogTitle>
              <DialogDescription>
                Choose how you'd like to verify the authenticity of {itemLabel}.
                {!displayBrand && (
                  <span className="block mt-1 text-xs text-amber-600 dark:text-amber-400">
                    Tip: Identify your item first for more accurate AI authentication.
                  </span>
                )}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-3 mt-2">
              <Card
                className={`cursor-pointer transition-colors ${
                  aiAvailable ? "hover-elevate" : "opacity-50 cursor-not-allowed"
                }`}
                onClick={() => handleSelectMode("ai")}
                data-testid="option-ai-auth"
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className={`h-12 w-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                      aiAvailable ? "bg-primary/10" : "bg-muted"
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
                          Instant AI-powered real vs. fake analysis for {brandAvailability?.brandName || brandName}.
                        </p>
                      ) : (
                        <p className="text-sm text-muted-foreground mt-1">
                          {brandAvailability?.suggestHuman
                            ? `AI not available for "${brandName || "this item"}". We recommend human expert authentication instead.`
                            : brandAvailability?.reason || "AI authentication is not available for this brand yet."}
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
                onClick={() => handleSelectMode("human")}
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
                        {HUMAN_AUTH_PAYMENTS_ENABLED
                          ? <Badge variant="secondary" className="text-xs">$50</Badge>
                          : <Badge variant="secondary" className="text-xs">Free — Soft Launch</Badge>
                        }
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        A certified expert will manually inspect your item photos and provide a detailed authentication report within 24–48 hours.
                      </p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-1" />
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

        {view === "photo_guide" && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Camera className="h-5 w-5 text-primary" />
                {selectedMode === "ai" ? "Prepare Your Photo" : "Submit Photos for Review"}
              </DialogTitle>
              <DialogDescription>
                {checkpoints.length > 0
                  ? `Take clear close-up photos of each area below. Better photos lead to more accurate authentication.`
                  : `Make sure you have a clear, well-lit photo of your item ready before proceeding.`}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-3 mt-2">
              {/* Main photo indicator */}
              <div className="rounded-md border bg-muted/30 p-3">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-md bg-muted flex items-center justify-center flex-shrink-0 overflow-hidden">
                    {mainPhotoUrl ? (
                      <img src={mainPhotoUrl} alt="Main photo" className="h-full w-full object-cover" />
                    ) : (
                      <ImagePlus className="h-5 w-5 text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">Main Photo</p>
                    <p className="text-xs text-muted-foreground">Full item view — already captured</p>
                  </div>
                  {mainPhotoUrl && (
                    <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />
                  )}
                </div>
              </div>

              {/* Checkpoint photos */}
              {checkpoints.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide px-1">
                    Required Detail Shots
                  </p>
                  {checkpoints.map((cp) => (
                    <div key={cp.id} className="rounded-md border bg-muted/30 p-3">
                      <div className="flex items-start gap-3">
                        <div
                          className="h-10 w-10 rounded-md bg-muted flex items-center justify-center flex-shrink-0 overflow-hidden cursor-pointer"
                          onClick={() => fileInputRefs.current[cp.id]?.click()}
                        >
                          {capturedPhotos[cp.id] ? (
                            <img src={capturedPhotos[cp.id]} alt={cp.checkpointName} className="h-full w-full object-cover" />
                          ) : (
                            <Camera className="h-5 w-5 text-muted-foreground" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium">{cp.checkpointName}</p>
                          {cp.photoInstructions && (
                            <p className="text-xs text-muted-foreground mt-0.5">{cp.photoInstructions}</p>
                          )}
                          <Button
                            variant="outline"
                            size="sm"
                            className="mt-2 h-7 text-xs"
                            onClick={() => fileInputRefs.current[cp.id]?.click()}
                          >
                            <Camera className="h-3 w-3 mr-1" />
                            {capturedPhotos[cp.id] ? "Retake" : "Take Photo"}
                          </Button>
                          <input
                            ref={(el) => { fileInputRefs.current[cp.id] = el; }}
                            type="file"
                            accept="image/*"
                            capture="environment"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) handlePhotoCapture(cp.id, file);
                            }}
                          />
                        </div>
                        {capturedPhotos[cp.id] && (
                          <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {checkpoints.length === 0 && (
                <div className="flex items-start gap-2 rounded-md border bg-muted/20 p-3">
                  <Info className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-muted-foreground">
                    No specific checkpoint photos are configured for this item yet. Your main photo will be used for authentication.
                  </p>
                </div>
              )}

              {selectedMode === "human" && (
                <div className="flex items-start gap-2 rounded-md bg-amber-500/10 border border-amber-500/30 p-3">
                  <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-700 dark:text-amber-300">
                    After payment, our expert will contact you if additional photos are needed. You will receive a full written report within 24–48 hours.
                  </p>
                </div>
              )}

              <div className="flex gap-2 pt-1">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setView("choose")}
                  data-testid="button-back"
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Back
                </Button>
                <Button
                  className="flex-1"
                  onClick={handleContinueFromPhotoGuide}
                  disabled={humanAuthCheckout.isPending || aiAuthenticate.isPending}
                  data-testid="button-continue-auth"
                >
                  {humanAuthCheckout.isPending || aiAuthenticate.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  ) : null}
                  {selectedMode === "ai"
                    ? "Run AI Analysis"
                    : HUMAN_AUTH_PAYMENTS_ENABLED
                      ? "Continue to Payment ($50)"
                      : "Submit for Expert Review"}
                </Button>
              </div>
            </div>
          </>
        )}

        {view === "ai_running" && (
          <div className="py-8 text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Analyzing Authenticity</h3>
                <p className="text-muted-foreground">
                  Running AI real vs. fake classification on your {displayBrand || "item"}...
                </p>
              </div>
            </div>
          </div>
        )}

        {view === "human_submitted" && (
          <div className="py-8 text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="h-16 w-16 rounded-full bg-green-500/10 flex items-center justify-center">
                <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Request Submitted</h3>
                <p className="text-muted-foreground text-sm">
                  Your {displayBrand ? `${displayBrand} ` : ""}item has been sent to our authentication team. You'll receive a verdict within 24–48 hours.
                </p>
              </div>
              <Button className="mt-2 w-full" onClick={() => handleClose(false)} data-testid="button-done">
                Done
              </Button>
            </div>
          </div>
        )}

        {view === "ai_result" && aiResult && (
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
                  <span className="font-medium">{aiResult.brand || displayBrand || "Unknown"}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-muted-foreground">Classification</span>
                  <Badge variant={aiResult.isAuthentic ? "default" : "destructive"}>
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
                    setSelectedMode("human");
                    setView("photo_guide");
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
