import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Users, Globe, Target, Award, LogIn, Building2, Microscope, Shield, FileText, Landmark, Home, Building, Plane, Calculator } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import logoImage from "@assets/image_1763508985575.png";

export default function MettitechHoldings() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <div className="relative">
            <img 
              src={logoImage} 
              alt="MettiTech Group Holdings" 
              className="h-14 w-auto"
              data-testid="img-logo"
            />
            <div className="absolute top-0" style={{ left: '60px', zIndex: 10 }}>
              <h1 className="text-lg font-bold text-foreground leading-tight">Metti Group Holdings</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/onfa">
              <Button 
                className="bg-green-600 hover:bg-green-700 text-white border border-green-700" 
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
      <section className="relative bg-gradient-to-br from-background via-amber-950/5 to-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-600/10 text-amber-700 dark:text-amber-500 text-sm font-medium mb-4">
              <Award className="h-4 w-4" />
              Multinational Corporation
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Multi-Industry Corporation Driving Global Innovation
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              MettiTech Group Holdings is a multi-industry corporation with over 26 subsidiary companies operating 
              internationally, mainly focusing on Technology-Finance, Education-Healthcare, and Import-Export. 
              In addition, the Group is actively engaged in investment, legal services, manufacturing, digital banking, 
              community development and several other fields. With a sustainable and comprehensive orientation, 
              MettiTech Group Holdings continuously affirms its international position, connects businesses and 
              promotes innovation worldwide.
            </p>

            <div className="pt-8">
              <Link href="/onfa">
                <Button 
                  size="lg" 
                  className="bg-green-600 hover:bg-green-700 text-white border border-green-700 text-lg px-12 py-6 h-auto font-semibold shadow-lg hover:shadow-xl transition-all"
                  data-testid="button-onfa-invest"
                >
                  <TrendingUp className="mr-3 h-6 w-6" />
                  ONFA - INVEST NOW
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Focus Areas */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-3">Core Focus Areas</h3>
            <p className="text-muted-foreground">Diversified expertise across multiple industries</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover-elevate border-amber-200 dark:border-amber-900/30">
              <CardContent className="p-8 text-center space-y-4">
                <div className="h-14 w-14 rounded-full bg-amber-600/10 flex items-center justify-center mx-auto">
                  <Target className="h-7 w-7 text-amber-700 dark:text-amber-500" />
                </div>
                <h3 className="text-xl font-semibold">Technology-Finance</h3>
                <p className="text-muted-foreground">
                  Digital banking, cryptocurrency ecosystem, and asset management solutions 
                  for the modern economy
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate border-amber-200 dark:border-amber-900/30">
              <CardContent className="p-8 text-center space-y-4">
                <div className="h-14 w-14 rounded-full bg-amber-600/10 flex items-center justify-center mx-auto">
                  <Users className="h-7 w-7 text-amber-700 dark:text-amber-500" />
                </div>
                <h3 className="text-xl font-semibold">Education-Healthcare</h3>
                <p className="text-muted-foreground">
                  Pharmaceutical production, medical device registration, and FDA compliance 
                  services
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate border-amber-200 dark:border-amber-900/30">
              <CardContent className="p-8 text-center space-y-4">
                <div className="h-14 w-14 rounded-full bg-amber-600/10 flex items-center justify-center mx-auto">
                  <Globe className="h-7 w-7 text-amber-700 dark:text-amber-500" />
                </div>
                <h3 className="text-xl font-semibold">Import-Export</h3>
                <p className="text-muted-foreground">
                  Global trade network, manufacturing, and comprehensive business 
                  establishment services
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-gradient-to-br from-amber-950/5 via-background to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-3">Our Services</h3>
            <p className="text-muted-foreground">Comprehensive solutions for global business success</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover-elevate">
              <CardContent className="p-6 space-y-3">
                <div className="h-12 w-12 rounded-lg bg-amber-600/10 flex items-center justify-center">
                  <Building2 className="h-6 w-6 text-amber-700 dark:text-amber-500" />
                </div>
                <h4 className="font-semibold">Technical Consulting</h4>
                <p className="text-sm text-muted-foreground">Quality technical assessment and consulting services</p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6 space-y-3">
                <div className="h-12 w-12 rounded-lg bg-amber-600/10 flex items-center justify-center">
                  <Microscope className="h-6 w-6 text-amber-700 dark:text-amber-500" />
                </div>
                <h4 className="font-semibold">Pharmaceutical OEM</h4>
                <p className="text-sm text-muted-foreground">Production for pharmaceuticals and dietary supplements</p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6 space-y-3">
                <div className="h-12 w-12 rounded-lg bg-amber-600/10 flex items-center justify-center">
                  <Target className="h-6 w-6 text-amber-700 dark:text-amber-500" />
                </div>
                <h4 className="font-semibold">R&D Services</h4>
                <p className="text-sm text-muted-foreground">Technology and equipment research & development</p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6 space-y-3">
                <div className="h-12 w-12 rounded-lg bg-amber-600/10 flex items-center justify-center">
                  <Landmark className="h-6 w-6 text-amber-700 dark:text-amber-500" />
                </div>
                <h4 className="font-semibold">Asset Management</h4>
                <p className="text-sm text-muted-foreground">Asset management and estate planning solutions</p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6 space-y-3">
                <div className="h-12 w-12 rounded-lg bg-amber-600/10 flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-amber-700 dark:text-amber-500" />
                </div>
                <h4 className="font-semibold">Cryptocurrency</h4>
                <p className="text-sm text-muted-foreground">Comprehensive cryptocurrency ecosystem services</p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6 space-y-3">
                <div className="h-12 w-12 rounded-lg bg-amber-600/10 flex items-center justify-center">
                  <Home className="h-6 w-6 text-amber-700 dark:text-amber-500" />
                </div>
                <h4 className="font-semibold">Urban Planning</h4>
                <p className="text-sm text-muted-foreground">Strategic urban planning and development</p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6 space-y-3">
                <div className="h-12 w-12 rounded-lg bg-amber-600/10 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-amber-700 dark:text-amber-500" />
                </div>
                <h4 className="font-semibold">FDA Registration</h4>
                <p className="text-sm text-muted-foreground">FDA registration and CMC support services</p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6 space-y-3">
                <div className="h-12 w-12 rounded-lg bg-amber-600/10 flex items-center justify-center">
                  <FileText className="h-6 w-6 text-amber-700 dark:text-amber-500" />
                </div>
                <h4 className="font-semibold">IP Protection</h4>
                <p className="text-sm text-muted-foreground">Patent, copyright and trademark protection</p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6 space-y-3">
                <div className="h-12 w-12 rounded-lg bg-amber-600/10 flex items-center justify-center">
                  <Award className="h-6 w-6 text-amber-700 dark:text-amber-500" />
                </div>
                <h4 className="font-semibold">Medical Registration</h4>
                <p className="text-sm text-muted-foreground">Pharmaceutical and medical device registration</p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6 space-y-3">
                <div className="h-12 w-12 rounded-lg bg-amber-600/10 flex items-center justify-center">
                  <Building className="h-6 w-6 text-amber-700 dark:text-amber-500" />
                </div>
                <h4 className="font-semibold">Business Setup</h4>
                <p className="text-sm text-muted-foreground">Full-package business establishment services</p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6 space-y-3">
                <div className="h-12 w-12 rounded-lg bg-amber-600/10 flex items-center justify-center">
                  <Plane className="h-6 w-6 text-amber-700 dark:text-amber-500" />
                </div>
                <h4 className="font-semibold">Immigration</h4>
                <p className="text-sm text-muted-foreground">Professional immigration consulting services</p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6 space-y-3">
                <div className="h-12 w-12 rounded-lg bg-amber-600/10 flex items-center justify-center">
                  <Calculator className="h-6 w-6 text-amber-700 dark:text-amber-500" />
                </div>
                <h4 className="font-semibold">Tax & Audit</h4>
                <p className="text-sm text-muted-foreground">Tax reporting and internal auditing services</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-amber-950/5 via-background to-amber-950/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h3 className="text-3xl md:text-4xl font-bold text-foreground">
            Ready to Explore Investment Opportunities?
          </h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Access our internal marketplace featuring premium fractional assets, 
            NFT-based ownership, and exclusive investment opportunities.
          </p>
          <div className="pt-4">
            <Link href="/onfa">
              <Button 
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white border border-green-700 text-lg px-10 py-6 h-auto font-semibold"
                data-testid="button-enter-marketplace"
              >
                Enter Marketplace
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-amber-200 dark:border-amber-900/30 py-12 bg-gradient-to-br from-amber-950/5 via-background to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img 
                  src={logoImage} 
                  alt="MettiTech Group Holdings" 
                  className="h-12 w-auto"
                />
              </div>
              <p className="text-sm text-muted-foreground">
                Multi-industry corporation with 26+ subsidiary companies operating internationally
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-foreground">Contact Information</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>7777 Center Avenue, Suite 210</p>
                <p>Huntington Beach, CA 92647</p>
                <p className="pt-2">
                  <a href="mailto:we@mettitechgroup.com" className="hover:text-amber-600 transition-colors">
                    we@mettitechgroup.com
                  </a>
                </p>
                <p>
                  <a href="tel:+18885453135" className="hover:text-amber-600 transition-colors">
                    1 (888) 545-3135
                  </a>
                </p>
                <p>
                  <a href="tel:+18009618329" className="hover:text-amber-600 transition-colors">
                    1 (800) 961-8329
                  </a>
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-foreground">Business Hours</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Monday - Friday</p>
                <p>09:00 AM - 05:00 PM</p>
                <p className="pt-2">Saturday - Sunday</p>
                <p>Closed</p>
                <p className="pt-2">
                  <a 
                    href="https://mettitechgroupholdings.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-amber-600 transition-colors"
                  >
                    mettitechgroupholdings.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-6">
                <Link href="/">
                  <Button variant="ghost" size="sm">Metti Art</Button>
                </Link>
                <Link href="/onfa">
                  <Button variant="ghost" size="sm">ONFA Marketplace</Button>
                </Link>
                <Link href="/email-outreach">
                  <Button variant="ghost" size="sm">Contact</Button>
                </Link>
              </div>
              <p className="text-xs text-muted-foreground">
                © {new Date().getFullYear()} Metti Group Holdings. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
