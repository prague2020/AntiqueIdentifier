import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { PhotoUpload } from "@/components/photo-upload";
import { AntiqueDetails } from "@/components/antique-details";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { AntiqueWithDetails } from "@shared/schema";
import { Search, AlertCircle, Database, FlaskConical } from "lucide-react";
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

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [identifiedAntique, setIdentifiedAntique] = useState<IdentificationResult | null>(null);
  const [skipNyckel, setSkipNyckel] = useState(false);
  const { toast } = useToast();

  const analyzeImage = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('skipNyckel', String(skipNyckel));
      
      const response = await apiRequest('POST', '/api/search/identify', formData);
      const data = await response.json();
      console.log('RAW RESPONSE FROM BACKEND:', data);
      console.log('Response type:', typeof data);
      console.log('Response keys:', Object.keys(data || {}));
      return data as IdentificationResult;
    },
    onSuccess: (data) => {
      console.log('onSuccess received data:', data);
      setIdentifiedAntique(data);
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
    setIdentifiedAntique(null);
    analyzeImage.mutate(file);
  };

  const handleNewSearch = () => {
    setSelectedFile(null);
    setIdentifiedAntique(null);
  };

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
            <Link href="/import">
              <Button variant="outline" size="sm" data-testid="link-import">
                <Database className="h-4 w-4 mr-2" />
                Import Data
              </Button>
            </Link>
            <div className="text-sm text-muted-foreground hidden sm:block">
              Powered by Nyckel AI
            </div>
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
                
                <div className="flex items-center space-x-2 p-3 rounded-lg bg-muted/50 border border-border">
                  <Checkbox 
                    id="skip-nyckel" 
                    checked={skipNyckel}
                    onCheckedChange={(checked) => setSkipNyckel(checked as boolean)}
                    data-testid="checkbox-skip-nyckel"
                  />
                  <div className="flex-1">
                    <Label 
                      htmlFor="skip-nyckel" 
                      className="text-sm font-medium leading-none cursor-pointer flex items-center gap-2"
                    >
                      <FlaskConical className="h-4 w-4 text-primary" />
                      Testing Mode: Skip Nyckel & Force Google Lens
                    </Label>
                    <p className="text-xs text-muted-foreground mt-1">
                      Use Google Lens + GPT-4 analysis directly without checking Nyckel first
                    </p>
                  </div>
                </div>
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

            {!analyzeImage.isPending && !identifiedAntique && !selectedFile && (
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
              <AntiqueDetails antique={identifiedAntique} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
