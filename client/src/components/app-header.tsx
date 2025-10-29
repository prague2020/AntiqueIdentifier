import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { 
  Package, 
  User, 
  LogOut,
  LayoutDashboard,
  Camera
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function AppHeader() {
  const { user, isAuthenticated } = useAuth();

  const handleLogin = () => {
    window.location.href = '/api/login';
  };

  const handleLogout = () => {
    window.location.href = '/api/logout';
  };

  return (
    <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
        <Link href="/marketplace">
          <div className="flex items-center gap-2 cursor-pointer hover-elevate rounded-md px-2 py-1">
            <Package className="h-7 w-7 text-primary" />
            <h1 className="text-2xl font-bold text-foreground">Antique Market</h1>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <Link href="/">
            <Button variant="ghost" size="sm" data-testid="link-identify">
              <Camera className="h-4 w-4 mr-2" />
              Identify
            </Button>
          </Link>

          {isAuthenticated ? (
            <>
              <Link href="/inventory">
                <Button variant="ghost" size="sm" data-testid="link-inventory">
                  <Package className="h-4 w-4 mr-2" />
                  My Inventory
                </Button>
              </Link>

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
              size="sm"
              data-testid="button-login"
            >
              Log In
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
