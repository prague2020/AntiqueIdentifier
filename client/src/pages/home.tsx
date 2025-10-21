import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PhotoUpload } from "@/components/photo-upload";
import { AntiqueDetails } from "@/components/antique-details";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { AntiqueWithDetails } from "@shared/schema";
import { Search, LogOut, AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function Home() {
  const { user } = useAuth();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [identifiedAntique, setIdentifiedAntique] = useState<AntiqueWithDetails | null>(null);
  const { toast } = useToast();

  const analyzeImage = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('image', file);
      
      const response = await apiRequest('POST', '/api/search/identify', formData);
      return response as AntiqueWithDetails;
    },
    onSuccess: (data) => {
      setIdentifiedAntique(data);
      toast({
        title: "Antique Identified",
        description: "Successfully identified the antique item.",
      });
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

  const getUserInitials = () => {
    if (user?.firstName && user?.lastName) {
      return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
    }
    if (user?.email) {
      return user.email[0].toUpperCase();
    }
    return 'U';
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
            {user && (
              <div className="flex items-center gap-3">
                <Avatar className="h-9 w-9">
                  <AvatarImage src={user.profileImageUrl || undefined} alt={user.firstName || 'User'} />
                  <AvatarFallback>{getUserInitials()}</AvatarFallback>
                </Avatar>
                <div className="hidden sm:block">
                  <div className="text-sm font-medium text-foreground" data-testid="text-user-name">
                    {user.firstName && user.lastName 
                      ? `${user.firstName} ${user.lastName}` 
                      : user.email}
                  </div>
                </div>
              </div>
            )}
            <Button
              variant="outline"
              onClick={() => window.location.href = '/api/logout'}
              data-testid="button-logout"
              size="default"
            >
              <LogOut className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Log Out</span>
            </Button>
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
              <CardContent>
                <p className="text-muted-foreground mb-4">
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
