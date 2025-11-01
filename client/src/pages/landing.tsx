import { Link } from 'wouter';
import { AppHeader } from '@/components/app-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Camera, Gavel, TrendingUp, Shield, Zap } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <AppHeader />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-primary/5 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text Content */}
            <div className="space-y-6">
              <h1 className="text-5xl font-bold text-foreground leading-tight" data-testid="text-hero-title">
                Sell Your Antiques in Seconds
              </h1>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 flex-shrink-0">
                    <Camera className="h-6 w-6 text-primary" />
                  </div>
                  <p className="text-2xl text-foreground">Take a picture</p>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 flex-shrink-0">
                    <Zap className="h-6 w-6 text-primary" />
                  </div>
                  <p className="text-2xl text-foreground">AI does the rest</p>
                </div>
              </div>

              <p className="text-xl text-muted-foreground">
                Our AI instantly identifies, values, and creates professional listings for your antiques and collectibles.
              </p>

              <div className="flex gap-4 pt-4">
                <Link href="/identify">
                  <Button size="lg" className="text-lg px-8" data-testid="button-try-it-out">
                    TRY IT OUT
                  </Button>
                </Link>
                <Link href="/catalog">
                  <Button size="lg" variant="outline" className="text-lg px-8" data-testid="button-browse-catalog">
                    Browse Catalog
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Column - Phone Image */}
            <div className="relative">
              <div className="relative mx-auto max-w-sm">
                {/* Phone Frame */}
                <div className="relative bg-gradient-to-br from-primary/20 to-primary/5 rounded-[3rem] p-4 shadow-2xl border-8 border-foreground/10">
                  <div className="bg-background rounded-[2.5rem] overflow-hidden shadow-lg">
                    {/* Phone Screen */}
                    <div className="aspect-[9/16] bg-gradient-to-br from-background to-muted flex flex-col items-center justify-center p-6">
                      <div className="text-center space-y-4">
                        <Camera className="h-20 w-20 text-primary mx-auto" />
                        <p className="text-sm font-medium text-foreground">Snap a photo of your antique</p>
                        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto">
                          <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                            <Camera className="h-6 w-6 text-primary-foreground" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Floating Badge */}
                <div className="absolute -right-4 top-1/2 transform -translate-y-1/2 bg-primary text-primary-foreground px-4 py-2 rounded-full shadow-lg font-semibold">
                  Instant AI Analysis
                </div>
              </div>
            </div>
          </div>

          {/* Tagline */}
          <div className="text-center mt-16">
            <p className="text-2xl font-semibold text-primary" data-testid="text-tagline">
              The world's fastest growing art and antique website
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
            Three Ways to Buy & Sell
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Catalog */}
            <Card className="hover-elevate">
              <CardContent className="p-6 text-center space-y-4">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mx-auto">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Catalog</h3>
                <p className="text-muted-foreground">
                  Buy quality antiques at fixed prices. Authenticated items with instant purchase.
                </p>
                <Link href="/catalog">
                  <Button variant="outline" className="w-full" data-testid="button-view-catalog">
                    View Catalog
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Auctions */}
            <Card className="hover-elevate">
              <CardContent className="p-6 text-center space-y-4">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mx-auto">
                  <Gavel className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Auctions</h3>
                <p className="text-muted-foreground">
                  Bid on exceptional pieces. Live auctions with real-time bidding.
                </p>
                <Link href="/auctions">
                  <Button variant="outline" className="w-full" data-testid="button-view-auctions">
                    View Auctions
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Invest */}
            <Card className="hover-elevate">
              <CardContent className="p-6 text-center space-y-4">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mx-auto">
                  <TrendingUp className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Invest</h3>
                <p className="text-muted-foreground">
                  Own shares in museum-quality antiques. Fractional ownership made easy.
                </p>
                <Link href="/invest">
                  <Button variant="outline" className="w-full" data-testid="button-view-investments">
                    View Investments
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
            How It Works
          </h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center space-y-3">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground mx-auto text-xl font-bold">
                1
              </div>
              <h3 className="font-semibold text-foreground">Upload Photo</h3>
              <p className="text-sm text-muted-foreground">
                Take a picture with your phone or upload from your computer
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground mx-auto text-xl font-bold">
                2
              </div>
              <h3 className="font-semibold text-foreground">AI Identifies</h3>
              <p className="text-sm text-muted-foreground">
                Our advanced AI analyzes and identifies your item instantly
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground mx-auto text-xl font-bold">
                3
              </div>
              <h3 className="font-semibold text-foreground">Choose Listing Type</h3>
              <p className="text-sm text-muted-foreground">
                List for fixed-price sale or create an auction
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground mx-auto text-xl font-bold">
                4
              </div>
              <h3 className="font-semibold text-foreground">Get Paid</h3>
              <p className="text-sm text-muted-foreground">
                Secure payment processing with automatic payouts
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-4xl font-bold text-foreground">
            Ready to Start Selling?
          </h2>
          <p className="text-xl text-muted-foreground">
            Join thousands of collectors and dealers using our platform
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/identify">
              <Button size="lg" className="text-lg px-8" data-testid="button-get-started">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
