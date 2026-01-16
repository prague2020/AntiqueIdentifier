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
  BookOpen,
  Building2,
  Check,
  XCircle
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
  const [splitLeftPreview, setSplitLeftPreview] = useState<string | null>(null);
  const [splitRightPreview, setSplitRightPreview] = useState<string | null>(null);
  const [splitRealLabelId, setSplitRealLabelId] = useState<string>("");
  const [splitFakeLabelId, setSplitFakeLabelId] = useState<string>("");
  const [isUploadingSplit, setIsUploadingSplit] = useState(false);
  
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
    mutationFn: async ({ name, brandId, isAuthentic }: { name: string; brandId: number; isAuthentic: boolean }) => {
      const nyckelName = `${selectedBrand?.name} - ${isAuthentic ? 'Real' : 'Fake'} ${name}`;
      return await apiRequest('POST', '/api/brand-labels', { 
        name: nyckelName, 
        brandId, 
        isAuthentic,
        category: name 
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/brand-labels'] });
      setNewLabelName("");
      toast({ title: "Label Created", description: "New product label has been created." });
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message || "Failed to create label", variant: "destructive" });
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
        const halfWidth = img.width / 2;
        
        const leftCanvas = document.createElement('canvas');
        leftCanvas.width = halfWidth;
        leftCanvas.height = img.height;
        const leftCtx = leftCanvas.getContext('2d');
        leftCtx?.drawImage(img, 0, 0, halfWidth, img.height, 0, 0, halfWidth, img.height);
        
        const rightCanvas = document.createElement('canvas');
        rightCanvas.width = halfWidth;
        rightCanvas.height = img.height;
        const rightCtx = rightCanvas.getContext('2d');
        rightCtx?.drawImage(img, halfWidth, 0, halfWidth, img.height, 0, 0, halfWidth, img.height);
        
        setSplitImagePreview(reader.result as string);
        setSplitLeftPreview(leftCanvas.toDataURL('image/jpeg', 0.9));
        setSplitRightPreview(rightCanvas.toDataURL('image/jpeg', 0.9));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleUploadSplitImages = async () => {
    if (!splitLeftPreview || !splitRightPreview || !splitRealLabelId || !splitFakeLabelId) {
      toast({ title: "Error", description: "Please select labels for both real and fake images", variant: "destructive" });
      return;
    }

    setIsUploadingSplit(true);
    try {
      await addSampleMutation.mutateAsync({ labelId: parseInt(splitRealLabelId), imageUrl: splitLeftPreview });
      await addSampleMutation.mutateAsync({ labelId: parseInt(splitFakeLabelId), imageUrl: splitRightPreview });
      
      setSplitImagePreview(null);
      setSplitLeftPreview(null);
      setSplitRightPreview(null);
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
                      <Input
                        placeholder="e.g., Speedy 25, Neverfull MM"
                        value={newLabelName}
                        onChange={(e) => setNewLabelName(e.target.value)}
                        data-testid="input-new-label"
                      />
                      <div className="flex gap-2">
                        <Select value={newLabelIsAuthentic ? "real" : "fake"} onValueChange={(v) => setNewLabelIsAuthentic(v === "real")}>
                          <SelectTrigger data-testid="select-authentic">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="real">
                              <span className="flex items-center gap-2">
                                <Check className="h-4 w-4 text-green-500" />
                                Real (Authentic)
                              </span>
                            </SelectItem>
                            <SelectItem value="fake">
                              <span className="flex items-center gap-2">
                                <XCircle className="h-4 w-4 text-red-500" />
                                Fake (Counterfeit)
                              </span>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                        <Button 
                          onClick={() => {
                            if (newLabelName.trim() && selectedBrand) {
                              createLabelMutation.mutate({ 
                                name: newLabelName.trim(), 
                                brandId: selectedBrand.id, 
                                isAuthentic: newLabelIsAuthentic 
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
                        <Badge variant="outline" className="text-xs">Real Left | Fake Right</Badge>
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
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <p className="text-xs font-medium text-green-600 flex items-center gap-1">
                                <ArrowLeft className="h-3 w-3" /> Left = REAL
                              </p>
                              <img src={splitLeftPreview!} alt="Real" className="w-full rounded border-2 border-green-500" />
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
                              <p className="text-xs font-medium text-red-600 flex items-center gap-1">
                                Right = FAKE <ArrowRight className="h-3 w-3" />
                              </p>
                              <img src={splitRightPreview!} alt="Fake" className="w-full rounded border-2 border-red-500" />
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
                                  <SelectItem value="" disabled>-- Select Label --</SelectItem>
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
      </div>
    </>
  );
}
