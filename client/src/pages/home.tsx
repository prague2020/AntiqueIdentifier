import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { PhotoUpload } from "@/components/photo-upload";
import { AntiqueDetails } from "@/components/antique-details";
import { AuthenticationFlow } from "@/components/authentication-flow";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import type { AntiqueWithDetails } from "@shared/schema";
import { Search, AlertCircle, Database, FlaskConical, Package, LogIn, UserPlus, Loader2, Sparkles, Shield, ShieldCheck, History, Camera, RefreshCw } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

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
  const [, setLocation] = useLocation();
  
  // Second pass state
  const [firstPassResult, setFirstPassResult] = useState<IdentificationResult | null>(null);
  const [isSecondPass, setIsSecondPass] = useState(false);
  const [showSecondPassPrompt, setShowSecondPassPrompt] = useState(false);
  
  // Authentication flow state
  const [showAuthFlow, setShowAuthFlow] = useState(false);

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

  // Show login/signup prompt if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
              <Search className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl font-bold mb-4">Antique Identifier</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our AI-powered tool identifies antiques instantly. Upload a photo and get detailed 
              information including estimated value, history, and more.
            </p>
          </div>

          <Card className="max-w-md mx-auto mb-8">
            <CardHeader className="text-center">
              <CardTitle>Sign in to Continue</CardTitle>
              <CardDescription>
                Create a free account or log in to use the Antique Identifier and save items to your inventory.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Link href="/auth?redirect=/identify">
                <Button className="w-full" size="lg" data-testid="button-login-to-identify">
                  <LogIn className="h-5 w-5 mr-2" />
                  Log In
                </Button>
              </Link>
              <Link href="/auth?tab=register&redirect=/identify">
                <Button variant="outline" className="w-full" size="lg" data-testid="button-signup-to-identify">
                  <UserPlus className="h-5 w-5 mr-2" />
                  Create Account
                </Button>
              </Link>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">AI-Powered</h3>
              <p className="text-sm text-muted-foreground">
                Advanced AI analyzes your photos to identify antiques with high accuracy
              </p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                <History className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Save to Inventory</h3>
              <p className="text-sm text-muted-foreground">
                Build your personal collection and track items you've identified
              </p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Free to Use</h3>
              <p className="text-sm text-muted-foreground">
                Create an account and start identifying antiques at no cost
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Search className="h-7 w-7 text-primary" />
            <h1 className="text-2xl font-bold text-foreground">Antique Identifier</h1>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/inventory">
              <Button variant="outline" size="sm" data-testid="link-inventory">
                <Package className="h-4 w-4 mr-2" />
                My Inventory
              </Button>
            </Link>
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
                
                {/* Authenticate Button - Show after identification */}
                {!showAuthFlow && !showSecondPassPrompt && (
                  <Card className="mt-4 border-primary/30 bg-primary/5">
                    <CardContent className="p-6">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                          <ShieldCheck className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold mb-1">Verify Authenticity</h3>
                          <p className="text-sm text-muted-foreground">
                            Run a multi-point authentication check to verify this item is genuine. We'll check specific details like zippers, fabric, stitching, and more.
                          </p>
                        </div>
                        <Button 
                          onClick={() => setShowAuthFlow(true)}
                          data-testid="button-authenticate"
                        >
                          <Shield className="h-4 w-4 mr-2" />
                          Authenticate
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Authentication Flow */}
                {showAuthFlow && (
                  <div className="mt-4">
                    <AuthenticationFlow
                      identifiedBrand={identifiedAntique.gptAnalysis?.brand || identifiedAntique.topMatch?.label?.split(' ')[0] || 'Unknown'}
                      identifiedProduct={identifiedAntique.gptAnalysis?.model || identifiedAntique.topMatch?.label || (identifiedAntique as any).name || 'Unknown'}
                      mainPhotoUrl={selectedFile ? URL.createObjectURL(selectedFile) : undefined}
                      onClose={() => setShowAuthFlow(false)}
                    />
                  </div>
                )}
                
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
    </div>
  );
}
