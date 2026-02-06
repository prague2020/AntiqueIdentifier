import { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { AuthCheckpoint } from "@shared/schema";
import {
  Shield,
  ShieldCheck,
  ShieldAlert,
  ShieldX,
  Camera,
  Check,
  ChevronRight,
  Loader2,
  Upload,
  Target,
  AlertTriangle,
  ArrowLeft,
  X,
  CircleDot,
  Info,
} from "lucide-react";

interface AuthenticationFlowProps {
  identifiedBrand: string;
  identifiedProduct: string;
  mainPhotoUrl?: string;
  onClose: () => void;
}

type FlowStep = 'intro' | 'main_check' | 'checkpoint' | 'results';

interface CheckpointResultData {
  checkpointId: number;
  checkpointName: string;
  score: number;
  verdict: string;
}

function getScoreColor(score: number): string {
  if (score >= 85) return 'text-green-600 dark:text-green-400';
  if (score >= 60) return 'text-amber-600 dark:text-amber-400';
  return 'text-red-600 dark:text-red-400';
}

function getVerdictBadge(verdict: string) {
  switch (verdict) {
    case 'authentic':
      return <Badge variant="default" className="bg-green-600 hover:bg-green-700">Authentic</Badge>;
    case 'likely_authentic':
      return <Badge variant="default" className="bg-green-500 hover:bg-green-600">Likely Authentic</Badge>;
    case 'uncertain':
      return <Badge variant="secondary">Unsure</Badge>;
    case 'likely_fake':
      return <Badge variant="destructive" className="bg-amber-600 hover:bg-amber-700">Likely Fake</Badge>;
    case 'fake':
      return <Badge variant="destructive">Fake</Badge>;
    default:
      return <Badge variant="secondary">{verdict}</Badge>;
  }
}

function getVerdictFromScore(score: number): string {
  if (score >= 90) return 'authentic';
  if (score >= 75) return 'likely_authentic';
  if (score >= 50) return 'uncertain';
  if (score >= 30) return 'likely_fake';
  return 'fake';
}

export function AuthenticationFlow({
  identifiedBrand,
  identifiedProduct,
  mainPhotoUrl,
  onClose,
}: AuthenticationFlowProps) {
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState<FlowStep>('intro');
  const [currentCheckpointIndex, setCurrentCheckpointIndex] = useState(0);
  const [mainScore, setMainScore] = useState<number | null>(null);
  const [checkpointResults, setCheckpointResults] = useState<CheckpointResultData[]>([]);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data: checkpoints = [], isLoading: loadingCheckpoints } = useQuery<AuthCheckpoint[]>({
    queryKey: ['/api/auth-checkpoints', identifiedBrand, identifiedProduct],
    queryFn: async () => {
      const res = await fetch(`/api/auth-checkpoints?brand=${encodeURIComponent(identifiedBrand)}&product=${encodeURIComponent(identifiedProduct)}`);
      if (!res.ok) throw new Error('Failed to fetch checkpoints');
      return res.json();
    },
  });

  const createSession = useMutation({
    mutationFn: async () => {
      const res = await apiRequest('POST', '/api/auth-sessions', {
        identifiedBrand,
        identifiedProduct,
        mainPhotoUrl,
      });
      return res.json();
    },
    onSuccess: (data) => {
      setSessionId(data.id);
    },
  });

  const classifyImage = useMutation({
    mutationFn: async (imageData: string) => {
      const res = await apiRequest('POST', '/api/authenticate-image', {
        brandName: identifiedBrand,
        imageData,
      });
      return res.json() as Promise<{
        score: number;
        verdict: string;
        classification: string;
        confidence: number;
        isAuthentic: boolean;
        fallback?: boolean;
        error?: string;
        nyckelResponse?: unknown;
      }>;
    },
  });

  const submitCheckpointPhoto = useMutation({
    mutationFn: async ({ checkpointId, photoData }: { checkpointId: number; photoData: string }) => {
      const aiResult = await classifyImage.mutateAsync(photoData);
      const score = aiResult.score;
      const verdict = aiResult.verdict;

      if (sessionId) {
        await apiRequest('POST', `/api/auth-sessions/${sessionId}/checkpoint-result`, {
          checkpointId,
          photoUrl: photoData.substring(0, 200),
          score: score.toFixed(2),
          verdict,
          nyckelResponse: aiResult.nyckelResponse ? JSON.stringify(aiResult.nyckelResponse) : null,
        });
      }

      return { score, verdict, fallback: aiResult.fallback, classification: aiResult.classification };
    },
  });

  const handleStartAuthentication = async () => {
    try {
      const sessionData = await createSession.mutateAsync();
      setSessionId(sessionData.id);

      let mainScoreValue: number;
      let mainVerdictValue: string;

      if (mainPhotoUrl) {
        const aiResult = await classifyImage.mutateAsync(mainPhotoUrl);
        mainScoreValue = aiResult.score;
        mainVerdictValue = aiResult.verdict;
      } else {
        mainScoreValue = 50;
        mainVerdictValue = 'uncertain';
      }

      setMainScore(mainScoreValue);

      if (sessionData.id) {
        await apiRequest('PATCH', `/api/auth-sessions/${sessionData.id}/main-result`, {
          mainScore: mainScoreValue.toFixed(2),
          mainVerdict: mainVerdictValue,
        });
      }

      setCurrentStep('main_check');
    } catch {
      toast({
        title: "Error",
        description: "Failed to start authentication. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handlePhotoCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = () => {
      setCapturedPhoto(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitCheckpointPhoto = async () => {
    if (!capturedPhoto || !checkpoints[currentCheckpointIndex]) return;
    
    const checkpoint = checkpoints[currentCheckpointIndex];
    
    try {
      const result = await submitCheckpointPhoto.mutateAsync({
        checkpointId: checkpoint.id,
        photoData: capturedPhoto,
      });
      
      setCheckpointResults(prev => [...prev, {
        checkpointId: checkpoint.id,
        checkpointName: checkpoint.checkpointName,
        score: result.score,
        verdict: result.verdict,
      }]);
      
      setCapturedPhoto(null);
      
      if (currentCheckpointIndex < checkpoints.length - 1) {
        setCurrentCheckpointIndex(prev => prev + 1);
      } else {
        setCurrentStep('results');
        
        if (sessionId) {
          const allScores = [...checkpointResults.map(r => r.score), result.score];
          if (mainScore) allScores.push(mainScore);
          const avgScore = allScores.reduce((a, b) => a + b, 0) / allScores.length;
          
          const hasFake = allScores.some(s => s < 30);
          const hasLowScore = allScores.some(s => s < 50);
          let finalVerdict: string;
          if (hasFake) {
            finalVerdict = 'fake';
          } else if (hasLowScore) {
            finalVerdict = 'uncertain';
          } else {
            finalVerdict = getVerdictFromScore(avgScore);
          }
          
          await apiRequest('PATCH', `/api/auth-sessions/${sessionId}/complete`, {
            overallScore: avgScore.toFixed(2),
            overallVerdict: finalVerdict,
          });
        }
      }
    } catch {
      toast({
        title: "Error",
        description: "Failed to submit photo. Please try again.",
        variant: "destructive",
      });
    }
  };

  const { overallScore, overallVerdict } = (() => {
    const allScores = checkpointResults.map(r => r.score);
    if (mainScore) allScores.push(mainScore);
    if (allScores.length === 0) return { overallScore: 0, overallVerdict: 'uncertain' };
    const avgScore = allScores.reduce((a, b) => a + b, 0) / allScores.length;

    const hasFake = allScores.some(s => s < 30);
    if (hasFake) return { overallScore: avgScore, overallVerdict: 'fake' };

    const hasLowScore = allScores.some(s => s < 50);
    if (hasLowScore) return { overallScore: avgScore, overallVerdict: 'uncertain' };

    return { overallScore: avgScore, overallVerdict: getVerdictFromScore(avgScore) };
  })();

  const totalSteps = checkpoints.length + 1;
  const completedSteps = currentStep === 'results' 
    ? totalSteps 
    : currentStep === 'checkpoint' 
      ? currentCheckpointIndex + 1 
      : currentStep === 'main_check' ? 1 : 0;
  const progressPercent = (completedSteps / totalSteps) * 100;

  if (loadingCheckpoints) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading authentication checks...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-primary/30" data-testid="auth-flow-container">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg">Authentication Check</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline">{identifiedBrand}</Badge>
            <Badge variant="secondary">{identifiedProduct}</Badge>
            <Button size="icon" variant="ghost" onClick={onClose} data-testid="button-close-auth">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
        {currentStep !== 'intro' && (
          <div className="mt-3">
            <div className="flex items-center justify-between gap-4 text-sm text-muted-foreground mb-2">
              <span>Step {completedSteps} of {totalSteps}</span>
              <span>{Math.round(progressPercent)}%</span>
            </div>
            <Progress value={progressPercent} className="h-2" />
          </div>
        )}
      </CardHeader>

      <Separator />

      <CardContent className="pt-6">
        {currentStep === 'intro' && (
          <div className="space-y-6">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <ShieldCheck className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2" data-testid="text-auth-title">
                Authenticate Your {identifiedProduct}
              </h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                We'll verify the authenticity of your {identifiedBrand} {identifiedProduct} through {checkpoints.length > 0 ? checkpoints.length + 1 : 1} verification checks.
              </p>
            </div>

            {checkpoints.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">
                  Verification Steps
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-bold text-primary">1</span>
                    </div>
                    <div>
                      <p className="font-medium text-sm">Overall Item Check</p>
                      <p className="text-xs text-muted-foreground">Compare full item photo against database</p>
                    </div>
                  </div>
                  {checkpoints.map((cp, idx) => (
                    <div key={cp.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                      <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-bold text-primary">{idx + 2}</span>
                      </div>
                      <div>
                        <p className="font-medium text-sm">{cp.checkpointName} Check</p>
                        <p className="text-xs text-muted-foreground">{cp.description?.substring(0, 80)}...</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {checkpoints.length === 0 && (
              <div className="flex items-start gap-3 p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
                <Info className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Basic Authentication Only</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    No detailed checkpoints configured for this product yet. We'll perform a basic overall authentication check.
                  </p>
                </div>
              </div>
            )}

            <Button 
              className="w-full" 
              size="lg" 
              onClick={handleStartAuthentication}
              disabled={createSession.isPending || classifyImage.isPending}
              data-testid="button-start-auth"
            >
              {(createSession.isPending || classifyImage.isPending) ? (
                <Loader2 className="h-5 w-5 mr-2 animate-spin" />
              ) : (
                <Shield className="h-5 w-5 mr-2" />
              )}
              {classifyImage.isPending ? 'Analyzing with AI...' : `Start Authentication (${checkpoints.length > 0 ? checkpoints.length + 1 : 1} checks)`}
            </Button>
          </div>
        )}

        {currentStep === 'main_check' && mainScore !== null && (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2">Step 1: Overall Item Check</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Your main photo has been compared against our database
              </p>
            </div>
            
            <div className="flex flex-col items-center gap-4 p-6 rounded-lg bg-muted/30">
              <div className="relative w-24 h-24">
                <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" className="text-muted" />
                  <circle
                    cx="50" cy="50" r="45" fill="none" strokeWidth="8"
                    stroke={mainScore >= 85 ? '#22c55e' : mainScore >= 60 ? '#f59e0b' : '#ef4444'}
                    strokeDasharray={`${(mainScore / 100) * 283} 283`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className={`text-xl font-bold ${getScoreColor(mainScore)}`}>
                    {Math.round(mainScore)}%
                  </span>
                </div>
              </div>
              {getVerdictBadge(getVerdictFromScore(mainScore))}
            </div>

            {checkpoints.length > 0 ? (
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <Target className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Secondary Checks Available</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      We found {checkpoints.length} detailed verification points for this product. 
                      Take close-up photos of specific areas for a more thorough authentication.
                    </p>
                  </div>
                </div>
                
                <Button 
                  className="w-full" 
                  onClick={() => setCurrentStep('checkpoint')}
                  data-testid="button-start-secondary-checks"
                >
                  <ChevronRight className="h-4 w-4 mr-2" />
                  Continue to Detail Checks ({checkpoints.length} remaining)
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                <Button className="w-full" onClick={() => setCurrentStep('results')} data-testid="button-view-results">
                  View Final Results
                </Button>
              </div>
            )}
          </div>
        )}

        {currentStep === 'checkpoint' && checkpoints[currentCheckpointIndex] && (
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => {
                    if (currentCheckpointIndex > 0) {
                      setCurrentCheckpointIndex(prev => prev - 1);
                      setCapturedPhoto(null);
                    } else {
                      setCurrentStep('main_check');
                    }
                  }}
                  data-testid="button-back-checkpoint"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <h3 className="text-lg font-semibold">
                  {checkpoints[currentCheckpointIndex].checkpointName} Check
                </h3>
                <Badge variant="outline" className="ml-auto">
                  {currentCheckpointIndex + 1} of {checkpoints.length}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground ml-10">
                {checkpoints[currentCheckpointIndex].description}
              </p>
            </div>

            <div className="rounded-lg bg-blue-500/5 border border-blue-500/20 p-4">
              <div className="flex items-start gap-3">
                <Camera className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-blue-700 dark:text-blue-300">Photo Instructions</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {checkpoints[currentCheckpointIndex].photoInstructions}
                  </p>
                </div>
              </div>
            </div>

            {!capturedPhoto ? (
              <div 
                className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover-elevate"
                onClick={() => fileInputRef.current?.click()}
                data-testid="area-capture-checkpoint-photo"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="hidden"
                  onChange={handlePhotoCapture}
                  data-testid="input-checkpoint-photo"
                />
                <div className="flex flex-col items-center gap-3">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                    <Camera className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Take Close-Up Photo</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Tap to capture the {checkpoints[currentCheckpointIndex].checkpointName.toLowerCase()} area
                    </p>
                  </div>
                  <Button size="sm" data-testid="button-capture-photo">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Photo
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative rounded-lg overflow-hidden border border-border">
                  <img 
                    src={capturedPhoto} 
                    alt={`${checkpoints[currentCheckpointIndex].checkpointName} photo`}
                    className="w-full max-h-64 object-contain bg-muted/20"
                    data-testid="img-checkpoint-preview"
                  />
                </div>
                
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => {
                      setCapturedPhoto(null);
                      fileInputRef.current?.click();
                    }}
                    data-testid="button-retake-photo"
                  >
                    Retake
                  </Button>
                  <Button 
                    className="flex-1"
                    onClick={handleSubmitCheckpointPhoto}
                    disabled={submitCheckpointPhoto.isPending}
                    data-testid="button-submit-checkpoint"
                  >
                    {submitCheckpointPhoto.isPending ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <Check className="h-4 w-4 mr-2" />
                    )}
                    {submitCheckpointPhoto.isPending ? 'AI Analyzing...' : `Analyze ${checkpoints[currentCheckpointIndex].checkpointName}`}
                  </Button>
                </div>
              </div>
            )}

            {checkpointResults.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Completed Checks</p>
                {checkpointResults.map((result) => (
                  <div key={result.checkpointId} className="flex items-center justify-between gap-4 p-2 rounded-md bg-muted/30">
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span className="text-sm">{result.checkpointName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-medium ${getScoreColor(result.score)}`}>
                        {Math.round(result.score)}%
                      </span>
                      {getVerdictBadge(result.verdict)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {currentStep === 'results' && (
          <div className="space-y-6" data-testid="auth-results-section">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-4"
                style={{
                  backgroundColor: overallVerdict === 'authentic' || overallVerdict === 'likely_authentic' 
                    ? 'rgba(34,197,94,0.1)' 
                    : overallVerdict === 'uncertain' 
                      ? 'rgba(245,158,11,0.1)' 
                      : 'rgba(239,68,68,0.1)'
                }}
              >
                {overallVerdict === 'authentic' || overallVerdict === 'likely_authentic' ? (
                  <ShieldCheck className="h-10 w-10 text-green-600 dark:text-green-400" />
                ) : overallVerdict === 'uncertain' ? (
                  <ShieldAlert className="h-10 w-10 text-amber-600 dark:text-amber-400" />
                ) : (
                  <ShieldX className="h-10 w-10 text-red-600 dark:text-red-400" />
                )}
              </div>
              <h3 className="text-xl font-bold mb-1" data-testid="text-overall-verdict">
                {overallVerdict === 'authentic' ? 'Authentic' :
                 overallVerdict === 'likely_authentic' ? 'Likely Authentic' :
                 overallVerdict === 'uncertain' ? 'Unsure' :
                 overallVerdict === 'likely_fake' ? 'Likely Fake' : 'Fake'}
              </h3>
              {overallVerdict === 'fake' && (
                <p className="text-sm text-red-600 dark:text-red-400 font-medium mb-2" data-testid="text-fake-reason">
                  One or more checkpoints flagged this item as fake
                </p>
              )}
              {overallVerdict === 'uncertain' && checkpointResults.some(r => r.score < 50) && (
                <p className="text-sm text-amber-600 dark:text-amber-400 font-medium mb-2" data-testid="text-unsure-reason">
                  One or more checkpoints scored too low to confirm authenticity
                </p>
              )}
              <p className={`text-3xl font-bold ${
                overallVerdict === 'fake' || overallVerdict === 'likely_fake' 
                  ? 'text-red-600 dark:text-red-400' 
                  : overallVerdict === 'uncertain' 
                    ? 'text-amber-600 dark:text-amber-400' 
                    : getScoreColor(overallScore)
              }`} data-testid="text-overall-score">
                {Math.round(overallScore)}%
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Overall Authentication Score
              </p>
            </div>

            <Separator />

            <div className="space-y-3">
              <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">
                Detailed Breakdown
              </h4>
              
              <div className="flex items-center justify-between gap-4 p-3 rounded-lg bg-muted/30">
                <div className="flex items-center gap-2">
                  <CircleDot className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">Overall Item Match</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-bold ${getScoreColor(mainScore || 0)}`}>
                    {Math.round(mainScore || 0)}%
                  </span>
                  {mainScore && getVerdictBadge(getVerdictFromScore(mainScore))}
                </div>
              </div>

              {checkpointResults.map((result) => (
                <div key={result.checkpointId} className="flex items-center justify-between gap-4 p-3 rounded-lg bg-muted/30">
                  <div className="flex items-center gap-2">
                    <CircleDot className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium">{result.checkpointName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-bold ${getScoreColor(result.score)}`}>
                      {Math.round(result.score)}%
                    </span>
                    {getVerdictBadge(result.verdict)}
                  </div>
                </div>
              ))}
            </div>

            {overallScore < 75 && (
              <div className="flex items-start gap-3 p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
                <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Caution Advised</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    The authentication score is below our confidence threshold. We recommend having this item examined by a professional authenticator before purchase.
                  </p>
                </div>
              </div>
            )}

            <Button variant="outline" className="w-full" onClick={onClose} data-testid="button-done-auth">
              Done
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}