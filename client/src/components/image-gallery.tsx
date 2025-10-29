import { useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface ImageGalleryProps {
  images: string[];
  alt?: string;
}

export function ImageGallery({ images, alt = "Item image" }: ImageGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);

  const imageList = images.filter(Boolean);

  if (imageList.length === 0) {
    return (
      <div className="w-full aspect-square bg-muted rounded-md flex items-center justify-center">
        <span className="text-muted-foreground">No image available</span>
      </div>
    );
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? imageList.length - 1 : prev - 1));
    setZoomLevel(1);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === imageList.length - 1 ? 0 : prev + 1));
    setZoomLevel(1);
  };

  const handleZoomClick = () => {
    setIsZoomed(true);
  };

  const handleZoomClose = () => {
    setIsZoomed(false);
    setZoomLevel(1);
  };

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(prev + 0.5, 3));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(prev - 0.5, 1));
  };

  return (
    <div className="space-y-3">
      {/* Main Image */}
      <div className="relative aspect-square bg-muted rounded-md overflow-hidden group">
        <img
          src={imageList[currentIndex]}
          alt={`${alt} ${currentIndex + 1}`}
          className="w-full h-full object-contain"
          data-testid="image-main"
        />
        
        {/* Zoom Button Overlay */}
        <button
          onClick={handleZoomClick}
          className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm p-2 rounded-md opacity-0 group-hover:opacity-100 transition-opacity hover-elevate"
          data-testid="button-zoom"
        >
          <ZoomIn className="h-5 w-5" />
        </button>

        {/* Navigation Arrows - only show if multiple images */}
        {imageList.length > 1 && (
          <>
            <button
              onClick={goToPrevious}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm p-2 rounded-md opacity-0 group-hover:opacity-100 transition-opacity hover-elevate"
              data-testid="button-prev-image"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm p-2 rounded-md opacity-0 group-hover:opacity-100 transition-opacity hover-elevate"
              data-testid="button-next-image"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}

        {/* Image Counter */}
        {imageList.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-md text-sm" data-testid="text-image-counter">
            {currentIndex + 1} / {imageList.length}
          </div>
        )}
      </div>

      {/* Thumbnail Strip - only show if multiple images */}
      {imageList.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2" data-testid="gallery-thumbnails">
          {imageList.map((image, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`flex-shrink-0 w-20 h-20 rounded-md overflow-hidden border-2 transition-all hover-elevate ${
                index === currentIndex
                  ? 'border-primary'
                  : 'border-border'
              }`}
              data-testid={`thumbnail-${index}`}
            >
              <img
                src={image}
                alt={`Thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Zoom Dialog */}
      <Dialog open={isZoomed} onOpenChange={setIsZoomed}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 overflow-hidden">
          <div className="relative w-full h-[90vh] bg-background">
            {/* Close Button */}
            <button
              onClick={handleZoomClose}
              className="absolute top-4 right-4 z-10 bg-background/80 backdrop-blur-sm p-2 rounded-md hover-elevate"
              data-testid="button-close-zoom"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Zoom Controls */}
            <div className="absolute top-4 left-4 z-10 flex gap-2">
              <Button
                onClick={handleZoomOut}
                disabled={zoomLevel <= 1}
                size="sm"
                variant="secondary"
                data-testid="button-zoom-out"
              >
                -
              </Button>
              <div className="bg-background/80 backdrop-blur-sm px-3 py-1 rounded-md text-sm flex items-center" data-testid="text-zoom-level">
                {Math.round(zoomLevel * 100)}%
              </div>
              <Button
                onClick={handleZoomIn}
                disabled={zoomLevel >= 3}
                size="sm"
                variant="secondary"
                data-testid="button-zoom-in"
              >
                +
              </Button>
            </div>

            {/* Navigation in Zoom */}
            {imageList.length > 1 && (
              <>
                <button
                  onClick={goToPrevious}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm p-3 rounded-md hover-elevate"
                  data-testid="button-prev-zoom"
                >
                  <ChevronLeft className="h-8 w-8" />
                </button>
                <button
                  onClick={goToNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm p-3 rounded-md hover-elevate"
                  data-testid="button-next-zoom"
                >
                  <ChevronRight className="h-8 w-8" />
                </button>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 bg-background/80 backdrop-blur-sm px-4 py-2 rounded-md text-sm" data-testid="text-zoom-counter">
                  {currentIndex + 1} / {imageList.length}
                </div>
              </>
            )}

            {/* Zoomed Image */}
            <div className="w-full h-full overflow-auto flex items-center justify-center p-8">
              <img
                src={imageList[currentIndex]}
                alt={`${alt} ${currentIndex + 1} (zoomed)`}
                className="object-contain transition-transform duration-200"
                style={{ transform: `scale(${zoomLevel})` }}
                data-testid="image-zoomed"
              />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
