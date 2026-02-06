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
  Lock,
  Scissors,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  BookOpen,
  Building2,
  Check,
  XCircle,
  Download,
  Zap,
  RefreshCw
} from "lucide-react";
import { Link } from "wouter";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";

const ADMIN_PASSWORD = "Metti";
const STORAGE_KEY = "brand_management_access";

type Brand = {
  id: number;
  name: string;
  description?: string;
  sampleCount?: number;
};

type BrandLabel = {
  id: number;
  name: string;
  brandId: number | null;
  nyckelLabelId: string | null;
  isAuthentic: boolean;
  category: string | null;
};

type TrainingSample = {
  id: number;
  labelId: number | null;
  imageUrl: string;
  nyckelSampleId: string | null;
  label?: BrandLabel;
};

export default function BrandManagement() {
  const { toast } = useToast();
  
  const [isAuthorized, setIsAuthorized] = useState(() => {
    return sessionStorage.getItem(STORAGE_KEY) === "true";
  });
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");
  
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [newBrandName, setNewBrandName] = useState("");
  const [newLabelName, setNewLabelName] = useState("");
  const [newLabelIsAuthentic, setNewLabelIsAuthentic] = useState(true);
  const [selectedLabel, setSelectedLabel] = useState<BrandLabel | null>(null);
  
  const [imageUrl, setImageUrl] = useState("");
  
  const [splitImagePreview, setSplitImagePreview] = useState<string | null>(null);
  const [splitFirstPreview, setSplitFirstPreview] = useState<string | null>(null);
  const [splitSecondPreview, setSplitSecondPreview] = useState<string | null>(null);
  const [splitRealLabelId, setSplitRealLabelId] = useState<string>("");
  const [splitFakeLabelId, setSplitFakeLabelId] = useState<string>("");
  const [isUploadingSplit, setIsUploadingSplit] = useState(false);
  const [splitMode, setSplitMode] = useState<"left-real" | "left-fake" | "top-real" | "top-fake">("left-real");
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const splitFileInputRef = useRef<HTMLInputElement>(null);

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

  const { data: brands, isLoading: isLoadingBrands } = useQuery<Brand[]>({
    queryKey: ['/api/admin/nyckel/labels'],
    enabled: isAuthorized,
  });

  const { data: labels, isLoading: isLoadingLabels } = useQuery<BrandLabel[]>({
    queryKey: ['/api/brand-labels', { brandId: selectedBrand?.id }],
    queryFn: async () => {
      const url = selectedBrand 
        ? `/api/brand-labels?brandId=${selectedBrand.id}`
        : '/api/brand-labels';
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch labels');
      return response.json();
    },
    enabled: isAuthorized && !!selectedBrand,
  });

  const { data: samples, isLoading: isLoadingSamples } = useQuery<TrainingSample[]>({
    queryKey: ['/api/brand-labels/samples', { brandId: selectedBrand?.id }],
    queryFn: async () => {
      const response = await fetch(`/api/brand-labels/samples?brandId=${selectedBrand?.id}`);
      if (!response.ok) throw new Error('Failed to fetch samples');
      return response.json();
    },
    enabled: isAuthorized && !!selectedBrand,
  });

  const createBrandMutation = useMutation({
    mutationFn: async (name: string) => {
      return await apiRequest('POST', '/api/admin/nyckel/labels', { name });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/nyckel/labels'] });
      setNewBrandName("");
      toast({ title: "Brand Created", description: "New brand has been created." });
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message || "Failed to create brand", variant: "destructive" });
    },
  });

  const deleteBrandMutation = useMutation({
    mutationFn: async (brandId: string) => {
      return await apiRequest('DELETE', `/api/admin/nyckel/labels/${brandId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/nyckel/labels'] });
      if (selectedBrand) setSelectedBrand(null);
      toast({ title: "Brand Deleted" });
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message || "Failed to delete brand", variant: "destructive" });
    },
  });

  const createLabelMutation = useMutation({
    mutationFn: async ({ name, brandId }: { name: string; brandId: number }) => {
      // Create BOTH Real and Fake labels automatically
      const realName = `${selectedBrand?.name} - Real ${name}`;
      const fakeName = `${selectedBrand?.name} - Fake ${name}`;
      
      // Create Real label
      await apiRequest('POST', '/api/brand-labels', { 
        name: realName, 
        brandId, 
        isAuthentic: true,
        category: name 
      });
      
      // Create Fake label
      await apiRequest('POST', '/api/brand-labels', { 
        name: fakeName, 
        brandId, 
        isAuthentic: false,
        category: name 
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/brand-labels'] });
      setNewLabelName("");
      toast({ title: "Labels Created", description: "Both Real and Fake labels have been created." });
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message || "Failed to create labels", variant: "destructive" });
    },
  });

  const deleteLabelMutation = useMutation({
    mutationFn: async (labelId: number) => {
      return await apiRequest('DELETE', `/api/brand-labels/${labelId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/brand-labels'] });
      if (selectedLabel) setSelectedLabel(null);
      toast({ title: "Label Deleted" });
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message || "Failed to delete label", variant: "destructive" });
    },
  });

  const addSampleMutation = useMutation({
    mutationFn: async ({ labelId, imageUrl }: { labelId: number; imageUrl: string }) => {
      return await apiRequest('POST', '/api/brand-labels/samples', { labelId, imageUrl });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/brand-labels/samples'] });
      setImageUrl("");
      if (fileInputRef.current) fileInputRef.current.value = "";
      toast({ title: "Image Added" });
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message || "Failed to add image", variant: "destructive" });
    },
  });

  const updateSampleLabelMutation = useMutation({
    mutationFn: async ({ sampleId, labelId }: { sampleId: number; labelId: number }) => {
      return await apiRequest('PATCH', `/api/brand-labels/samples/${sampleId}`, { labelId });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/brand-labels/samples'] });
      toast({ title: "Label Updated" });
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message || "Failed to update label", variant: "destructive" });
    },
  });

  const deleteSampleMutation = useMutation({
    mutationFn: async (sampleId: number) => {
      return await apiRequest('DELETE', `/api/brand-labels/samples/${sampleId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/brand-labels/samples'] });
      toast({ title: "Image Deleted" });
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message || "Failed to delete image", variant: "destructive" });
    },
  });

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedLabel) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = reader.result as string;
      addSampleMutation.mutate({ labelId: selectedLabel.id, imageUrl: base64 });
    };
    reader.readAsDataURL(file);
  };

  const handleSplitImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const isVertical = splitMode === "top-real" || splitMode === "top-fake";
        
        let firstCanvas: HTMLCanvasElement, secondCanvas: HTMLCanvasElement;
        
        if (isVertical) {
          const halfHeight = img.height / 2;
          
          firstCanvas = document.createElement('canvas');
          firstCanvas.width = img.width;
          firstCanvas.height = halfHeight;
          const firstCtx = firstCanvas.getContext('2d');
          firstCtx?.drawImage(img, 0, 0, img.width, halfHeight, 0, 0, img.width, halfHeight);
          
          secondCanvas = document.createElement('canvas');
          secondCanvas.width = img.width;
          secondCanvas.height = halfHeight;
          const secondCtx = secondCanvas.getContext('2d');
          secondCtx?.drawImage(img, 0, halfHeight, img.width, halfHeight, 0, 0, img.width, halfHeight);
        } else {
          const halfWidth = img.width / 2;
          
          firstCanvas = document.createElement('canvas');
          firstCanvas.width = halfWidth;
          firstCanvas.height = img.height;
          const firstCtx = firstCanvas.getContext('2d');
          firstCtx?.drawImage(img, 0, 0, halfWidth, img.height, 0, 0, halfWidth, img.height);
          
          secondCanvas = document.createElement('canvas');
          secondCanvas.width = halfWidth;
          secondCanvas.height = img.height;
          const secondCtx = secondCanvas.getContext('2d');
          secondCtx?.drawImage(img, halfWidth, 0, halfWidth, img.height, 0, 0, halfWidth, img.height);
        }
        
        setSplitImagePreview(reader.result as string);
        setSplitFirstPreview(firstCanvas.toDataURL('image/jpeg', 0.9));
        setSplitSecondPreview(secondCanvas.toDataURL('image/jpeg', 0.9));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleUploadSplitImages = async () => {
    if (!splitFirstPreview || !splitSecondPreview || !splitRealLabelId || !splitFakeLabelId) {
      toast({ title: "Error", description: "Please select labels for both real and fake images", variant: "destructive" });
      return;
    }

    setIsUploadingSplit(true);
    try {
      const firstIsReal = splitMode === "left-real" || splitMode === "top-real";
      const realImage = firstIsReal ? splitFirstPreview : splitSecondPreview;
      const fakeImage = firstIsReal ? splitSecondPreview : splitFirstPreview;
      
      await addSampleMutation.mutateAsync({ labelId: parseInt(splitRealLabelId), imageUrl: realImage });
      await addSampleMutation.mutateAsync({ labelId: parseInt(splitFakeLabelId), imageUrl: fakeImage });
      
      setSplitImagePreview(null);
      setSplitFirstPreview(null);
      setSplitSecondPreview(null);
      setSplitRealLabelId("");
      setSplitFakeLabelId("");
      if (splitFileInputRef.current) splitFileInputRef.current.value = "";
      
      toast({ title: "Success", description: "Both images uploaded successfully!" });
    } catch (error) {
      toast({ title: "Error", description: "Failed to upload split images", variant: "destructive" });
    } finally {
      setIsUploadingSplit(false);
    }
  };

  const realLabels = labels?.filter(l => l.isAuthentic) || [];
  const fakeLabels = labels?.filter(l => !l.isAuthentic) || [];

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
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Shield className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold">Brand Training Management</h1>
                <p className="text-muted-foreground">Train AI to identify authentic vs. counterfeit luxury items</p>
              </div>
            </div>
            <Link href="/admin/brands/instructions">
              <Button variant="outline" data-testid="button-view-instructions">
                <BookOpen className="h-4 w-4 mr-2" />
                Full Instructions
              </Button>
            </Link>
          </div>

          <Alert className="mb-6 bg-blue-500/5 border-blue-500/30">
            <Info className="h-4 w-4 text-blue-500" />
            <AlertTitle className="text-blue-600">Hierarchical Training Structure</AlertTitle>
            <AlertDescription className="mt-2 text-muted-foreground">
              <p><strong>1. Select or Create a Brand</strong> (e.g., "Louis Vuitton", "Gucci")</p>
              <p><strong>2. Add Product Labels</strong> for that brand with Real/Fake designation (e.g., "Speedy 25 Real", "Neverfull Fake")</p>
              <p><strong>3. Upload Training Images</strong> and assign them to the appropriate label</p>
              <p className="mt-2 text-xs">Labels in Nyckel will be prefixed with brand name: "Louis Vuitton - Real Speedy 25"</p>
            </AlertDescription>
          </Alert>

          <div className="grid lg:grid-cols-4 gap-6">
            {/* Brands Panel */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Brands
                </CardTitle>
                <CardDescription>Select or create a brand</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="e.g., Louis Vuitton"
                    value={newBrandName}
                    onChange={(e) => setNewBrandName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && newBrandName.trim() && createBrandMutation.mutate(newBrandName.trim())}
                    data-testid="input-new-brand"
                  />
                  <Button 
                    onClick={() => newBrandName.trim() && createBrandMutation.mutate(newBrandName.trim())}
                    disabled={createBrandMutation.isPending || !newBrandName.trim()}
                    size="icon"
                    data-testid="button-create-brand"
                  >
                    {createBrandMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
                  </Button>
                </div>

                <Separator />

                <ScrollArea className="h-[300px]">
                  {isLoadingBrands ? (
                    <div className="flex justify-center py-8">
                      <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                    </div>
                  ) : brands && brands.length > 0 ? (
                    <div className="space-y-2">
                      {brands.map((brand) => (
                        <div
                          key={brand.id}
                          className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors ${
                            selectedBrand?.id === brand.id
                              ? 'bg-primary/10 border border-primary/30'
                              : 'bg-muted/50 hover-elevate'
                          }`}
                          onClick={() => {
                            setSelectedBrand(brand);
                            setSelectedLabel(null);
                          }}
                          data-testid={`brand-item-${brand.id}`}
                        >
                          <div className="flex items-center gap-2 flex-1 min-w-0">
                            <Building2 className="h-4 w-4 text-muted-foreground" />
                            <span className="truncate font-medium">{brand.name}</span>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteBrandMutation.mutate(brand.id.toString());
                            }}
                            disabled={deleteBrandMutation.isPending}
                            data-testid={`button-delete-brand-${brand.id}`}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <Building2 className="h-8 w-8 mx-auto mb-2 opacity-50" />
                      <p>No brands yet</p>
                    </div>
                  )}
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Labels Panel */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Tag className="h-5 w-5" />
                  Product Labels
                  {selectedBrand && <Badge variant="secondary" className="ml-2">{selectedBrand.name}</Badge>}
                </CardTitle>
                <CardDescription>
                  {selectedBrand ? "Add product types for this brand" : "Select a brand first"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedBrand ? (
                  <>
                    <div className="space-y-2">
                      <Label className="text-xs text-muted-foreground">
                        Add product type (creates both Real & Fake labels automatically)
                      </Label>
                      <div className="flex gap-2">
                        <Input
                          placeholder="e.g., Speedy 25, Neverfull MM"
                          value={newLabelName}
                          onChange={(e) => setNewLabelName(e.target.value)}
                          data-testid="input-new-label"
                        />
                        <Button 
                          onClick={() => {
                            if (newLabelName.trim() && selectedBrand) {
                              createLabelMutation.mutate({ 
                                name: newLabelName.trim(), 
                                brandId: selectedBrand.id
                              });
                            }
                          }}
                          disabled={createLabelMutation.isPending || !newLabelName.trim()}
                          size="icon"
                          data-testid="button-create-label"
                        >
                          {createLabelMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>

                    <Separator />

                    <ScrollArea className="h-[250px]">
                      {isLoadingLabels ? (
                        <div className="flex justify-center py-8">
                          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                        </div>
                      ) : labels && labels.length > 0 ? (
                        <div className="space-y-1">
                          {realLabels.length > 0 && (
                            <>
                              <p className="text-xs font-medium text-green-600 mb-1">Real (Authentic)</p>
                              {realLabels.map((label) => (
                                <div
                                  key={label.id}
                                  className={`flex items-center justify-between p-2 rounded cursor-pointer text-sm ${
                                    selectedLabel?.id === label.id ? 'bg-green-500/20 border border-green-500/30' : 'bg-muted/30 hover-elevate'
                                  }`}
                                  onClick={() => setSelectedLabel(label)}
                                  data-testid={`label-item-${label.id}`}
                                >
                                  <span className="flex items-center gap-1.5 truncate">
                                    <Check className="h-3 w-3 text-green-500" />
                                    {label.category || label.name}
                                  </span>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      deleteLabelMutation.mutate(label.id);
                                    }}
                                  >
                                    <X className="h-3 w-3 text-destructive" />
                                  </Button>
                                </div>
                              ))}
                            </>
                          )}
                          {fakeLabels.length > 0 && (
                            <>
                              <p className="text-xs font-medium text-red-600 mt-2 mb-1">Fake (Counterfeit)</p>
                              {fakeLabels.map((label) => (
                                <div
                                  key={label.id}
                                  className={`flex items-center justify-between p-2 rounded cursor-pointer text-sm ${
                                    selectedLabel?.id === label.id ? 'bg-red-500/20 border border-red-500/30' : 'bg-muted/30 hover-elevate'
                                  }`}
                                  onClick={() => setSelectedLabel(label)}
                                  data-testid={`label-item-${label.id}`}
                                >
                                  <span className="flex items-center gap-1.5 truncate">
                                    <XCircle className="h-3 w-3 text-red-500" />
                                    {label.category || label.name}
                                  </span>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      deleteLabelMutation.mutate(label.id);
                                    }}
                                  >
                                    <X className="h-3 w-3 text-destructive" />
                                  </Button>
                                </div>
                              ))}
                            </>
                          )}
                        </div>
                      ) : (
                        <div className="text-center py-4 text-muted-foreground text-sm">
                          <p>No labels yet</p>
                          <p className="text-xs">Create product type labels above</p>
                        </div>
                      )}
                    </ScrollArea>
                  </>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Tag className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>Select a brand to manage labels</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Images Panel */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ImageIcon className="h-5 w-5" />
                  Training Images
                  {selectedBrand && <Badge variant="secondary">{selectedBrand.name}</Badge>}
                </CardTitle>
                <CardDescription>
                  {selectedLabel ? `Adding images for: ${selectedLabel.name}` : selectedBrand ? "Select a label or use split tool" : "Select a brand first"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {selectedBrand ? (
                  <div className="space-y-4">
                    {/* Add Single Image Section - Only shows when label selected */}
                    {selectedLabel && (
                      <div className="space-y-3 border rounded-lg p-4 bg-muted/30">
                        <div className="flex items-center gap-2">
                          <Plus className="h-5 w-5 text-primary" />
                          <span className="font-medium">Add Item</span>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-sm">Select Type:</Label>
                          <div className="flex gap-2">
                            <Button
                              variant={selectedLabel.isAuthentic ? "default" : "outline"}
                              size="sm"
                              className={selectedLabel.isAuthentic ? "bg-green-600 hover:bg-green-700" : ""}
                              onClick={() => {
                                const realLabel = realLabels.find(l => l.category === selectedLabel.category);
                                if (realLabel) setSelectedLabel(realLabel);
                              }}
                              data-testid="button-select-real"
                            >
                              <Check className="h-4 w-4 mr-1" />
                              Real (Authentic)
                            </Button>
                            <Button
                              variant={!selectedLabel.isAuthentic ? "default" : "outline"}
                              size="sm"
                              className={!selectedLabel.isAuthentic ? "bg-red-600 hover:bg-red-700" : ""}
                              onClick={() => {
                                const fakeLabel = fakeLabels.find(l => l.category === selectedLabel.category);
                                if (fakeLabel) setSelectedLabel(fakeLabel);
                              }}
                              data-testid="button-select-fake"
                            >
                              <XCircle className="h-4 w-4 mr-1" />
                              Fake (Counterfeit)
                            </Button>
                          </div>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Adding to: <span className={selectedLabel.isAuthentic ? "text-green-600 font-medium" : "text-red-600 font-medium"}>{selectedLabel.name}</span>
                        </div>
                        <div className="flex gap-2">
                          <Input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleFileUpload}
                            disabled={addSampleMutation.isPending}
                            data-testid="input-single-image"
                          />
                        </div>
                        <div className="flex gap-2">
                          <Input
                            placeholder="Or paste image URL..."
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                            data-testid="input-image-url"
                          />
                          <Button
                            onClick={() => imageUrl.trim() && addSampleMutation.mutate({ labelId: selectedLabel.id, imageUrl: imageUrl.trim() })}
                            disabled={addSampleMutation.isPending || !imageUrl.trim()}
                            size="icon"
                            data-testid="button-add-item"
                          >
                            <Upload className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    )}

                    {!selectedLabel && (
                      <Separator />
                    )}

                    {/* Split Image Tool - Below Add Item */}
                    <div className="border-2 border-dashed border-primary/30 rounded-lg p-4 bg-primary/5">
                      <div className="flex items-center gap-2 mb-3">
                        <Scissors className="h-5 w-5 text-primary" />
                        <span className="font-medium">Split Image Tool</span>
                      </div>
                      
                      <div className="mb-3">
                        <Label className="text-xs text-muted-foreground mb-2 block">Split Mode</Label>
                        <Select value={splitMode} onValueChange={(v: "left-real" | "left-fake" | "top-real" | "top-fake") => {
                          setSplitMode(v);
                          setSplitImagePreview(null);
                          setSplitFirstPreview(null);
                          setSplitSecondPreview(null);
                          if (splitFileInputRef.current) splitFileInputRef.current.value = "";
                        }}>
                          <SelectTrigger data-testid="select-split-mode">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="left-real">Left = Real | Right = Fake</SelectItem>
                            <SelectItem value="left-fake">Left = Fake | Right = Real</SelectItem>
                            <SelectItem value="top-real">Top = Real | Bottom = Fake</SelectItem>
                            <SelectItem value="top-fake">Top = Fake | Bottom = Real</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <Input
                        ref={splitFileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleSplitImageSelect}
                        className="mb-3"
                        data-testid="input-split-image"
                      />
                      
                      {splitImagePreview && (
                        <div className="space-y-3">
                          {(splitMode === "left-real" || splitMode === "left-fake") ? (
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <p className={`text-xs font-medium flex items-center gap-1 ${splitMode === "left-real" ? "text-green-600" : "text-red-600"}`}>
                                  <ArrowLeft className="h-3 w-3" /> Left = {splitMode === "left-real" ? "REAL" : "FAKE"}
                                </p>
                                <img 
                                  src={splitFirstPreview!} 
                                  alt={splitMode === "left-real" ? "Real" : "Fake"} 
                                  className={`w-full rounded border-2 ${splitMode === "left-real" ? "border-green-500" : "border-red-500"}`} 
                                />
                              </div>
                              <div className="space-y-2">
                                <p className={`text-xs font-medium flex items-center gap-1 ${splitMode === "left-real" ? "text-red-600" : "text-green-600"}`}>
                                  Right = {splitMode === "left-real" ? "FAKE" : "REAL"} <ArrowRight className="h-3 w-3" />
                                </p>
                                <img 
                                  src={splitSecondPreview!} 
                                  alt={splitMode === "left-real" ? "Fake" : "Real"} 
                                  className={`w-full rounded border-2 ${splitMode === "left-real" ? "border-red-500" : "border-green-500"}`} 
                                />
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-3">
                              <div className="space-y-2">
                                <p className={`text-xs font-medium flex items-center gap-1 ${splitMode === "top-real" ? "text-green-600" : "text-red-600"}`}>
                                  <ArrowUp className="h-3 w-3" /> Top = {splitMode === "top-real" ? "REAL" : "FAKE"}
                                </p>
                                <img 
                                  src={splitFirstPreview!} 
                                  alt={splitMode === "top-real" ? "Real" : "Fake"} 
                                  className={`w-full rounded border-2 ${splitMode === "top-real" ? "border-green-500" : "border-red-500"}`} 
                                />
                              </div>
                              <div className="space-y-2">
                                <p className={`text-xs font-medium flex items-center gap-1 ${splitMode === "top-real" ? "text-red-600" : "text-green-600"}`}>
                                  Bottom = {splitMode === "top-real" ? "FAKE" : "REAL"} <ArrowDown className="h-3 w-3" />
                                </p>
                                <img 
                                  src={splitSecondPreview!} 
                                  alt={splitMode === "top-real" ? "Fake" : "Real"} 
                                  className={`w-full rounded border-2 ${splitMode === "top-real" ? "border-red-500" : "border-green-500"}`} 
                                />
                              </div>
                            </div>
                          )}
                          
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <p className="text-xs font-medium text-green-600">Real Label:</p>
                              <Select value={splitRealLabelId} onValueChange={setSplitRealLabelId}>
                                <SelectTrigger data-testid="select-split-real-label">
                                  <SelectValue placeholder="Select real label..." />
                                </SelectTrigger>
                                <SelectContent>
                                  {realLabels.map(label => (
                                    <SelectItem key={label.id} value={label.id.toString()}>
                                      {label.category || label.name}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <p className="text-xs font-medium text-red-600">Fake Label:</p>
                              <Select value={splitFakeLabelId} onValueChange={setSplitFakeLabelId}>
                                <SelectTrigger data-testid="select-split-fake-label">
                                  <SelectValue placeholder="Select fake label..." />
                                </SelectTrigger>
                                <SelectContent>
                                  {fakeLabels.map(label => (
                                    <SelectItem key={label.id} value={label.id.toString()}>
                                      {label.category || label.name}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                          
                          <Button 
                            onClick={handleUploadSplitImages} 
                            disabled={isUploadingSplit || !splitRealLabelId || !splitFakeLabelId}
                            className="w-full"
                            data-testid="button-upload-split"
                          >
                            {isUploadingSplit ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Upload className="h-4 w-4 mr-2" />}
                            Upload Both Images
                          </Button>
                        </div>
                      )}
                    </div>

                    <Separator />

                    {/* Image Grid */}
                    <ScrollArea className="h-[350px]">
                      {isLoadingSamples ? (
                        <div className="flex justify-center py-8">
                          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                        </div>
                      ) : samples && samples.length > 0 ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                          {samples.map((sample) => (
                            <div key={sample.id} className="space-y-2" data-testid={`sample-${sample.id}`}>
                              <div className="relative group aspect-square rounded-lg overflow-hidden bg-muted">
                                <img src={sample.imageUrl} alt="Sample" className="w-full h-full object-cover" />
                                <Button
                                  variant="destructive"
                                  size="icon"
                                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity h-6 w-6"
                                  onClick={() => deleteSampleMutation.mutate(sample.id)}
                                  data-testid={`button-delete-sample-${sample.id}`}
                                >
                                  <X className="h-3 w-3" />
                                </Button>
                              </div>
                              <Select 
                                value={sample.labelId?.toString() || ""} 
                                onValueChange={(v) => updateSampleLabelMutation.mutate({ sampleId: sample.id, labelId: parseInt(v) })}
                              >
                                <SelectTrigger className="h-8 text-xs" data-testid={`select-sample-label-${sample.id}`}>
                                  <SelectValue placeholder="Assign label..." />
                                </SelectTrigger>
                                <SelectContent>
                                  {realLabels.length > 0 && (
                                    <>
                                      {realLabels.map(label => (
                                        <SelectItem key={label.id} value={label.id.toString()}>
                                          <span className="flex items-center gap-1">
                                            <Check className="h-3 w-3 text-green-500" />
                                            {label.category || label.name}
                                          </span>
                                        </SelectItem>
                                      ))}
                                    </>
                                  )}
                                  {fakeLabels.length > 0 && (
                                    <>
                                      {fakeLabels.map(label => (
                                        <SelectItem key={label.id} value={label.id.toString()}>
                                          <span className="flex items-center gap-1">
                                            <XCircle className="h-3 w-3 text-red-500" />
                                            {label.category || label.name}
                                          </span>
                                        </SelectItem>
                                      ))}
                                    </>
                                  )}
                                </SelectContent>
                              </Select>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8 text-muted-foreground">
                          <ImageIcon className="h-8 w-8 mx-auto mb-2 opacity-50" />
                          <p>No images yet for this brand</p>
                          <p className="text-sm">Use the split tool or upload individual images</p>
                        </div>
                      )}
                    </ScrollArea>
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <ImageIcon className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Select a brand to manage training images</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
        
        {/* Automated Brand Database Builder */}
        <BrandDatabaseBuilder />
        
        {/* Full Automation - One Click Solution */}
        <FullAutomationPanel />
        
        {/* Nyckel Per-Brand Function Sync */}
        <NyckelFunctionSyncPanel />
        
        {/* Nyckel Backfill - Sync to AI */}
        <NyckelBackfillPanel />
        
        {/* Manual SERP API Image Population (for smaller batches) */}
        <ImagePopulationPanel />
      </div>
    </>
  );
}

// Automated Brand Database Builder Component
function BrandDatabaseBuilder() {
  const { toast } = useToast();
  const [password, setPassword] = useState("");
  const [isBuilding, setIsBuilding] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [showPlan, setShowPlan] = useState(false);
  
  const { data: planData, isLoading: planLoading } = useQuery<{
    plan: string[];
    stats: {
      totalCategories: number;
      totalBrands: number;
      totalProducts: number;
      totalLabels: number;
    };
    categories: {
      name: string;
      brandCount: number;
      brands: {
        name: string;
        productCount: number;
        products: string[];
      }[];
    }[];
  }>({
    queryKey: ["/api/admin/brand-builder/plan"],
  });

  const buildMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/admin/brand-builder/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to build brand database");
      }
      return res.json();
    },
    onSuccess: (data) => {
      setLogs(data.logs || []);
      toast({
        title: "Brand Database Built",
        description: `Created ${data.brandsCreated} brands, ${data.labelsCreated} labels. Skipped ${data.skipped} existing.`,
      });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/nyckel/labels"] });
      queryClient.invalidateQueries({ queryKey: ["/api/brand-labels"] });
      setIsBuilding(false);
    },
    onError: (error: Error) => {
      toast({
        title: "Build Failed",
        description: error.message,
        variant: "destructive",
      });
      setIsBuilding(false);
    },
  });

  const handleBuild = () => {
    if (password !== "pass") {
      toast({
        title: "Invalid Password",
        description: "Please enter the correct admin password.",
        variant: "destructive",
      });
      return;
    }
    setIsBuilding(true);
    setLogs([]);
    buildMutation.mutate();
  };

  return (
    <Card className="mt-8" data-testid="card-brand-builder">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Building2 className="h-5 w-5" />
          Automated Brand Database Builder
        </CardTitle>
        <CardDescription>
          Automatically populate the brand database with luxury brands and their products. 
          Creates Real + Fake labels for each product.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Stats Overview */}
        {planData && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-muted/50 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold">{planData.stats.totalCategories}</div>
              <div className="text-sm text-muted-foreground">Categories</div>
            </div>
            <div className="bg-muted/50 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold">{planData.stats.totalBrands}</div>
              <div className="text-sm text-muted-foreground">Brands</div>
            </div>
            <div className="bg-muted/50 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold">{planData.stats.totalProducts}</div>
              <div className="text-sm text-muted-foreground">Products</div>
            </div>
            <div className="bg-muted/50 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold">{planData.stats.totalLabels}</div>
              <div className="text-sm text-muted-foreground">Labels (Real+Fake)</div>
            </div>
          </div>
        )}

        {/* Show/Hide Plan */}
        <Button 
          variant="outline" 
          onClick={() => setShowPlan(!showPlan)}
          className="w-full"
          data-testid="button-toggle-plan"
        >
          <BookOpen className="h-4 w-4 mr-2" />
          {showPlan ? "Hide" : "Show"} Reference Plan
        </Button>

        {/* Reference Plan */}
        {showPlan && planData && (
          <ScrollArea className="h-[400px] border rounded-lg p-4 bg-muted/30">
            {planData.categories.map((category) => (
              <div key={category.name} className="mb-6">
                <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <Tag className="h-4 w-4" />
                  {category.name} ({category.brandCount} brands)
                </h3>
                {category.brands.map((brand) => (
                  <div key={brand.name} className="ml-4 mb-3">
                    <h4 className="font-medium text-sm text-foreground/80">
                      {brand.name} ({brand.productCount} products)
                    </h4>
                    <div className="ml-4 text-xs text-muted-foreground flex flex-wrap gap-1 mt-1">
                      {brand.products.map((product) => (
                        <Badge key={product} variant="outline" className="text-xs">
                          {product}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </ScrollArea>
        )}

        <Separator />

        {/* Execute Section */}
        <div className="space-y-3">
          <Label htmlFor="builder-password">Admin Password</Label>
          <div className="flex gap-2">
            <Input
              id="builder-password"
              type="password"
              placeholder="Enter admin password..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isBuilding}
              data-testid="input-builder-password"
            />
            <Button
              onClick={handleBuild}
              disabled={isBuilding || !password}
              data-testid="button-start-build"
            >
              {isBuilding ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Building...
                </>
              ) : (
                <>
                  <Shield className="h-4 w-4 mr-2" />
                  Start Build
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Build Logs */}
        {logs.length > 0 && (
          <div className="space-y-2">
            <Label>Build Progress</Label>
            <ScrollArea className="h-[300px] border rounded-lg p-3 bg-black text-green-400 font-mono text-xs">
              {logs.map((log, i) => (
                <div key={i} className="whitespace-pre-wrap">{log}</div>
              ))}
            </ScrollArea>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function NyckelFunctionSyncPanel() {
  const { toast } = useToast();
  const [password, setPassword] = useState("");
  const [syncingBrandId, setSyncingBrandId] = useState<number | null>(null);

  const { data: syncStatus, refetch: refetchSync } = useQuery<{
    totalBrands: number;
    synced: number;
    unsynced: number;
    totalLabels: number;
    labelsSynced: number;
    brands: Array<{ id: number; name: string; nyckelFunctionId: string | null; synced: boolean }>;
  }>({
    queryKey: ["/api/nyckel/sync-status"],
    refetchInterval: 5000,
  });

  const { data: syncProgress } = useQuery<{
    running: boolean;
    progress: {
      phase: string;
      currentBrand: string;
      completed: number;
      total: number;
      log: string[];
      errors: number;
    } | null;
  }>({
    queryKey: ["/api/nyckel/sync-progress"],
    refetchInterval: 2000,
  });

  const syncBrandMutation = useMutation({
    mutationFn: async (brandId: number) => {
      setSyncingBrandId(brandId);
      const res = await fetch(`/api/nyckel/sync-brand/${brandId}`, { method: "POST" });
      if (!res.ok) throw new Error("Failed to sync brand");
      return res.json();
    },
    onSuccess: (data) => {
      toast({
        title: data.success ? "Brand Synced" : "Sync Failed",
        description: data.success
          ? `Function created with ${data.labelsCreated} labels`
          : data.error,
        variant: data.success ? "default" : "destructive",
      });
      refetchSync();
      setSyncingBrandId(null);
    },
    onError: (error: Error) => {
      toast({ title: "Sync Failed", description: error.message, variant: "destructive" });
      setSyncingBrandId(null);
    },
  });

  const syncAllMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/nyckel/sync-all", { method: "POST" });
      if (!res.ok) throw new Error("Failed to start sync");
      return res.json();
    },
    onSuccess: () => {
      toast({ title: "Bulk Sync Started", description: "Syncing all brands to Nyckel in background..." });
      refetchSync();
    },
    onError: (error: Error) => {
      toast({ title: "Sync Failed", description: error.message, variant: "destructive" });
    },
  });

  const handleSyncAll = () => {
    if (password !== "pass") {
      toast({ title: "Invalid Password", description: "Enter the correct password.", variant: "destructive" });
      return;
    }
    syncAllMutation.mutate();
  };

  const isBulkRunning = syncProgress?.running || false;
  const progress = syncProgress?.progress;
  const percentComplete = progress && progress.total > 0
    ? Math.round((progress.completed / progress.total) * 100)
    : 0;

  return (
    <Card className="mt-4 border-2 border-blue-500/20" data-testid="card-nyckel-function-sync">
      <CardHeader className="bg-blue-500/5">
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-blue-500" />
          Nyckel Per-Brand Functions (Real vs Fake)
        </CardTitle>
        <CardDescription>
          Creates a dedicated Nyckel classification function for each brand with "Real" and "Fake" labels.
          Each brand gets its own AI model that only classifies items for that brand.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 pt-4">
        {syncStatus && (
          <div className="grid grid-cols-4 gap-2 text-center text-sm">
            <div className="bg-muted/50 rounded-md p-2">
              <div className="font-bold">{syncStatus.totalBrands}</div>
              <div className="text-xs text-muted-foreground">Total Brands</div>
            </div>
            <div className="bg-muted/50 rounded-md p-2">
              <div className="font-bold text-green-600">{syncStatus.synced}</div>
              <div className="text-xs text-muted-foreground">Synced</div>
            </div>
            <div className="bg-muted/50 rounded-md p-2">
              <div className="font-bold text-amber-600">{syncStatus.unsynced}</div>
              <div className="text-xs text-muted-foreground">Not Synced</div>
            </div>
            <div className="bg-muted/50 rounded-md p-2">
              <div className="font-bold text-blue-600">{syncStatus.labelsSynced} / {syncStatus.totalLabels}</div>
              <div className="text-xs text-muted-foreground">Labels Synced</div>
            </div>
          </div>
        )}

        {isBulkRunning && progress && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">{progress.phase}</span>
              <span className="text-sm text-muted-foreground">
                {progress.completed} / {progress.total} ({percentComplete}%)
              </span>
            </div>
            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 transition-all duration-300"
                style={{ width: `${percentComplete}%` }}
              />
            </div>
            {progress.currentBrand && (
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
                <span className="text-sm">Syncing: {progress.currentBrand}</span>
              </div>
            )}
          </div>
        )}

        {!isBulkRunning && (
          <div className="flex gap-2">
            <Input
              type="password"
              placeholder="Enter password 'pass' to sync all..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              data-testid="input-sync-password"
            />
            <Button
              onClick={handleSyncAll}
              disabled={!password || syncAllMutation.isPending}
              className="whitespace-nowrap"
              data-testid="button-sync-all-brands"
            >
              {syncAllMutation.isPending ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <RefreshCw className="h-4 w-4 mr-2" />
              )}
              Sync All Brands
            </Button>
          </div>
        )}

        {syncStatus && syncStatus.brands.length > 0 && (
          <div className="space-y-2">
            <Label className="text-sm font-medium">Brand Sync Status</Label>
            <ScrollArea className="h-[300px] border rounded-lg">
              <div className="p-2 space-y-1">
                {syncStatus.brands.map((brand) => (
                  <div
                    key={brand.id}
                    className="flex items-center justify-between gap-2 p-2 rounded-md bg-muted/30"
                    data-testid={`brand-sync-row-${brand.id}`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {brand.synced ? (
                        <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                      ) : (
                        <XCircle className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                      )}
                      <span className="text-sm truncate">{brand.name}</span>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {brand.nyckelFunctionId && (
                        <Badge variant="outline" className="text-xs font-mono">
                          {brand.nyckelFunctionId.substring(0, 12)}...
                        </Badge>
                      )}
                      <Button
                        size="sm"
                        variant={brand.synced ? "outline" : "default"}
                        onClick={() => syncBrandMutation.mutate(brand.id)}
                        disabled={syncingBrandId === brand.id || isBulkRunning}
                        data-testid={`button-sync-brand-${brand.id}`}
                      >
                        {syncingBrandId === brand.id ? (
                          <Loader2 className="h-3 w-3 animate-spin" />
                        ) : (
                          <RefreshCw className="h-3 w-3" />
                        )}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        )}

        {progress && progress.log.length > 0 && (
          <div className="space-y-2">
            <Label>Sync Log</Label>
            <ScrollArea className="h-[200px] border rounded-lg p-3 bg-black text-blue-400 font-mono text-xs">
              {progress.log.slice(-50).map((log, i) => (
                <div key={i} className="whitespace-pre-wrap">{log}</div>
              ))}
            </ScrollArea>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Nyckel Backfill Panel - sync existing data to Nyckel
function NyckelBackfillPanel() {
  const { toast } = useToast();
  const [password, setPassword] = useState("");
  
  const { data: backfillStatus, refetch: refetchStatus } = useQuery<{
    isRunning: boolean;
    progress: {
      phase: string;
      total: number;
      completed: number;
      currentItem: string;
      log: string[];
      imagesAdded: number;
      errors: number;
    } | null;
  }>({
    queryKey: ["/api/admin/brand-builder/backfill-status"],
    refetchInterval: 3000,
  });

  const startMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/admin/brand-builder/start-backfill", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to start backfill");
      }
      return res.json();
    },
    onSuccess: (data) => {
      toast({
        title: data.success ? "Backfill Started" : "Already Running",
        description: data.message,
      });
      refetchStatus();
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to Start",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleStart = () => {
    if (password !== "pass") {
      toast({
        title: "Invalid Password",
        description: "Please enter the correct admin password.",
        variant: "destructive",
      });
      return;
    }
    startMutation.mutate();
  };

  const progress = backfillStatus?.progress;
  const isRunning = backfillStatus?.isRunning || false;
  const percentComplete = progress && progress.total > 0 
    ? Math.round((progress.completed / progress.total) * 100) 
    : 0;

  return (
    <Card className="mt-4 border-2 border-orange-500/20" data-testid="card-nyckel-backfill">
      <CardHeader className="bg-orange-500/5">
        <CardTitle className="flex items-center gap-2">
          <RefreshCw className="h-5 w-5 text-orange-500" />
          Nyckel Backfill - Sync to AI
        </CardTitle>
        <CardDescription>
          Syncs existing labels and images to Nyckel AI. Creates labels in Nyckel and uploads all training images.
          Run this after collecting images to train the AI model.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 pt-4">
        {isRunning && progress && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">{progress.phase}</span>
              <span className="text-sm text-muted-foreground">
                {progress.completed} / {progress.total} ({percentComplete}%)
              </span>
            </div>
            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-orange-500 transition-all duration-300"
                style={{ width: `${percentComplete}%` }}
              />
            </div>
            <div className="grid grid-cols-2 gap-2 text-center text-sm">
              <div className="bg-muted/50 rounded p-2">
                <div className="font-bold text-green-600">{progress.imagesAdded}</div>
                <div className="text-xs text-muted-foreground">Images Synced</div>
              </div>
              <div className="bg-muted/50 rounded p-2">
                <div className="font-bold text-red-600">{progress.errors}</div>
                <div className="text-xs text-muted-foreground">Errors</div>
              </div>
            </div>
          </div>
        )}

        {!isRunning && (
          <div className="flex gap-2">
            <Input
              type="password"
              placeholder="Enter password 'pass' to sync..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              data-testid="input-backfill-password"
            />
            <Button
              onClick={handleStart}
              disabled={!password || startMutation.isPending}
              className="whitespace-nowrap bg-orange-500 hover:bg-orange-600"
              data-testid="button-start-backfill"
            >
              {startMutation.isPending ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <RefreshCw className="h-4 w-4 mr-2" />
              )}
              Sync to Nyckel
            </Button>
          </div>
        )}

        {isRunning && (
          <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg p-3 flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin text-orange-600" />
            <span className="text-sm text-orange-700">
              Syncing to Nyckel in background...
            </span>
          </div>
        )}

        {progress && progress.log.length > 0 && (
          <div className="space-y-2">
            <Label>Sync Progress Log</Label>
            <ScrollArea className="h-[200px] border rounded-lg p-3 bg-black text-orange-400 font-mono text-xs">
              {progress.log.slice(-50).map((log, i) => (
                <div key={i} className="whitespace-pre-wrap">{log}</div>
              ))}
            </ScrollArea>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Full Automation Panel - one-click to process all labels
function FullAutomationPanel() {
  const { toast } = useToast();
  const [password, setPassword] = useState("");
  
  const { data: automationStatus, refetch: refetchStatus } = useQuery<{
    isRunning: boolean;
    progress: {
      phase: string;
      total: number;
      completed: number;
      currentItem: string;
      log: string[];
      imagesAdded: number;
      errors: number;
    } | null;
  }>({
    queryKey: ["/api/admin/brand-builder/automation-status"],
    refetchInterval: 3000, // Poll every 3 seconds
  });

  const startMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/admin/brand-builder/start-automation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to start automation");
      }
      return res.json();
    },
    onSuccess: (data) => {
      toast({
        title: data.success ? "Automation Started" : "Already Running",
        description: data.message,
      });
      refetchStatus();
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to Start",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleStart = () => {
    if (password !== "pass") {
      toast({
        title: "Invalid Password",
        description: "Please enter the correct admin password.",
        variant: "destructive",
      });
      return;
    }
    startMutation.mutate();
  };

  const progress = automationStatus?.progress;
  const isRunning = automationStatus?.isRunning || false;
  const percentComplete = progress && progress.total > 0 
    ? Math.round((progress.completed / progress.total) * 100) 
    : 0;

  return (
    <Card className="mt-4 border-2 border-primary/20" data-testid="card-full-automation">
      <CardHeader className="bg-primary/5">
        <CardTitle className="flex items-center gap-2">
          <Zap className="h-5 w-5 text-primary" />
          Full Automation - 25 Images Per Label
        </CardTitle>
        <CardDescription>
          One-click to process ALL labels automatically. Fetches 25 images per label with 2.5s delay between requests.
          Just start it and let it run - no buttons to click!
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 pt-4">
        {/* Status */}
        {isRunning && progress && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Progress</span>
              <span className="text-sm text-muted-foreground">
                {progress.completed} / {progress.total} labels ({percentComplete}%)
              </span>
            </div>
            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${percentComplete}%` }}
              />
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-sm">
              <div className="bg-muted/50 rounded p-2">
                <div className="font-bold text-green-600">{progress.imagesAdded}</div>
                <div className="text-xs text-muted-foreground">Images Added</div>
              </div>
              <div className="bg-muted/50 rounded p-2">
                <div className="font-bold text-red-600">{progress.errors}</div>
                <div className="text-xs text-muted-foreground">Errors</div>
              </div>
              <div className="bg-muted/50 rounded p-2">
                <div className="font-bold">{progress.phase}</div>
                <div className="text-xs text-muted-foreground">Phase</div>
              </div>
            </div>
            {progress.currentItem && (
              <div className="text-sm text-muted-foreground">
                Currently processing: <span className="font-medium">{progress.currentItem}</span>
              </div>
            )}
          </div>
        )}

        {!isRunning && (
          <div className="flex gap-2">
            <Input
              type="password"
              placeholder="Enter password 'pass' to start..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              data-testid="input-automation-password"
            />
            <Button
              onClick={handleStart}
              disabled={!password || startMutation.isPending}
              className="whitespace-nowrap"
              data-testid="button-start-automation"
            >
              {startMutation.isPending ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Zap className="h-4 w-4 mr-2" />
              )}
              Start Full Automation
            </Button>
          </div>
        )}

        {isRunning && (
          <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin text-green-600" />
            <span className="text-sm text-green-700">
              Automation is running in the background. You can close this page - it will continue.
            </span>
          </div>
        )}

        {/* Logs */}
        {progress && progress.log.length > 0 && (
          <div className="space-y-2">
            <Label>Live Progress Log</Label>
            <ScrollArea className="h-[200px] border rounded-lg p-3 bg-black text-green-400 font-mono text-xs">
              {progress.log.slice(-50).map((log, i) => (
                <div key={i} className="whitespace-pre-wrap">{log}</div>
              ))}
            </ScrollArea>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Image Population Component (uses SERP API to fetch images)
function ImagePopulationPanel() {
  const { toast } = useToast();
  const [password, setPassword] = useState("");
  const [isPopulating, setIsPopulating] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [delayMs, setDelayMs] = useState(2000);
  const [imagesPerLabel, setImagesPerLabel] = useState(3);
  const [maxLabels, setMaxLabels] = useState(0);
  
  const { data: imageStatus, refetch: refetchStatus } = useQuery<{
    total: number;
    needImages: number;
    haveImages: number;
  }>({
    queryKey: ["/api/admin/brand-builder/image-status"],
  });

  const populateMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/admin/brand-builder/populate-images", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, delayMs, imagesPerLabel, maxLabels }),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to populate images");
      }
      return res.json();
    },
    onSuccess: (data) => {
      setLogs(data.logs || []);
      toast({
        title: "Images Populated",
        description: `Processed ${data.labelsProcessed} labels, added ${data.imagesAdded} images. Errors: ${data.errors}`,
      });
      refetchStatus();
      setIsPopulating(false);
    },
    onError: (error: Error) => {
      toast({
        title: "Population Failed",
        description: error.message,
        variant: "destructive",
      });
      setIsPopulating(false);
    },
  });

  const handlePopulate = () => {
    if (password !== "pass") {
      toast({
        title: "Invalid Password",
        description: "Please enter the correct admin password.",
        variant: "destructive",
      });
      return;
    }
    setIsPopulating(true);
    setLogs([]);
    populateMutation.mutate();
  };

  const estimatedTime = imageStatus 
    ? Math.round((imageStatus.needImages * (delayMs + 1000)) / 60000) 
    : 0;

  return (
    <Card className="mt-4" data-testid="card-image-population">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ImageIcon className="h-5 w-5" />
          SERP API Image Population
        </CardTitle>
        <CardDescription>
          Fetch authentic product images from Google Images via SERP API and add them to real labels.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Image Stats */}
        {imageStatus && (
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-muted/50 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold">{imageStatus.total}</div>
              <div className="text-sm text-muted-foreground">Total Real Labels</div>
            </div>
            <div className="bg-green-500/10 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-green-600">{imageStatus.haveImages}</div>
              <div className="text-sm text-muted-foreground">Have Images</div>
            </div>
            <div className="bg-orange-500/10 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-orange-600">{imageStatus.needImages}</div>
              <div className="text-sm text-muted-foreground">Need Images</div>
            </div>
          </div>
        )}

        {/* Configuration */}
        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="delay-ms">Delay (ms)</Label>
            <Input
              id="delay-ms"
              type="number"
              value={delayMs}
              onChange={(e) => setDelayMs(Number(e.target.value))}
              min={1000}
              step={500}
              disabled={isPopulating}
              data-testid="input-delay-ms"
            />
            <p className="text-xs text-muted-foreground">Between API calls</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="images-per-label">Images/Label</Label>
            <Input
              id="images-per-label"
              type="number"
              value={imagesPerLabel}
              onChange={(e) => setImagesPerLabel(Number(e.target.value))}
              min={1}
              max={10}
              disabled={isPopulating}
              data-testid="input-images-per-label"
            />
            <p className="text-xs text-muted-foreground">1-10 images each</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="max-labels">Max Labels</Label>
            <Input
              id="max-labels"
              type="number"
              value={maxLabels}
              onChange={(e) => setMaxLabels(Number(e.target.value))}
              min={0}
              disabled={isPopulating}
              data-testid="input-max-labels"
            />
            <p className="text-xs text-muted-foreground">0 = all labels</p>
          </div>
        </div>

        {imageStatus && imageStatus.needImages > 0 && (
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
            <p className="text-sm">
              <strong>Estimated time:</strong> ~{estimatedTime} minutes for {maxLabels || imageStatus.needImages} labels
              {maxLabels > 0 && maxLabels < imageStatus.needImages && (
                <span className="text-muted-foreground"> (limited from {imageStatus.needImages})</span>
              )}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Each request: {delayMs}ms delay + ~1s API call. SERP API credits will be used.
            </p>
          </div>
        )}

        <Separator />

        {/* Execute Section */}
        <div className="space-y-3">
          <Label htmlFor="image-password">Admin Password</Label>
          <div className="flex gap-2">
            <Input
              id="image-password"
              type="password"
              placeholder="Enter admin password..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isPopulating}
              data-testid="input-image-password"
            />
            <Button
              onClick={handlePopulate}
              disabled={isPopulating || !password || (imageStatus?.needImages === 0)}
              data-testid="button-start-images"
            >
              {isPopulating ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Fetching...
                </>
              ) : (
                <>
                  <Download className="h-4 w-4 mr-2" />
                  Fetch Images
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Logs */}
        {logs.length > 0 && (
          <div className="space-y-2">
            <Label>Image Fetch Progress</Label>
            <ScrollArea className="h-[300px] border rounded-lg p-3 bg-black text-green-400 font-mono text-xs">
              {logs.map((log, i) => (
                <div key={i} className="whitespace-pre-wrap">{log}</div>
              ))}
            </ScrollArea>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
