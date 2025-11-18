import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Building2, TrendingUp, Users, Globe, Target, Award, LogIn } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

export default function MettitechHoldings() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Building2 className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold text-foreground">Metti Group Holdings</h1>
              <p className="text-sm text-muted-foreground">Global Technology Solutions</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/fractional">
              <Button 
                className="bg-green-600 hover:bg-green-700 text-white" 
                size="sm"
                data-testid="button-onfa-header"
              >
                <TrendingUp className="h-4 w-4 mr-2" />
                ONFA
              </Button>
            </Link>
            {!user && (
              <Link href="/auth">
                <Button variant="default" size="sm" data-testid="button-login-header">
                  <LogIn className="h-4 w-4 mr-2" />
                  Login
                </Button>
              </Link>
            )}
            <Link href="/">
              <Button variant="ghost" size="sm" data-testid="link-metti-art">
                Metti Art
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-background via-muted/30 to-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Award className="h-4 w-4" />
              Multinational Corporation
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Advanced Technology Solutions for Global Businesses
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Mettitech Group Holdings is a multinational corporation providing advanced technology solutions 
              and services to global businesses. With a team of highly experienced professionals, we are 
              committed to delivering optimal solutions that enhance operational efficiency, reduce costs, 
              and support enterprises in achieving their strategic goals.
            </p>

            <div className="pt-8">
              <Link href="/fractional">
                <Button 
                  size="lg" 
                  className="bg-green-600 hover:bg-green-700 text-white text-lg px-12 py-6 h-auto font-semibold shadow-lg hover:shadow-xl transition-all"
                  data-testid="button-onfa-invest"
                >
                  <TrendingUp className="mr-3 h-6 w-6" />
                  ONFA - INVEST NOW
                </Button>
              </Link>
              <p className="text-sm text-muted-foreground mt-4">
                Access our Omnichain NFT Fractional Assets marketplace
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover-elevate">
              <CardContent className="p-8 text-center space-y-4">
                <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <Target className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Strategic Innovation</h3>
                <p className="text-muted-foreground">
                  Building a global trade network that fosters innovation and supports 
                  the growth of enterprises worldwide
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center space-y-4">
                <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <Users className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Sustainable Development</h3>
                <p className="text-muted-foreground">
                  Strong emphasis on sustainable and diversified development, 
                  always ready to accompany and deliver practical value
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center space-y-4">
                <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <Globe className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Global Connection</h3>
                <p className="text-muted-foreground">
                  Connecting businesses across borders to create opportunities 
                  and drive mutual growth in the digital economy
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-primary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h3 className="text-3xl md:text-4xl font-bold text-foreground">
            Ready to Explore Investment Opportunities?
          </h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Access our internal marketplace featuring premium fractional assets, 
            NFT-based ownership, and exclusive investment opportunities.
          </p>
          <div className="pt-4">
            <Link href="/fractional">
              <Button 
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white text-lg px-10 py-6 h-auto font-semibold"
                data-testid="button-enter-marketplace"
              >
                Enter Marketplace
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2">
              <Building2 className="h-6 w-6 text-primary" />
              <span className="font-semibold text-lg">Metti Group Holdings</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
              A multinational corporation committed to delivering advanced technology solutions 
              and fostering global business innovation
            </p>
            <div className="flex items-center justify-center gap-6 pt-4">
              <Link href="/">
                <Button variant="ghost" size="sm">Metti Art</Button>
              </Link>
              <Link href="/fractional">
                <Button variant="ghost" size="sm">ONFA Marketplace</Button>
              </Link>
              <Link href="/email-outreach">
                <Button variant="ghost" size="sm">Contact</Button>
              </Link>
            </div>
            <p className="text-xs text-muted-foreground pt-4">
              © {new Date().getFullYear()} Metti Group Holdings. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
