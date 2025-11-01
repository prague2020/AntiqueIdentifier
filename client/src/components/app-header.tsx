import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { 
  Package, 
  User, 
  LogOut,
  LayoutDashboard,
  Camera,
  MessageSquare,
  Shield,
  CreditCard,
  Heart,
  Bell
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import logoImage from "@assets/mettilog_1761963265949.png";

export function AppHeader() {
  const { user, isAuthenticated } = useAuth();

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
    window.location.href = '/api/login';
  };

  const handleLogout = () => {
    window.location.href = '/api/logout';
  };

  return (
    <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
        <Link href="/">
          <div className="cursor-pointer hover-elevate rounded-md px-2 py-1">
            <img 
              src={logoImage}
              alt="Metti Art" 
              className="h-10 w-auto"
              data-testid="logo-image"
            />
          </div>
        </Link>

        <div className="flex items-center gap-3">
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
                  <Link href="/seller/dashboard">
                    <DropdownMenuItem data-testid="menu-dashboard">
                      <LayoutDashboard className="h-4 w-4 mr-2" />
                      Seller Dashboard
                    </DropdownMenuItem>
                  </Link>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} data-testid="menu-logout">
                    <LogOut className="h-4 w-4 mr-2" />
                    Log Out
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
      </div>
    </header>
  );
}
