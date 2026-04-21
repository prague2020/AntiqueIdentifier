import { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Camera, Upload, X, Loader2, ShieldCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

interface PhotoUploadProps {
  onPhotoSelected: (file: File) => void;
  isAnalyzing: boolean;
}

export function PhotoUpload({ onPhotoSelected, isAnalyzing }: PhotoUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileSelect = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid file type",
        description: "Please select an image file",
        variant: "destructive",
      });
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
    onPhotoSelected(file);
  }, [onPhotoSelected, toast]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  }, [handleFileSelect]);

  const handleFileInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  }, [handleFileSelect]);

  const clearPhoto = useCallback(() => {
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  }, []);

  return (
    <div className="w-full">
      <Card>
        <CardContent className="p-6">
          {!preview ? (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`
                border-2 border-dashed rounded-lg p-8 sm:p-12 text-center transition-colors
                ${isDragging ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'}
              `}
            >
              <div className="flex flex-col items-center gap-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Upload className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Upload an Antique Photo
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Drag and drop or click to select a photo
                  </p>
                </div>
                <div className="flex flex-col gap-3 w-full max-w-xs">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileInputChange}
                    className="hidden"
                    data-testid="input-file-upload"
                  />
                  <Button
                    onClick={() => fileInputRef.current?.click()}
                    variant="default"
                    size="lg"
                    className="w-full py-6 text-base"
                    data-testid="button-choose-file"
                  >
                    <Upload className="h-6 w-6 mr-3" />
                    Choose File
                  </Button>
                  <input
                    ref={cameraInputRef}
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={handleFileInputChange}
                    className="hidden"
                    data-testid="input-camera-capture"
                  />
                  <Button
                    onClick={() => cameraInputRef.current?.click()}
                    variant="outline"
                    size="lg"
                    className="w-full py-6 text-base"
                    data-testid="button-take-photo"
                  >
                    <Camera className="h-6 w-6 mr-3" />
                    Take Photo
                  </Button>
                </div>

                {/* Apple-required data-use disclosure */}
                <div className="flex items-start gap-2 mt-1 text-xs text-muted-foreground text-left max-w-xs" data-testid="text-privacy-notice">
                  <ShieldCheck className="h-3.5 w-3.5 mt-0.5 shrink-0 text-muted-foreground" />
                  <span>
                    Your photo may be sent to AI third-party services for identification. Those services do not store your images. Metti Art may retain anonymized data to improve accuracy.{" "}
                    <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-foreground transition-colors">
                      Privacy Policy
                    </Link>
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-full object-contain"
                  data-testid="img-preview"
                />
                {!isAnalyzing && (
                  <button
                    onClick={clearPhoto}
                    className="absolute top-2 right-2 h-8 w-8 rounded-full bg-background/90 hover-elevate active-elevate-2 flex items-center justify-center border border-border"
                    data-testid="button-clear-photo"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              {isAnalyzing && (
                <div className="flex items-center justify-center gap-2 text-muted-foreground py-4">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Analyzing antique...</span>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
