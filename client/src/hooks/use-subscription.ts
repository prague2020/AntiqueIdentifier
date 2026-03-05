import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";

interface SubscriptionStatus {
  tier: string;
  hasBasic: boolean;
  hasAuth: boolean;
  expiresAt: string | null;
}

export function useSubscription() {
  const { isAuthenticated } = useAuth();

  const { data, isLoading } = useQuery<SubscriptionStatus>({
    queryKey: ['/api/user/subscription'],
    enabled: isAuthenticated,
    staleTime: 60000,
  });

  return {
    tier: data?.tier ?? 'none',
    hasBasic: data?.hasBasic ?? false,
    hasAuth: data?.hasAuth ?? false,
    expiresAt: data?.expiresAt ?? null,
    isLoading: isAuthenticated ? isLoading : false,
  };
}
