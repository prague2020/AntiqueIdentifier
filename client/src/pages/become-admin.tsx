import { useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { AppHeader } from "@/components/app-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Loader2, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { useState } from "react";

export default function BecomeAdmin() {
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [isAdmin, setIsAdmin] = useState(false);

  const becomeAdminMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest('POST', '/api/admin/create-first-admin');
      return await response.json();
    },
    onSuccess: () => {
      setIsAdmin(true);
      toast({
        title: "Success!",
        description: "You are now an admin. Redirecting to admin panel...",
      });
      setTimeout(() => {
        window.location.href = '/admin';
      }, 2000);
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to become admin. An admin may already exist.",
        variant: "destructive",
      });
    },
  });

  if (!isAuthenticated) {
    return (
      <>
        <AppHeader />
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
          <Card className="max-w-md">
            <CardHeader>
              <CardTitle>Authentication Required</CardTitle>
              <CardDescription>Please log in to become an admin.</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </>
    );
  }

  return (
    <>
      <AppHeader />
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-primary" />
              Become Admin
            </CardTitle>
            <CardDescription>
              Bootstrap the first admin user for this platform
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isAdmin ? (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                  <CheckCircle className="h-5 w-5" />
                  <p className="font-medium">You are now an admin!</p>
                </div>
                <p className="text-sm text-muted-foreground">
                  Redirecting to admin panel...
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="rounded-md border border-border bg-muted/30 p-4">
                  <p className="text-sm text-muted-foreground">
                    This will make you the first admin user on this platform. You'll have access to:
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1 mt-2">
                    <li>• Admin panel and settings</li>
                    <li>• Database seeding controls</li>
                    <li>• Commission rate configuration</li>
                    <li>• Platform management tools</li>
                  </ul>
                  <p className="text-sm text-muted-foreground mt-3">
                    Note: This only works if no admin users exist yet.
                  </p>
                </div>
                <Button
                  onClick={() => becomeAdminMutation.mutate()}
                  disabled={becomeAdminMutation.isPending}
                  className="w-full"
                  data-testid="button-become-admin"
                >
                  {becomeAdminMutation.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Shield className="h-4 w-4 mr-2" />
                      Become Admin
                    </>
                  )}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
