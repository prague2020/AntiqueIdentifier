import { useState, useRef, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { AppHeader } from "@/components/app-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Shield, 
  Loader2, 
  Plus, 
  Trash2, 
  Upload, 
  Image as ImageIcon,
  Tag,
  Info,
  ChevronRight,
  X,
  CheckCircle,
  Lock
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";

const ADMIN_PASSWORD = "Metti";
const STORAGE_KEY = "brand_management_access";

type NyckelLabel = {
  id: string;
  name: string;
};

type NyckelSample = {
  id: string;
  externalId?: string;
  data?: string;
  nyckelId?: string;
  label?: string;
  annotation?: {
    labelId: string;
    labelName?: string;
  };
};

export default function BrandManagement() {
  const { toast } = useToast();
  
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [newClassName, setNewClassName] = useState("");
  const [selectedLabel, setSelectedLabel] = useState<NyckelLabel | null>(null);
  const [imageUrl, setImageUrl] = useState("");
  const [sampleLabel, setSampleLabel] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Check if already authorized from session storage
  useEffect(() => {
    const authorized = sessionStorage.getItem(STORAGE_KEY);
    if (authorized === "true") {
      setIsAuthorized(true);
    }
  }, []);

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === ADMIN_PASSWORD) {
      setIsAuthorized(true);
      sessionStorage.setItem(STORAGE_KEY, "true");
      setPasswordError("");
    } else {
      setPasswordError("Incorrect password");
    }
  };

  const { data: labels, isLoading: isLoadingLabels } = useQuery<NyckelLabel[]>({
    queryKey: ['/api/admin/nyckel/labels'],
    enabled: isAuthorized,
  });

  const { data: samples, isLoading: isLoadingSamples } = useQuery<NyckelSample[]>({
    queryKey: ['/api/admin/nyckel/samples', selectedLabel?.id],
    queryFn: async () => {
      const response = await fetch(`/api/admin/nyckel/samples?labelId=${selectedLabel?.id}`);
      if (!response.ok) throw new Error('Failed to fetch samples');
      return response.json();
    },
    enabled: isAuthorized && !!selectedLabel,
  });

  const createLabelMutation = useMutation({
    mutationFn: async (name: string) => {
      return await apiRequest('POST', '/api/admin/nyckel/labels', { name });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/nyckel/labels'] });
      setNewClassName("");
      toast({
        title: "Class Created",
        description: "New brand category has been created successfully.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create class",
        variant: "destructive",
      });
    },
  });

  const deleteLabelMutation = useMutation({
    mutationFn: async (labelId: string) => {
      return await apiRequest('DELETE', `/api/admin/nyckel/labels/${labelId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/nyckel/labels'] });
      if (selectedLabel) {
        setSelectedLabel(null);
      }
      toast({
        title: "Class Deleted",
        description: "Brand category has been deleted.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete class",
        variant: "destructive",
      });
    },
  });

  const addSampleMutation = useMutation({
    mutationFn: async ({ labelId, imageUrl, file, label }: { labelId: string; imageUrl?: string; file?: File; label?: string }) => {
      if (file) {
        const formData = new FormData();
        formData.append('image', file);
        formData.append('labelId', labelId);
        if (label) {
          formData.append('label', label);
        }
        
        const response = await fetch('/api/admin/nyckel/samples', {
          method: 'POST',
          body: formData,
          credentials: 'include',
        });
        
        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.message || 'Failed to upload image');
        }
        
        return response.json();
      } else {
        return await apiRequest('POST', '/api/admin/nyckel/samples', { labelId, imageUrl, label });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/nyckel/samples', selectedLabel?.id] });
      setImageUrl("");
      setSampleLabel("");
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      toast({
        title: "Image Added",
        description: "Sample image has been added to the class.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to add image",
        variant: "destructive",
      });
    },
  });

  const deleteSampleMutation = useMutation({
    mutationFn: async (sampleId: string) => {
      const labelId = selectedLabel?.id || '';
      return await apiRequest('DELETE', `/api/admin/nyckel/samples/${sampleId}?labelId=${labelId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/nyckel/samples', selectedLabel?.id] });
      toast({
        title: "Image Deleted",
        description: "Sample image has been removed from the class.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete image",
        variant: "destructive",
      });
    },
  });

  const handleCreateClass = () => {
    if (!newClassName.trim()) {
      toast({
        title: "Name Required",
        description: "Please enter a class name",
        variant: "destructive",
      });
      return;
    }
    createLabelMutation.mutate(newClassName.trim());
  };

  const handleAddSampleFromUrl = () => {
    if (!selectedLabel || !imageUrl.trim()) {
      toast({
        title: "URL Required",
        description: "Please enter an image URL",
        variant: "destructive",
      });
      return;
    }
    addSampleMutation.mutate({ labelId: selectedLabel.id, imageUrl: imageUrl.trim(), label: sampleLabel.trim() || undefined });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedLabel) return;
    
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid File",
        description: "Please select an image file",
        variant: "destructive",
      });
      return;
    }
    
    addSampleMutation.mutate({ labelId: selectedLabel.id, file, label: sampleLabel.trim() || undefined });
  };

  // Simple password gate
  if (!isAuthorized) {
    return (
      <>
        <AppHeader />
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
          <Card className="max-w-md w-full">
            <CardHeader className="text-center">
              <Lock className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle>Brand Management</CardTitle>
              <CardDescription>Enter password to access the dashboard</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Enter password"
                    data-testid="input-password"
                  />
                  {passwordError && (
                    <p className="text-sm text-destructive">{passwordError}</p>
                  )}
                </div>
                <Button type="submit" className="w-full" data-testid="button-submit-password">
                  Access Dashboard
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </>
    );
  }

  return (
    <>
      <AppHeader />
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold">Brand Category Management</h1>
              <p className="text-muted-foreground">Train AI to identify authentic vs. counterfeit luxury items</p>
            </div>
          </div>

          {/* Instructions Card */}
          <Alert className="mb-6 bg-blue-500/5 border-blue-500/30">
            <Info className="h-4 w-4 text-blue-500" />
            <AlertTitle className="text-blue-600">How to Use This Dashboard</AlertTitle>
            <AlertDescription className="mt-2 text-muted-foreground space-y-2">
              <p><strong>1. Create Brand Classes:</strong> For each luxury brand (e.g., "Louis Vuitton"), create TWO classes:</p>
              <ul className="list-disc ml-6 space-y-1">
                <li><strong>"Louis Vuitton"</strong> - For authentic products only</li>
                <li><strong>"Fake Louis Vuitton"</strong> - For counterfeit/replica products</li>
              </ul>
              <p><strong>2. Add Sample Images:</strong> Upload 10-20+ images per class for best accuracy. Include:</p>
              <ul className="list-disc ml-6 space-y-1">
                <li>Various angles (front, back, interior, hardware, stitching details)</li>
                <li>Different products (bags, wallets, accessories) from the brand</li>
                <li>Clear, high-quality photos with good lighting</li>
              </ul>
              <p><strong>3. Delete Incorrect Images:</strong> Hover over any image and click the red X to remove samples that don't belong. This also removes them from the Nyckel AI training set.</p>
              <p><strong>4. Training:</strong> The AI model automatically retrains after adding/removing samples. More quality samples = better accuracy.</p>
            </AlertDescription>
          </Alert>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Classes Panel */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Tag className="h-5 w-5" />
                  Brand Classes
                </CardTitle>
                <CardDescription>Create and manage brand categories</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Create New Class */}
                <div className="flex gap-2">
                  <Input
                    placeholder="e.g., Louis Vuitton"
                    value={newClassName}
                    onChange={(e) => setNewClassName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleCreateClass()}
                    data-testid="input-new-class-name"
                  />
                  <Button 
                    onClick={handleCreateClass}
                    disabled={createLabelMutation.isPending}
                    data-testid="button-create-class"
                  >
                    {createLabelMutation.isPending ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </Button>
                </div>

                <Separator />

                {/* Class List */}
                <ScrollArea className="h-[400px]">
                  {isLoadingLabels ? (
                    <div className="flex justify-center py-8">
                      <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                    </div>
                  ) : labels && labels.length > 0 ? (
                    <div className="space-y-2">
                      {labels.map((label) => (
                        <div
                          key={label.id}
                          className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors ${
                            selectedLabel?.id === label.id
                              ? 'bg-primary/10 border border-primary/30'
                              : 'bg-muted/50 hover-elevate'
                          }`}
                          onClick={() => setSelectedLabel(label)}
                          data-testid={`class-item-${label.id}`}
                        >
                          <div className="flex items-center gap-2 flex-1 min-w-0">
                            <ChevronRight className={`h-4 w-4 transition-transform ${selectedLabel?.id === label.id ? 'rotate-90' : ''}`} />
                            <span className="truncate font-medium">{label.name}</span>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteLabelMutation.mutate(label.id);
                            }}
                            disabled={deleteLabelMutation.isPending}
                            data-testid={`button-delete-class-${label.id}`}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <Tag className="h-8 w-8 mx-auto mb-2 opacity-50" />
                      <p>No classes created yet</p>
                      <p className="text-sm">Create your first brand class above</p>
                    </div>
                  )}
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Images Panel */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ImageIcon className="h-5 w-5" />
                  Sample Images
                  {selectedLabel && (
                    <Badge variant="secondary" className="ml-2">{selectedLabel.name}</Badge>
                  )}
                </CardTitle>
                <CardDescription>
                  {selectedLabel 
                    ? `Add training images for "${selectedLabel.name}"`
                    : "Select a class to manage its images"
                  }
                </CardDescription>
              </CardHeader>
              <CardContent>
                {selectedLabel ? (
                  <div className="space-y-4">
                    {/* Label Input */}
                    <div className="space-y-2">
                      <Label>Image Label (Optional)</Label>
                      <Input
                        placeholder="e.g., Logo close-up, Full bag front view, Date stamp..."
                        value={sampleLabel}
                        onChange={(e) => setSampleLabel(e.target.value)}
                        disabled={addSampleMutation.isPending}
                        data-testid="input-sample-label"
                      />
                      <p className="text-xs text-muted-foreground">Add a descriptive label for this image</p>
                    </div>

                    {/* Upload Section */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Upload Image File</Label>
                        <div className="flex gap-2">
                          <Input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleFileUpload}
                            disabled={addSampleMutation.isPending}
                            data-testid="input-upload-file"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>Or Add by URL</Label>
                        <div className="flex gap-2">
                          <Input
                            placeholder="https://example.com/image.jpg"
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                            disabled={addSampleMutation.isPending}
                            data-testid="input-image-url"
                          />
                          <Button
                            onClick={handleAddSampleFromUrl}
                            disabled={addSampleMutation.isPending || !imageUrl.trim()}
                            data-testid="button-add-url"
                          >
                            {addSampleMutation.isPending ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Upload className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                      </div>
                    </div>

                    <Separator />

                    {/* Image Grid */}
                    <ScrollArea className="h-[400px]">
                      {isLoadingSamples ? (
                        <div className="flex justify-center py-8">
                          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                        </div>
                      ) : samples && samples.length > 0 ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                          {samples.map((sample) => (
                            <div
                              key={sample.id}
                              className="flex flex-col"
                              data-testid={`sample-image-${sample.id}`}
                            >
                              <div className="relative group aspect-square rounded-lg overflow-hidden bg-muted">
                                {sample.data ? (
                                  <img
                                    src={sample.data}
                                    alt="Sample"
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center">
                                    <ImageIcon className="h-8 w-8 text-muted-foreground" />
                                  </div>
                                )}
                                <Button
                                  variant="destructive"
                                  size="icon"
                                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8"
                                  onClick={() => deleteSampleMutation.mutate(sample.id)}
                                  disabled={deleteSampleMutation.isPending}
                                  data-testid={`button-delete-sample-${sample.id}`}
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              </div>
                              {sample.label && (
                                <p className="text-xs font-medium mt-1 truncate" title={sample.label}>
                                  {sample.label}
                                </p>
                              )}
                              {sample.nyckelId && (
                                <p className="text-xs text-muted-foreground truncate" title={sample.nyckelId}>
                                  ID: {sample.nyckelId}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-12 text-muted-foreground">
                          <ImageIcon className="h-12 w-12 mx-auto mb-3 opacity-50" />
                          <p className="font-medium">No images yet</p>
                          <p className="text-sm">Upload images to train the AI for this class</p>
                        </div>
                      )}
                    </ScrollArea>

                    {/* Stats */}
                    {samples && samples.length > 0 && (
                      <div className="flex items-center justify-between pt-4 border-t">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span>{samples.length} sample{samples.length !== 1 ? 's' : ''} uploaded</span>
                        </div>
                        <Badge variant={samples.length >= 10 ? "default" : "secondary"}>
                          {samples.length >= 20 ? "Excellent" : samples.length >= 10 ? "Good" : "Need More"}
                        </Badge>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-16 text-muted-foreground">
                    <Tag className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p className="font-medium">Select a Class</p>
                    <p className="text-sm">Choose a brand class from the left panel to manage its images</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
