import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/use-auth";
import { useQuery, useMutation } from "@tanstack/react-query";
import { 
  Package, 
  User, 
  LogOut,
  LayoutDashboard,
  MessageSquare,
  Shield,
  CreditCard,
  Heart,
  Bell,
  Menu,
  Trash2
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useState } from "react";
import logoImage from "@assets/image_1777795172491.png";
import { LanguageSelector } from "@/components/language-selector";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export function AppHeader() {
  const { user, logoutMutation } = useAuth();
  const [, setLocation] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const { toast } = useToast();
  const isAuthenticated = !!user;
  const isNativeApp = !!(window as any).Capacitor?.isNative;
  const logoHref = isNativeApp ? "/identify" : "/";

  const deleteAccountMutation = useMutation({
    mutationFn: () => apiRequest('DELETE', '/api/user'),
    onSuccess: () => {
      toast({ title: 'Account deleted', description: 'Your account and all data have been permanently deleted.' });
      setLocation('/');
      window.location.reload();
    },
    onError: () => {
      toast({ title: 'Error', description: 'Failed to delete account. Please try again.', variant: 'destructive' });
    },
  });

  const { data: unreadMessagesCount = 0 } = useQuery<number>({
    queryKey: ['/api/messages/unread-count'],
    enabled: isAuthenticated,
    refetchInterval: 30000,
  });

  const { data: notificationData } = useQuery<{ count: number }>({
    queryKey: ['/api/notifications/unread-count'],
    enabled: isAuthenticated,
    refetchInterval: 30000,
  });

  const unreadNotificationCount = notificationData?.count || 0;

  const { data: adminCheck } = useQuery<{ isAdmin: boolean }>({
    queryKey: ['/api/admin/check'],
    enabled: isAuthenticated,
  });

  const handleLogin = () => {
    setLocation('/auth');
  };

  const handleLogout = async () => {
    await logoutMutation.mutateAsync();
    setLocation('/');
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
    <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
        {/* Logo - Always Visible */}
        <Link href={logoHref}>
          <div className="cursor-pointer hover-elevate rounded-md px-2 py-1 flex items-center gap-3">
            <img 
              src={logoImage}
              alt="Metti Art" 
              className="h-12 md:h-16 w-auto"
              data-testid="logo-image"
            />
            <span className="text-2xl md:text-3xl font-bold text-black dark:text-foreground">Metti Art</span>
          </div>
        </Link>

        {/* Desktop Navigation - Hidden on Mobile */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Language Selector */}
          <LanguageSelector />

          <Link href="/catalog">
            <Button variant="default" size="sm" data-testid="link-catalog">
              <Package className="h-4 w-4 mr-2" />
              Catalog
            </Button>
          </Link>

          <Link href="/auctions">
            <Button variant="default" size="sm" data-testid="link-auctions">
              <Package className="h-4 w-4 mr-2" />
              Auctions
            </Button>
          </Link>

          <Link href="/invest">
            <Button variant="default" size="sm" data-testid="link-invest">
              <Package className="h-4 w-4 mr-2" />
              Invest
            </Button>
          </Link>

          {isAuthenticated ? (
            <>
              <Link href="/inventory">
                <Button variant="ghost" size="sm" data-testid="link-inventory">
                  <Package className="h-4 w-4 mr-2" />
                  My Collection
                </Button>
              </Link>

              <Link href="/watchlist">
                <Button variant="ghost" size="sm" data-testid="link-watchlist">
                  <Heart className="h-4 w-4 mr-2" />
                  Watchlist
                </Button>
              </Link>

              <Link href="/messages">
                <Button variant="ghost" size="sm" data-testid="link-messages" className="relative">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Messages
                  {unreadMessagesCount > 0 && (
                    <Badge 
                      className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs"
                      data-testid="badge-unread-messages"
                    >
                      {unreadMessagesCount}
                    </Badge>
                  )}
                </Button>
              </Link>

              <Link href="/notifications">
                <Button variant="ghost" size="sm" data-testid="link-notifications" className="relative">
                  <Bell className="h-4 w-4 mr-2" />
                  Notifications
                  {unreadNotificationCount > 0 && (
                    <Badge 
                      className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs"
                      data-testid="badge-unread-notifications"
                    >
                      {unreadNotificationCount}
                    </Badge>
                  )}
                </Button>
              </Link>

              {user?.accountType === 'dealer' && (
                <Link href="/pos">
                  <Button variant="ghost" size="sm" data-testid="link-pos">
                    <CreditCard className="h-4 w-4 mr-2" />
                    POS
                  </Button>
                </Link>
              )}

              {adminCheck?.isAdmin && (
                <Link href="/admin">
                  <Button variant="ghost" size="sm" data-testid="link-admin">
                    <Shield className="h-4 w-4 mr-2" />
                    Admin
                  </Button>
                </Link>
              )}

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" data-testid="button-user-menu">
                    <User className="h-4 w-4 mr-2" />
                    {user?.firstName || 'Account'}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <Link href="/account">
                    <DropdownMenuItem data-testid="menu-account-settings">
                      <User className="h-4 w-4 mr-2" />
                      Account Settings
                    </DropdownMenuItem>
                  </Link>
                  <Link href="/seller/dashboard">
                    <DropdownMenuItem data-testid="menu-dashboard">
                      <LayoutDashboard className="h-4 w-4 mr-2" />
                      Seller Dashboard
                    </DropdownMenuItem>
                  </Link>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} data-testid="menu-logout">
                    <LogOut className="h-4 w-4 mr-2" />
                    Sign Out
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => setDeleteDialogOpen(true)}
                    className="text-destructive focus:text-destructive"
                    data-testid="menu-delete-account"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete Account
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <Button 
              onClick={handleLogin}
              variant="ghost"
              size="sm"
              data-testid="button-login"
            >
              <User className="h-4 w-4 mr-2" />
              Log In
            </Button>
          )}
        </div>

        {/* Mobile Hamburger Menu */}
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" className="p-3" data-testid="button-mobile-menu">
              <Menu className="!h-10 !w-10 text-muted-foreground" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72 flex flex-col">
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
            </SheetHeader>
            <div className="flex flex-col gap-4 mt-6 overflow-y-auto flex-1 pb-4">
              {/* Main Navigation */}
              <div className="flex flex-col gap-2">
                <Link href="/catalog">
                  <Button variant="outline" className="w-full justify-start" onClick={closeMobileMenu} data-testid="mobile-link-catalog">
                    <Package className="h-4 w-4 mr-2" />
                    Catalog
                  </Button>
                </Link>
                <Link href="/auctions">
                  <Button variant="outline" className="w-full justify-start" onClick={closeMobileMenu} data-testid="mobile-link-auctions">
                    <Package className="h-4 w-4 mr-2" />
                    Auctions
                  </Button>
                </Link>
                <Link href="/invest">
                  <Button variant="outline" className="w-full justify-start" onClick={closeMobileMenu} data-testid="mobile-link-invest">
                    <Package className="h-4 w-4 mr-2" />
                    Invest
                  </Button>
                </Link>
              </div>

              {/* Language Selector for Mobile */}
              <div className="border-t pt-4">
                <div className="px-2 py-1 text-sm font-medium text-muted-foreground mb-2">
                  Translate Page
                </div>
                <LanguageSelector />
              </div>

              {isAuthenticated ? (
                <>
                  <div className="border-t pt-4 flex flex-col gap-2">
                    <Link href="/inventory">
                      <Button variant="ghost" className="w-full justify-start" onClick={closeMobileMenu} data-testid="mobile-link-inventory">
                        <Package className="h-4 w-4 mr-2" />
                        My Collection
                      </Button>
                    </Link>

                    <Link href="/watchlist">
                      <Button variant="ghost" className="w-full justify-start" onClick={closeMobileMenu} data-testid="mobile-link-watchlist">
                        <Heart className="h-4 w-4 mr-2" />
                        Watchlist
                      </Button>
                    </Link>

                    <Link href="/messages">
                      <Button variant="ghost" className="w-full justify-start relative" onClick={closeMobileMenu} data-testid="mobile-link-messages">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Messages
                        {unreadMessagesCount > 0 && (
                          <Badge className="ml-auto" data-testid="mobile-badge-unread-messages">
                            {unreadMessagesCount}
                          </Badge>
                        )}
                      </Button>
                    </Link>

                    <Link href="/notifications">
                      <Button variant="ghost" className="w-full justify-start relative" onClick={closeMobileMenu} data-testid="mobile-link-notifications">
                        <Bell className="h-4 w-4 mr-2" />
                        Notifications
                        {unreadNotificationCount > 0 && (
                          <Badge className="ml-auto" data-testid="mobile-badge-unread-notifications">
                            {unreadNotificationCount}
                          </Badge>
                        )}
                      </Button>
                    </Link>

                    {user?.accountType === 'dealer' && (
                      <Link href="/pos">
                        <Button variant="ghost" className="w-full justify-start" onClick={closeMobileMenu} data-testid="mobile-link-pos">
                          <CreditCard className="h-4 w-4 mr-2" />
                          POS
                        </Button>
                      </Link>
                    )}

                    {adminCheck?.isAdmin && (
                      <Link href="/admin">
                        <Button variant="ghost" className="w-full justify-start" onClick={closeMobileMenu} data-testid="mobile-link-admin">
                          <Shield className="h-4 w-4 mr-2" />
                          Admin
                        </Button>
                      </Link>
                    )}
                  </div>

                  <div className="border-t pt-4 flex flex-col gap-2">
                    <div className="px-2 py-1 text-sm font-medium text-muted-foreground">
                      {user?.firstName || 'Account'}
                    </div>
                    <Link href="/account">
                      <Button variant="ghost" className="w-full justify-start" onClick={closeMobileMenu} data-testid="mobile-menu-account-settings">
                        <User className="h-4 w-4 mr-2" />
                        Account Settings
                      </Button>
                    </Link>
                    <Link href="/seller/dashboard">
                      <Button variant="ghost" className="w-full justify-start" onClick={closeMobileMenu} data-testid="mobile-menu-dashboard">
                        <LayoutDashboard className="h-4 w-4 mr-2" />
                        Seller Dashboard
                      </Button>
                    </Link>
                    <Button variant="ghost" className="w-full justify-start" onClick={() => { closeMobileMenu(); handleLogout(); }} data-testid="mobile-menu-logout">
                      <LogOut className="h-4 w-4 mr-2" />
                      Sign Out
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full justify-start text-destructive hover:text-destructive"
                      onClick={() => { closeMobileMenu(); setDeleteDialogOpen(true); }}
                      data-testid="mobile-menu-delete-account"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Account
                    </Button>
                  </div>
                </>
              ) : (
                <div className="border-t pt-4">
                  <Button 
                    onClick={() => { closeMobileMenu(); handleLogin(); }}
                    variant="default"
                    className="w-full"
                    data-testid="mobile-button-login"
                  >
                    <User className="h-4 w-4 mr-2" />
                    Log In
                  </Button>
                </div>
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>

    <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Account</AlertDialogTitle>
          <AlertDialogDescription>
            This will permanently delete your account, inventory, listings, messages, and all associated data. This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel data-testid="dialog-cancel-delete">Cancel</AlertDialogCancel>
          <AlertDialogAction
            className="bg-destructive text-destructive-foreground"
            onClick={() => deleteAccountMutation.mutate()}
            disabled={deleteAccountMutation.isPending}
            data-testid="dialog-confirm-delete"
          >
            {deleteAccountMutation.isPending ? 'Deleting...' : 'Delete Account'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
    </>
  );
}
