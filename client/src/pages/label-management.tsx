import { useState, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { AppHeader } from "@/components/app-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Shield, 
  Loader2, 
  Plus, 
  Trash2, 
  Upload, 
  Image as ImageIcon,
  Tag,
  Pencil,
  X,
  CheckCircle,
  Lock,
  RefreshCw,
  Scissors,
  ArrowLeft,
  ArrowRight
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";

const ADMIN_PASSWORD = "Metti";
const STORAGE_KEY = "label_management_access";

type BrandLabel = {
  id: number;
  name: string;
  nyckelLabelId: string | null;
  category: string | null;
  createdAt: string;
  sampleCount: number;
};

type TrainingSample = {
  id: number;
  labelId: number;
  imageUrl: string;
  nyckelSampleId: string | null;
  uploadedBy: string | null;
  createdAt: string;
};

export default function LabelManagement() {
  const { toast } = useToast();
  
  const [isAuthorized, setIsAuthorized] = useState(() => {
    return sessionStorage.getItem(STORAGE_KEY) === "true";
  });
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");
  
  const [newLabelName, setNewLabelName] = useState("");
  const [newLabelCategory, setNewLabelCategory] = useState("");
  const [selectedLabel, setSelectedLabel] = useState<BrandLabel | null>(null);
  const [editingLabel, setEditingLabel] = useState<BrandLabel | null>(null);
  const [editName, setEditName] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [labelToDelete, setLabelToDelete] = useState<BrandLabel | null>(null);
  const [uploadLabelId, setUploadLabelId] = useState<string>("");
  
  // Split image state
  const [splitImagePreview, setSplitImagePreview] = useState<string | null>(null);
  const [splitLeftPreview, setSplitLeftPreview] = useState<string | null>(null);
  const [splitRightPreview, setSplitRightPreview] = useState<string | null>(null);
  const [splitRealLabelId, setSplitRealLabelId] = useState<string>("");
  const [splitFakeLabelId, setSplitFakeLabelId] = useState<string>("");
  const [isSplitting, setIsSplitting] = useState(false);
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

  const { data: labels, isLoading: isLoadingLabels } = useQuery<BrandLabel[]>({
    queryKey: ['/api/brand-labels'],
    enabled: isAuthorized,
  });

  const { data: samples, isLoading: isLoadingSamples } = useQuery<TrainingSample[]>({
    queryKey: ['/api/brand-labels', selectedLabel?.id, 'samples'],
    queryFn: async () => {
      const response = await fetch(`/api/brand-labels/${selectedLabel?.id}/samples`);
      if (!response.ok) throw new Error('Failed to fetch samples');
      return response.json();
    },
    enabled: isAuthorized && !!selectedLabel,
  });

  const createLabelMutation = useMutation({
    mutationFn: async ({ name, category }: { name: string; category?: string }) => {
      return await apiRequest('POST', '/api/brand-labels', { name, category });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/brand-labels'] });
      setNewLabelName("");
      setNewLabelCategory("");
      toast({
        title: "Label Created",
        description: "New brand label has been created and synced with Nyckel.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create label",
        variant: "destructive",
      });
    },
  });

  const updateLabelMutation = useMutation({
    mutationFn: async ({ id, name, category }: { id: number; name: string; category?: string }) => {
      return await apiRequest('PATCH', `/api/brand-labels/${id}`, { name, category });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/brand-labels'] });
      setEditingLabel(null);
      toast({
        title: "Label Updated",
        description: "Brand label has been updated.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update label",
        variant: "destructive",
      });
    },
  });

  const deleteLabelMutation = useMutation({
    mutationFn: async (labelId: number) => {
      return await apiRequest('DELETE', `/api/brand-labels/${labelId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/brand-labels'] });
      if (selectedLabel && labelToDelete && selectedLabel.id === labelToDelete.id) {
        setSelectedLabel(null);
      }
      setShowDeleteDialog(false);
      setLabelToDelete(null);
      toast({
        title: "Label Deleted",
        description: "Brand label and all its samples have been deleted.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete label",
        variant: "destructive",
      });
    },
  });

  const uploadSampleMutation = useMutation({
    mutationFn: async ({ labelId, file }: { labelId: number; file: File }) => {
      const formData = new FormData();
      formData.append('image', file);
      
      const response = await fetch(`/api/brand-labels/${labelId}/samples`, {
        method: 'POST',
        body: formData,
        credentials: 'include',
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to upload image');
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/brand-labels'] });
      queryClient.invalidateQueries({ queryKey: ['/api/brand-labels', selectedLabel?.id, 'samples'] });
      setUploadLabelId("");
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      toast({
        title: "Image Uploaded",
        description: "Training sample has been uploaded and synced with Nyckel.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to upload image",
        variant: "destructive",
      });
    },
  });

  const deleteSampleMutation = useMutation({
    mutationFn: async (sampleId: number) => {
      return await apiRequest('DELETE', `/api/training-samples/${sampleId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/brand-labels'] });
      queryClient.invalidateQueries({ queryKey: ['/api/brand-labels', selectedLabel?.id, 'samples'] });
      toast({
        title: "Sample Deleted",
        description: "Training sample has been removed.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete sample",
        variant: "destructive",
      });
    },
  });

  const syncNyckelMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest('POST', '/api/brand-labels/sync-nyckel', {});
    },
    onSuccess: (data: any) => {
      queryClient.invalidateQueries({ queryKey: ['/api/brand-labels'] });
      toast({
        title: "Sync Complete",
        description: `Synced ${data.localLabels} local labels with ${data.nyckelLabels} Nyckel labels.`,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Sync Failed",
        description: error.message || "Failed to sync with Nyckel",
        variant: "destructive",
      });
    },
  });

  const handleCreateLabel = () => {
    if (!newLabelName.trim()) {
      toast({
        title: "Name Required",
        description: "Please enter a label name",
        variant: "destructive",
      });
      return;
    }
    createLabelMutation.mutate({ 
      name: newLabelName.trim(), 
      category: newLabelCategory.trim() || undefined 
    });
  };

  const handleUpdateLabel = () => {
    if (!editingLabel || !editName.trim()) {
      return;
    }
    updateLabelMutation.mutate({
      id: editingLabel.id,
      name: editName.trim(),
      category: editCategory.trim() || undefined,
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (!uploadLabelId) {
      toast({
        title: "Label Required",
        description: "Please select a label for this image",
        variant: "destructive",
      });
      return;
    }
    
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid File",
        description: "Please select an image file",
        variant: "destructive",
      });
      return;
    }
    
    uploadSampleMutation.mutate({ labelId: parseInt(uploadLabelId), file });
  };

  const startEdit = (label: BrandLabel) => {
    setEditingLabel(label);
    setEditName(label.name);
    setEditCategory(label.category || "");
  };

  const confirmDelete = (label: BrandLabel) => {
    setLabelToDelete(label);
    setShowDeleteDialog(true);
  };

  // Split image handlers
  const handleSplitFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid File",
        description: "Please select an image file",
        variant: "destructive",
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      setSplitImagePreview(dataUrl);
      setSplitLeftPreview(null);
      setSplitRightPreview(null);
    };
    reader.readAsDataURL(file);
  };

  const handleSplitImage = () => {
    if (!splitImagePreview) return;
    
    setIsSplitting(true);
    
    const img = new Image();
    img.onload = () => {
      const halfWidth = Math.floor(img.width / 2);
      
      // Create left half canvas (Real)
      const leftCanvas = document.createElement('canvas');
      leftCanvas.width = halfWidth;
      leftCanvas.height = img.height;
      const leftCtx = leftCanvas.getContext('2d');
      if (leftCtx) {
        leftCtx.drawImage(img, 0, 0, halfWidth, img.height, 0, 0, halfWidth, img.height);
        setSplitLeftPreview(leftCanvas.toDataURL('image/jpeg', 0.9));
      }
      
      // Create right half canvas (Fake)
      const rightCanvas = document.createElement('canvas');
      rightCanvas.width = img.width - halfWidth;
      rightCanvas.height = img.height;
      const rightCtx = rightCanvas.getContext('2d');
      if (rightCtx) {
        rightCtx.drawImage(img, halfWidth, 0, img.width - halfWidth, img.height, 0, 0, img.width - halfWidth, img.height);
        setSplitRightPreview(rightCanvas.toDataURL('image/jpeg', 0.9));
      }
      
      setIsSplitting(false);
      toast({
        title: "Image Split",
        description: "Image has been split into Real (left) and Fake (right) halves.",
      });
    };
    img.onerror = () => {
      setIsSplitting(false);
      toast({
        title: "Error",
        description: "Failed to process image",
        variant: "destructive",
      });
    };
    img.src = splitImagePreview;
  };

  const dataURLtoBlob = (dataURL: string): Blob => {
    const arr = dataURL.split(',');
    const mime = arr[0].match(/:(.*?);/)?.[1] || 'image/jpeg';
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new Blob([u8arr], { type: mime });
  };

  const handleUploadSplitImages = async () => {
    if (!splitLeftPreview || !splitRightPreview) {
      toast({
        title: "Split First",
        description: "Please split the image first",
        variant: "destructive",
      });
      return;
    }
    
    if (!splitRealLabelId || !splitFakeLabelId) {
      toast({
        title: "Labels Required",
        description: "Please select labels for both Real and Fake images",
        variant: "destructive",
      });
      return;
    }

    setIsUploadingSplit(true);
    
    try {
      // Upload Real (left) image
      const leftBlob = dataURLtoBlob(splitLeftPreview);
      const leftFormData = new FormData();
      leftFormData.append('image', leftBlob, 'real_image.jpg');
      
      const leftResponse = await fetch(`/api/brand-labels/${splitRealLabelId}/samples`, {
        method: 'POST',
        body: leftFormData,
        credentials: 'include',
      });
      
      if (!leftResponse.ok) {
        throw new Error('Failed to upload Real image');
      }
      
      // Upload Fake (right) image
      const rightBlob = dataURLtoBlob(splitRightPreview);
      const rightFormData = new FormData();
      rightFormData.append('image', rightBlob, 'fake_image.jpg');
      
      const rightResponse = await fetch(`/api/brand-labels/${splitFakeLabelId}/samples`, {
        method: 'POST',
        body: rightFormData,
        credentials: 'include',
      });
      
      if (!rightResponse.ok) {
        throw new Error('Failed to upload Fake image');
      }
      
      // Clear state and refresh
      queryClient.invalidateQueries({ queryKey: ['/api/brand-labels'] });
      setSplitImagePreview(null);
      setSplitLeftPreview(null);
      setSplitRightPreview(null);
      setSplitRealLabelId("");
      setSplitFakeLabelId("");
      if (splitFileInputRef.current) {
        splitFileInputRef.current.value = "";
      }
      
      toast({
        title: "Images Uploaded",
        description: "Both Real and Fake images have been uploaded successfully.",
      });
    } catch (error: any) {
      toast({
        title: "Upload Failed",
        description: error.message || "Failed to upload split images",
        variant: "destructive",
      });
    } finally {
      setIsUploadingSplit(false);
    }
  };

  const clearSplitState = () => {
    setSplitImagePreview(null);
    setSplitLeftPreview(null);
    setSplitRightPreview(null);
    setSplitRealLabelId("");
    setSplitFakeLabelId("");
    if (splitFileInputRef.current) {
      splitFileInputRef.current.value = "";
    }
  };

  if (!isAuthorized) {
    return (
      <>
        <AppHeader />
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
          <Card className="max-w-md w-full">
            <CardHeader className="text-center">
              <Lock className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle>Label Management</CardTitle>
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
                  <Shield className="h-4 w-4 mr-2" />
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
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Label Management</h1>
              <p className="text-muted-foreground">
                Manage brand labels for fake detection training
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => syncNyckelMutation.mutate()}
              disabled={syncNyckelMutation.isPending}
              data-testid="button-sync-nyckel"
            >
              {syncNyckelMutation.isPending ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <RefreshCw className="h-4 w-4 mr-2" />
              )}
              Sync with Nyckel
            </Button>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Labels List */}
            <Card className="lg:col-span-1">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <Tag className="h-5 w-5" />
                  Brand Labels
                </CardTitle>
                <CardDescription>
                  {labels?.length || 0} labels created
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Create New Label */}
                <div className="space-y-2">
                  <Input
                    placeholder="Label name (e.g., Louis Vuitton)"
                    value={newLabelName}
                    onChange={(e) => setNewLabelName(e.target.value)}
                    data-testid="input-new-label-name"
                  />
                  <Input
                    placeholder="Category (optional)"
                    value={newLabelCategory}
                    onChange={(e) => setNewLabelCategory(e.target.value)}
                    data-testid="input-new-label-category"
                  />
                  <Button
                    onClick={handleCreateLabel}
                    disabled={createLabelMutation.isPending || !newLabelName.trim()}
                    className="w-full"
                    data-testid="button-create-label"
                  >
                    {createLabelMutation.isPending ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <Plus className="h-4 w-4 mr-2" />
                    )}
                    Create Label
                  </Button>
                </div>

                {/* Labels List */}
                <ScrollArea className="h-[400px]">
                  {isLoadingLabels ? (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                    </div>
                  ) : labels && labels.length > 0 ? (
                    <div className="space-y-2">
                      {labels.map((label) => (
                        <div
                          key={label.id}
                          className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                            selectedLabel?.id === label.id
                              ? "bg-primary/10 border-primary"
                              : "hover:bg-muted/50"
                          }`}
                          onClick={() => setSelectedLabel(label)}
                          data-testid={`label-item-${label.id}`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex-1 min-w-0">
                              <div className="font-medium truncate">{label.name}</div>
                              {label.category && (
                                <div className="text-xs text-muted-foreground">{label.category}</div>
                              )}
                            </div>
                            <div className="flex items-center gap-2 ml-2">
                              <Badge variant="secondary" className="text-xs">
                                {label.sampleCount} images
                              </Badge>
                              {label.nyckelLabelId && (
                                <CheckCircle className="h-4 w-4 text-green-500" />
                              )}
                            </div>
                          </div>
                          <div className="flex gap-1 mt-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={(e) => {
                                e.stopPropagation();
                                startEdit(label);
                              }}
                              data-testid={`button-edit-label-${label.id}`}
                            >
                              <Pencil className="h-3 w-3" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={(e) => {
                                e.stopPropagation();
                                confirmDelete(label);
                              }}
                              data-testid={`button-delete-label-${label.id}`}
                            >
                              <Trash2 className="h-3 w-3 text-destructive" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <Tag className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No labels created yet</p>
                      <p className="text-sm">Create your first label above</p>
                    </div>
                  )}
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Upload Section */}
            <Card className="lg:col-span-1">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5" />
                  Upload Training Image
                </CardTitle>
                <CardDescription>
                  Add images to train the fake detection AI
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Select Label</Label>
                  <Select value={uploadLabelId} onValueChange={setUploadLabelId}>
                    <SelectTrigger data-testid="select-upload-label">
                      <SelectValue placeholder="Choose a label..." />
                    </SelectTrigger>
                    <SelectContent>
                      {labels?.map((label) => (
                        <SelectItem key={label.id} value={label.id.toString()}>
                          {label.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Upload Image</Label>
                  <div className="border-2 border-dashed rounded-lg p-6 text-center">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="file-upload"
                      data-testid="input-file-upload"
                    />
                    <label
                      htmlFor="file-upload"
                      className="cursor-pointer flex flex-col items-center"
                    >
                      {uploadSampleMutation.isPending ? (
                        <Loader2 className="h-12 w-12 text-muted-foreground animate-spin mb-2" />
                      ) : (
                        <ImageIcon className="h-12 w-12 text-muted-foreground mb-2" />
                      )}
                      <span className="text-sm text-muted-foreground">
                        {uploadSampleMutation.isPending
                          ? "Uploading..."
                          : "Click to upload or drag and drop"}
                      </span>
                      <span className="text-xs text-muted-foreground mt-1">
                        PNG, JPG up to 10MB
                      </span>
                    </label>
                  </div>
                </div>

                {!uploadLabelId && labels && labels.length > 0 && (
                  <p className="text-sm text-amber-600">
                    Please select a label before uploading
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Selected Label Samples */}
            <Card className="lg:col-span-1">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <ImageIcon className="h-5 w-5" />
                  {selectedLabel ? selectedLabel.name : "Select a Label"}
                </CardTitle>
                <CardDescription>
                  {selectedLabel
                    ? `${samples?.length || 0} training images`
                    : "Click a label to view its images"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {selectedLabel ? (
                  <ScrollArea className="h-[450px]">
                    {isLoadingSamples ? (
                      <div className="flex items-center justify-center py-8">
                        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                      </div>
                    ) : samples && samples.length > 0 ? (
                      <div className="grid grid-cols-2 gap-2">
                        {samples.map((sample) => (
                          <div
                            key={sample.id}
                            className="relative group rounded-lg overflow-hidden border"
                          >
                            <img
                              src={sample.imageUrl}
                              alt="Training sample"
                              className="w-full h-24 object-cover"
                            />
                            <Button
                              size="icon"
                              variant="destructive"
                              className="absolute top-1 right-1 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                              onClick={() => deleteSampleMutation.mutate(sample.id)}
                              disabled={deleteSampleMutation.isPending}
                              data-testid={`button-delete-sample-${sample.id}`}
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        <ImageIcon className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>No training images yet</p>
                        <p className="text-sm">Upload images using the panel above</p>
                      </div>
                    )}
                  </ScrollArea>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Tag className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Select a label from the list</p>
                    <p className="text-sm">to view its training images</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Split Image Tool */}
          <Card className="mt-6">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Scissors className="h-5 w-5" />
                Split Side-by-Side Image
              </CardTitle>
              <CardDescription>
                Upload comparison photos with Real on left, Fake on right. The tool will split them into separate training images.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                {/* Upload and Split Section */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Upload Side-by-Side Image</Label>
                    <div className="border-2 border-dashed rounded-lg p-6 text-center">
                      <input
                        ref={splitFileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleSplitFileSelect}
                        className="hidden"
                        id="split-file-upload"
                        data-testid="input-split-file-upload"
                      />
                      <label
                        htmlFor="split-file-upload"
                        className="cursor-pointer flex flex-col items-center"
                      >
                        <Scissors className="h-12 w-12 text-muted-foreground mb-2" />
                        <span className="text-sm text-muted-foreground">
                          Click to upload a side-by-side comparison image
                        </span>
                        <span className="text-xs text-muted-foreground mt-1">
                          Real on LEFT, Fake on RIGHT
                        </span>
                      </label>
                    </div>
                  </div>

                  {splitImagePreview && (
                    <div className="space-y-2">
                      <Label>Original Image</Label>
                      <div className="relative rounded-lg overflow-hidden border">
                        <img
                          src={splitImagePreview}
                          alt="Original side-by-side"
                          className="w-full h-auto max-h-48 object-contain"
                        />
                        <Button
                          size="icon"
                          variant="destructive"
                          className="absolute top-2 right-2 h-6 w-6"
                          onClick={clearSplitState}
                          data-testid="button-clear-split"
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                      <Button
                        onClick={handleSplitImage}
                        disabled={isSplitting || !!splitLeftPreview}
                        className="w-full"
                        data-testid="button-split-image"
                      >
                        {isSplitting ? (
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        ) : (
                          <Scissors className="h-4 w-4 mr-2" />
                        )}
                        Split Image
                      </Button>
                    </div>
                  )}
                </div>

                {/* Split Results Section */}
                <div className="space-y-4">
                  {splitLeftPreview && splitRightPreview ? (
                    <>
                      <div className="grid grid-cols-2 gap-4">
                        {/* Real (Left) Half */}
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <ArrowLeft className="h-4 w-4 text-green-500" />
                            <Label className="text-green-600 font-medium">Real (Left)</Label>
                          </div>
                          <div className="rounded-lg overflow-hidden border border-green-500">
                            <img
                              src={splitLeftPreview}
                              alt="Real (left half)"
                              className="w-full h-32 object-cover"
                            />
                          </div>
                          <Select value={splitRealLabelId} onValueChange={setSplitRealLabelId}>
                            <SelectTrigger data-testid="select-split-real-label">
                              <SelectValue placeholder="Select label for Real..." />
                            </SelectTrigger>
                            <SelectContent>
                              {labels?.map((label) => (
                                <SelectItem key={label.id} value={label.id.toString()}>
                                  {label.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        {/* Fake (Right) Half */}
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <ArrowRight className="h-4 w-4 text-red-500" />
                            <Label className="text-red-600 font-medium">Fake (Right)</Label>
                          </div>
                          <div className="rounded-lg overflow-hidden border border-red-500">
                            <img
                              src={splitRightPreview}
                              alt="Fake (right half)"
                              className="w-full h-32 object-cover"
                            />
                          </div>
                          <Select value={splitFakeLabelId} onValueChange={setSplitFakeLabelId}>
                            <SelectTrigger data-testid="select-split-fake-label">
                              <SelectValue placeholder="Select label for Fake..." />
                            </SelectTrigger>
                            <SelectContent>
                              {labels?.map((label) => (
                                <SelectItem key={label.id} value={label.id.toString()}>
                                  {label.name}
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
                        {isUploadingSplit ? (
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        ) : (
                          <Upload className="h-4 w-4 mr-2" />
                        )}
                        Upload Both Images
                      </Button>
                    </>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full py-8 text-muted-foreground">
                      <Scissors className="h-12 w-12 mb-4 opacity-50" />
                      <p className="text-center">Upload an image and click "Split" to see the results</p>
                      <p className="text-sm text-center mt-1">Each half will be saved with its own label</p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Edit Label Dialog */}
      <Dialog open={!!editingLabel} onOpenChange={() => setEditingLabel(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Label</DialogTitle>
            <DialogDescription>
              Update the label name and category
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Name</Label>
              <Input
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                placeholder="Label name"
                data-testid="input-edit-label-name"
              />
            </div>
            <div className="space-y-2">
              <Label>Category (optional)</Label>
              <Input
                value={editCategory}
                onChange={(e) => setEditCategory(e.target.value)}
                placeholder="Category"
                data-testid="input-edit-label-category"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingLabel(null)}>
              Cancel
            </Button>
            <Button
              onClick={handleUpdateLabel}
              disabled={updateLabelMutation.isPending || !editName.trim()}
              data-testid="button-save-label"
            >
              {updateLabelMutation.isPending ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : null}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Label</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "{labelToDelete?.name}"? This will also delete all {labelToDelete?.sampleCount || 0} training images associated with this label.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => labelToDelete && deleteLabelMutation.mutate(labelToDelete.id)}
              disabled={deleteLabelMutation.isPending}
              data-testid="button-confirm-delete"
            >
              {deleteLabelMutation.isPending ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Trash2 className="h-4 w-4 mr-2" />
              )}
              Delete Label
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
