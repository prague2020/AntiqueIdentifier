import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { useLocation } from "wouter";

interface WatchButtonProps {
  listingId: number;
  isWatched?: boolean;
  watchCount?: number;
  variant?: "default" | "ghost" | "outline";
  size?: "default" | "sm" | "lg" | "icon";
  showCount?: boolean;
}

export function WatchButton({
  listingId,
  isWatched = false,
  watchCount = 0,
  variant = "ghost",
  size = "icon",
  showCount = true,
}: WatchButtonProps) {
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();

  const addMutation = useMutation({
    mutationFn: () => apiRequest(`/api/watchlist/${listingId}`, 'POST', {}),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/watchlist'] });
      queryClient.invalidateQueries({ queryKey: ['/api/listings/search'] });
      queryClient.invalidateQueries({ queryKey: [`/api/listings/${listingId}/watchlist-status`] });
      toast({
        title: "Added to watchlist",
        description: "You can view your watchlist anytime",
      });
    },
    onError: () => {
      toast({
        title: "Failed to add to watchlist",
        description: "Please try again",
        variant: "destructive",
      });
    },
  });

  const removeMutation = useMutation({
    mutationFn: () => apiRequest(`/api/watchlist/${listingId}`, 'DELETE'),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/watchlist'] });
      queryClient.invalidateQueries({ queryKey: ['/api/listings/search'] });
      queryClient.invalidateQueries({ queryKey: [`/api/listings/${listingId}/watchlist-status`] });
      toast({
        title: "Removed from watchlist",
      });
    },
    onError: () => {
      toast({
        title: "Failed to remove from watchlist",
        description: "Please try again",
        variant: "destructive",
      });
    },
  });

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      toast({
        title: "Login required",
        description: "Please log in to add items to your watchlist",
      });
      setLocation('/api/login');
      return;
    }

    if (isWatched) {
      removeMutation.mutate();
    } else {
      addMutation.mutate();
    }
  };

  const isPending = addMutation.isPending || removeMutation.isPending;

  if (showCount && watchCount > 0) {
    return (
      <Button
        variant={variant}
        size="sm"
        onClick={handleToggle}
        disabled={isPending}
        data-testid={`button-watch-${listingId}`}
        className="gap-1"
      >
        <Heart
          className="h-4 w-4"
          fill={isWatched ? "currentColor" : "none"}
        />
        <span className="text-xs">{watchCount}</span>
      </Button>
    );
  }

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleToggle}
      disabled={isPending}
      data-testid={`button-watch-${listingId}`}
    >
      <Heart
        className="h-4 w-4"
        fill={isWatched ? "currentColor" : "none"}
      />
    </Button>
  );
}
