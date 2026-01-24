import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { AppHeader } from "@/components/app-header";
import {
  ArrowLeft,
  Brain,
  TrendingUp,
  Shield,
  Users,
  Globe,
  Wallet,
  CheckCircle,
  Clock,
  Award,
  Layers,
  Coins,
  Target,
  Briefcase,
  Store,
  Gavel,
  PieChart,
  DollarSign,
  Smartphone,
  Building2,
  Network,
  ShieldCheck,
  FileText,
  Scale,
  Eye,
  RefreshCw,
  Sparkles,
  Download
} from "lucide-react";

export default function WhitePaper() {
  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Navigation */}
        <div className="flex items-center justify-between mb-8">
          <Link href="/nft-offering">
            <Button variant="ghost" size="sm" data-testid="button-back-to-offering">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Token Offering
            </Button>
          </Link>
          <Button variant="outline" size="sm" data-testid="button-download-pdf">
            <Download className="w-4 h-4 mr-2" />
            Download PDF
          </Button>
        </div>

        {/* Cover Section */}
        <div className="text-center mb-16 py-12 border-b">
          <Badge variant="outline" className="mb-4">Official Document</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Metti Art
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-muted-foreground">
            White Paper
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            An AI-Powered Platform for Antiques, Art, and Collectibles
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <span>Version 1.0</span>
            <span>|</span>
            <span>January 2026</span>
          </div>
        </div>

        {/* Table of Contents */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Table of Contents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <nav className="space-y-2 text-sm">
              <a href="#executive-summary" className="block hover:text-primary transition-colors">1. Executive Summary</a>
              <a href="#market-opportunity" className="block hover:text-primary transition-colors">2. Market Opportunity</a>
              <a href="#platform-overview" className="block hover:text-primary transition-colors">3. Platform Overview</a>
              <a href="#ai-technology" className="block hover:text-primary transition-colors">4. AI Technology Architecture</a>
              <a href="#marketplace" className="block hover:text-primary transition-colors">5. Marketplace Ecosystem</a>
              <a href="#token-offering" className="block hover:text-primary transition-colors">6. Token Offering Structure</a>
              <a href="#tokenomics" className="block hover:text-primary transition-colors">7. Tokenomics</a>
              <a href="#revenue-model" className="block hover:text-primary transition-colors">8. Revenue Model</a>
              <a href="#profit-distribution" className="block hover:text-primary transition-colors">9. Profit Distribution Mechanism</a>
              <a href="#roadmap" className="block hover:text-primary transition-colors">10. Development Roadmap</a>
              <a href="#risk-factors" className="block hover:text-primary transition-colors">11. Risk Factors</a>
              <a href="#legal-disclaimer" className="block hover:text-primary transition-colors">12. Legal Disclaimer</a>
            </nav>
          </CardContent>
        </Card>

        {/* Section 1: Executive Summary */}
        <section id="executive-summary" className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-foreground flex items-center gap-2">
            <Target className="w-6 h-6 text-primary" />
            1. Executive Summary
          </h2>
          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              Metti Art is a comprehensive digital platform designed to revolutionize the $50 billion global antiques and collectibles market through artificial intelligence, blockchain technology, and innovative marketplace solutions.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The platform combines a three-tier AI identification system achieving 92%+ accuracy with a full-featured marketplace supporting fixed-price sales, live auctions, and fractional ownership of high-value assets. Token holders participate directly in platform success through quarterly profit distributions representing 15% of net revenue.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-8">
              <Card className="text-center p-4">
                <div className="text-2xl font-bold text-primary">$1M</div>
                <div className="text-xs text-muted-foreground">Token Raise Target</div>
              </Card>
              <Card className="text-center p-4">
                <div className="text-2xl font-bold text-primary">15%</div>
                <div className="text-xs text-muted-foreground">Profit Share Pool</div>
              </Card>
              <Card className="text-center p-4">
                <div className="text-2xl font-bold text-primary">4x</div>
                <div className="text-xs text-muted-foreground">Yearly Distributions</div>
              </Card>
              <Card className="text-center p-4">
                <div className="text-2xl font-bold text-primary">92%</div>
                <div className="text-xs text-muted-foreground">AI Accuracy</div>
              </Card>
            </div>
          </div>
        </section>

        <Separator className="my-8" />

        {/* Section 2: Market Opportunity */}
        <section id="market-opportunity" className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-foreground flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-primary" />
            2. Market Opportunity
          </h2>
          <div className="space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              The global antiques and collectibles market represents a significant opportunity characterized by fragmentation, limited technological adoption, and substantial friction in authentication and transactions.
            </p>
            
            <Card className="bg-muted/30">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4 text-foreground">Key Market Statistics</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <Globe className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <div className="font-medium text-foreground">$50+ Billion Market Size</div>
                      <div className="text-sm text-muted-foreground">Annual global antiques and collectibles transactions</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <TrendingUp className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <div className="font-medium text-foreground">8-12% Annual Growth</div>
                      <div className="text-sm text-muted-foreground">Driven by digital adoption and new collector demographics</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <div className="font-medium text-foreground">Dealers and Collectors</div>
                      <div className="text-sm text-muted-foreground">Primary target users seeking authentication and marketplace access</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Network className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <div className="font-medium text-foreground">Worldwide Reach</div>
                      <div className="text-sm text-muted-foreground">Global platform with multi-language support</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <h3 className="font-semibold mt-6 text-foreground">Competitive Advantages</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4">
                  <Target className="w-5 h-5 text-primary mb-2" />
                  <h4 className="font-medium text-foreground mb-1">Market Opportunity</h4>
                  <p className="text-sm text-muted-foreground">
                    Fragmented market underserved by technology, ripe for AI disruption with no major platform combining authentication, marketplace, and fractional ownership.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <Layers className="w-5 h-5 text-primary mb-2" />
                  <h4 className="font-medium text-foreground mb-1">Vertical Integration</h4>
                  <p className="text-sm text-muted-foreground">
                    Authentication feeds directly into marketplace listings. Inventory management creates switching costs. Fractional ownership creates long-term engagement.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <Award className="w-5 h-5 text-primary mb-2" />
                  <h4 className="font-medium text-foreground mb-1">First-Mover Advantage</h4>
                  <p className="text-sm text-muted-foreground">
                    No major competitor offers AI-powered authentication plus marketplace plus fractional ownership in one platform. Early brand partnerships create defensible moats.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <Separator className="my-8" />

        {/* Section 3: Platform Overview */}
        <section id="platform-overview" className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-foreground flex items-center gap-2">
            <Building2 className="w-6 h-6 text-primary" />
            3. Platform Overview
          </h2>
          <div className="space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              Metti Art provides a comprehensive ecosystem for antiques and art, combining advanced AI identification with a full-featured marketplace and inventory management tools.
            </p>
            
            <div className="grid md:grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4">
                  <Brain className="w-5 h-5 text-primary mb-2" />
                  <h4 className="font-medium text-foreground mb-1">AI Identification</h4>
                  <p className="text-sm text-muted-foreground">
                    Three-tier AI system provides 92%+ accuracy in identifying and valuing antiques through custom-trained models and advanced vision analysis.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <Store className="w-5 h-5 text-primary mb-2" />
                  <h4 className="font-medium text-foreground mb-1">Marketplace</h4>
                  <p className="text-sm text-muted-foreground">
                    Buy and sell antiques through fixed-price listings, auctions, and fractional ownership opportunities with integrated payment processing.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <Briefcase className="w-5 h-5 text-primary mb-2" />
                  <h4 className="font-medium text-foreground mb-1">Inventory Management</h4>
                  <p className="text-sm text-muted-foreground">
                    Professional tools for dealers to catalog, track, and list their collections with AI assistance and authentication records.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <PieChart className="w-5 h-5 text-primary mb-2" />
                  <h4 className="font-medium text-foreground mb-1">Fractional Ownership</h4>
                  <p className="text-sm text-muted-foreground">
                    Own shares in high-value antiques and art pieces, making premium items accessible to all investors through tokenized assets.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <ShieldCheck className="w-5 h-5 text-primary mb-2" />
                  <h4 className="font-medium text-foreground mb-1">Brand Authentication</h4>
                  <p className="text-sm text-muted-foreground">
                    Specialized AI for detecting counterfeit luxury goods with high accuracy fraud detection through proprietary training models.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <Smartphone className="w-5 h-5 text-primary mb-2" />
                  <h4 className="font-medium text-foreground mb-1">Mobile Applications</h4>
                  <p className="text-sm text-muted-foreground">
                    Native iOS and Android apps for on-the-go identification, inventory management, and trading via Capacitor technology.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <Separator className="my-8" />

        {/* Section 4: AI Technology */}
        <section id="ai-technology" className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-foreground flex items-center gap-2">
            <Brain className="w-6 h-6 text-primary" />
            4. AI Technology Architecture
          </h2>
          <div className="space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              The Metti Art platform employs a sophisticated three-tier AI identification system designed for maximum accuracy and reliability. Each tier serves a specific purpose in the identification pipeline, with automatic fallback mechanisms ensuring consistent results.
            </p>
            
            <div className="space-y-4">
              {/* Tier 1 */}
              <Card className="border-2 border-blue-500/30">
                <CardHeader className="bg-blue-500/10">
                  <CardTitle className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-sm">1</div>
                    Nyckel Custom Classification
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-muted-foreground mb-4">
                    Primary identification layer using custom-trained machine learning models specifically developed for antiques, art, and collectibles classification.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      <span>Custom-trained on antiques, art, and collectibles datasets</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      <span>Category detection with confidence scoring</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      <span>92% minimum threshold for automatic identification</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      <span>Separate luxury brand fraud detection models</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Tier 2 */}
              <Card className="border-2 border-purple-500/30">
                <CardHeader className="bg-purple-500/10">
                  <CardTitle className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-purple-500 text-white flex items-center justify-center font-bold text-sm">2</div>
                    Proprietary Visual Search
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-muted-foreground mb-4">
                    Secondary identification layer providing visual similarity matching when Tier 1 confidence falls below the threshold.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                      <span>Fallback when Tier 1 confidence falls below threshold</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                      <span>Visual similarity matching against billions of images</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                      <span>Web reference discovery for verification</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                      <span>Identifies items outside trained model specialty</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Tier 3 */}
              <Card className="border-2 border-green-500/30">
                <CardHeader className="bg-green-500/10">
                  <CardTitle className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center font-bold text-sm">3</div>
                    GPT-4 Vision Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-muted-foreground mb-4">
                    Advanced language model providing detailed descriptions, historical context, and market valuations for identified items.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Detailed item descriptions and historical context</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Estimated valuations based on market data</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Listing-ready content for marketplace</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Natural language output users can understand</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <Separator className="my-8" />

        {/* Section 5: Marketplace */}
        <section id="marketplace" className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-foreground flex items-center gap-2">
            <Store className="w-6 h-6 text-primary" />
            5. Marketplace Ecosystem
          </h2>
          <div className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              The Metti Art marketplace provides multiple selling mechanisms to accommodate different seller preferences and item values, from quick fixed-price sales to premium auction events.
            </p>
            
            {/* Portfolio */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-primary" />
                  Private Portfolio Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Users manage their personal antique collections with full AI authentication. Items remain private until the owner decides to list them for sale.
                </p>
                <div className="grid md:grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">AI-powered inventory with instant identification</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">Private until ready for sale</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">Collection value tracking over time</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">Permanent authentication records</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Fixed-Price */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Store className="w-5 h-5 text-primary" />
                  Fixed-Price Marketplace
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  List items from portfolio at fixed prices. Every item includes AI authentication for buyer confidence.
                </p>
                <div className="grid md:grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">AI-verified listings with confidence scores</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">8% commission on successful sales</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">In-platform buyer-seller messaging</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">Featured listing options</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Auction */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gavel className="w-5 h-5 text-primary" />
                  Auction House
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Full-featured auction system with real-time bidding, countdown timers, and reserve prices for rare items where competitive bidding drives higher prices.
                </p>
                <div className="grid md:grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">Real-time bidding with live countdown</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">10% commission plus optional $25 reserve fee</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">Reserve prices to protect valuable items</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">Classical auction catalog presentation</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Fractional */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="w-5 h-5 text-primary" />
                  Fractional Asset Marketplace
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  High-value antiques tokenized and sold as fractional shares, enabling investment in museum-quality pieces that would otherwise be inaccessible.
                </p>
                <div className="grid md:grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">Token-based ownership with cross-chain compatibility</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">3-5% platform fee based on asset value</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">Secondary trading at 1% fee</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">Holder perks based on ownership level</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="my-8" />

        {/* Section 6: Token Offering Structure */}
        <section id="token-offering" className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-foreground flex items-center gap-2">
            <Coins className="w-6 h-6 text-primary" />
            6. Token Offering Structure
          </h2>
          <div className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              Metti Art Tokens represent ownership in the Metti Art platform ecosystem. Each token entitles holders to a proportional share of the platform's quarterly profit distributions, reduced transaction fees, and exclusive access to premium features.
            </p>
            
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4 text-foreground">Offering Summary</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Supply</span>
                      <span className="font-semibold text-foreground">6,666,667 tokens</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Public Sale Allocation</span>
                      <span className="font-semibold text-foreground">1,000,000 tokens (15%)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Raise Target</span>
                      <span className="font-semibold text-foreground">$1,000,000 USD</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Profit Share</span>
                      <span className="font-semibold text-foreground">15% of net revenue</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Distribution Frequency</span>
                      <span className="font-semibold text-foreground">Quarterly</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Minimum Purchase</span>
                      <span className="font-semibold text-foreground">100 tokens</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <h3 className="font-semibold text-foreground">Token Offering Rounds</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {/* Round 1 */}
              <Card className="border-2 border-green-500/30">
                <CardHeader className="bg-green-500/10 pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Round 1</CardTitle>
                    <Badge className="bg-green-500 text-white">CURRENT</Badge>
                  </div>
                  <p className="text-sm text-green-600">Early Investor Bonus</p>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="text-center mb-4">
                    <div className="text-3xl font-bold text-green-600">$0.60</div>
                    <div className="text-sm text-muted-foreground">per token</div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tokens Available</span>
                      <span className="font-medium">333,333</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Raise Amount</span>
                      <span className="font-medium">$200,000</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Round 2 */}
              <Card className="border-2 border-blue-500/30">
                <CardHeader className="bg-blue-500/10 pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Round 2</CardTitle>
                    <Badge variant="outline">Upcoming</Badge>
                  </div>
                  <p className="text-sm text-blue-600">Growth Phase</p>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="text-center mb-4">
                    <div className="text-3xl font-bold text-blue-600">$1.00</div>
                    <div className="text-sm text-muted-foreground">per token</div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tokens Available</span>
                      <span className="font-medium">333,333</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Raise Amount</span>
                      <span className="font-medium">$333,333</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Round 3 */}
              <Card className="border-2 border-purple-500/30">
                <CardHeader className="bg-purple-500/10 pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Round 3</CardTitle>
                    <Badge variant="outline">Final</Badge>
                  </div>
                  <p className="text-sm text-purple-600">Final Round</p>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="text-center mb-4">
                    <div className="text-3xl font-bold text-purple-600">$1.40</div>
                    <div className="text-sm text-muted-foreground">per token</div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tokens Available</span>
                      <span className="font-medium">333,334</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Raise Amount</span>
                      <span className="font-medium">$466,667</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <Separator className="my-8" />

        {/* Section 7: Tokenomics */}
        <section id="tokenomics" className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-foreground flex items-center gap-2">
            <PieChart className="w-6 h-6 text-primary" />
            7. Tokenomics
          </h2>
          <div className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              Token distribution is designed for long-term value creation with fair allocation across stakeholders and transparent vesting schedules.
            </p>
            
            <Card>
              <CardHeader>
                <CardTitle>Token Allocation</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-primary/10 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-primary"></div>
                      <span className="font-medium">Public Sale</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">15%</div>
                      <div className="text-xs text-muted-foreground">1,000,000 tokens</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-500/10 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                      <span className="font-medium">Platform Development</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">30%</div>
                      <div className="text-xs text-muted-foreground">2,000,000 tokens</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-purple-500/10 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                      <span className="font-medium">Team & Advisors</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">20%</div>
                      <div className="text-xs text-muted-foreground">1,333,333 tokens</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-500/10 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      <span className="font-medium">Community Rewards</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">20%</div>
                      <div className="text-xs text-muted-foreground">1,333,334 tokens</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-orange-500/10 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                      <span className="font-medium">Reserve</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">15%</div>
                      <div className="text-xs text-muted-foreground">1,000,000 tokens</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Vesting Schedule</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <div className="font-medium text-foreground">Team: 4-year vesting with 1-year cliff</div>
                      <div className="text-sm text-muted-foreground">Core team tokens vest linearly over 4 years after initial 1-year lock</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <div className="font-medium text-foreground">Advisors: 2-year vesting with 6-month cliff</div>
                      <div className="text-sm text-muted-foreground">Advisor tokens vest linearly over 2 years after initial 6-month lock</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <div className="font-medium text-foreground">Community: 36-month gradual release</div>
                      <div className="text-sm text-muted-foreground">Community reward tokens released gradually over 3 years</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                    <div>
                      <div className="font-medium text-foreground">Public Sale: No lock-up period</div>
                      <div className="text-sm text-muted-foreground">Tokens available immediately upon purchase</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="my-8" />

        {/* Section 8: Revenue Model */}
        <section id="revenue-model" className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-foreground flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-primary" />
            8. Revenue Model
          </h2>
          <div className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              Metti Art generates revenue through diversified income streams across the platform ecosystem, providing multiple sources for profit distributions to token holders.
            </p>
            
            <h3 className="font-semibold text-foreground">Primary Revenue Streams</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <Card className="border-2 border-primary/30">
                <CardHeader className="bg-primary/5 pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Gavel className="w-5 h-5 text-primary" />
                    Auction House
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <p className="text-sm text-muted-foreground mb-4">
                    Transaction fees on every sale with high volume potential.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Fixed-Price Sales</span>
                      <Badge variant="secondary">8%</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Auction Sales</span>
                      <Badge variant="secondary">10%</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Featured Listings</span>
                      <Badge variant="secondary">$15-50</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-accent/30">
                <CardHeader className="bg-accent/5 pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Award className="w-5 h-5 text-primary" />
                    Premium Auctions
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <p className="text-sm text-muted-foreground mb-4">
                    Curated events for museum-quality pieces with premium fees.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Seller Commission</span>
                      <Badge variant="secondary">15%</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Buyer Premium</span>
                      <Badge variant="secondary">20%</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Reserve Fee</span>
                      <Badge variant="secondary">$100+</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-green-500/30">
                <CardHeader className="bg-green-500/5 pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <PieChart className="w-5 h-5 text-primary" />
                    Fractional Assets
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <p className="text-sm text-muted-foreground mb-4">
                    Tokenized high-value antiques for fractional ownership.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Primary Sale Fee</span>
                      <Badge variant="secondary">5%</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Secondary Trading</span>
                      <Badge variant="secondary">1%</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Management Fee</span>
                      <Badge variant="secondary">0.5%/yr</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <h3 className="font-semibold text-foreground mt-6">Additional Revenue Streams</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4">
                  <Smartphone className="w-5 h-5 text-primary mb-2" />
                  <h4 className="font-medium text-foreground mb-1">App Subscriptions</h4>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <div className="flex justify-between">
                      <span>Basic (AI ID)</span>
                      <span>Free</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Premium Features</span>
                      <span>$9/mo</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Dealer Pro</span>
                      <span>$29/mo</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <Sparkles className="w-5 h-5 text-primary mb-2" />
                  <h4 className="font-medium text-foreground mb-1">Premium Services</h4>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <div className="flex justify-between">
                      <span>Featured Listings</span>
                      <span>$15-50</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Priority AI Processing</span>
                      <span>Included in Pro</span>
                    </div>
                    <div className="flex justify-between">
                      <span>API Access</span>
                      <span>Enterprise</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <Separator className="my-8" />

        {/* Section 9: Profit Distribution */}
        <section id="profit-distribution" className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-foreground flex items-center gap-2">
            <Wallet className="w-6 h-6 text-primary" />
            9. Profit Distribution Mechanism
          </h2>
          <div className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              15% of net revenue is distributed quarterly to token holders proportional to their holdings. Smart contract technology ensures transparent, automatic distributions directly to holder wallets.
            </p>
            
            <Card className="bg-green-500/5 border-green-500/20">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4 text-foreground">Distribution Process</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">1</div>
                    <div>
                      <div className="font-medium text-foreground">Quarterly Revenue Calculation</div>
                      <div className="text-sm text-muted-foreground">Net revenue calculated at end of each quarter after platform expenses</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">2</div>
                    <div>
                      <div className="font-medium text-foreground">15% Profit Share Pool</div>
                      <div className="text-sm text-muted-foreground">15% of net revenue allocated to token holder distribution pool</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">3</div>
                    <div>
                      <div className="font-medium text-foreground">Proportional Allocation</div>
                      <div className="text-sm text-muted-foreground">Distribution calculated proportional to each holder's token balance</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">4</div>
                    <div>
                      <div className="font-medium text-foreground">Automatic Distribution</div>
                      <div className="text-sm text-muted-foreground">Smart contract executes distribution directly to holder wallets</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Token Holder Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <div className="font-medium text-foreground">Quarterly Profit Distributions</div>
                      <div className="text-sm text-muted-foreground">Via smart contract to your wallet</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <div className="font-medium text-foreground">Priority Feature Access</div>
                      <div className="text-sm text-muted-foreground">Early access to new features and services</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <div className="font-medium text-foreground">Reduced Transaction Fees</div>
                      <div className="text-sm text-muted-foreground">Lower marketplace fees for token holders</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <div className="font-medium text-foreground">Investor Community Access</div>
                      <div className="text-sm text-muted-foreground">Exclusive community for token holders</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <div className="font-medium text-foreground">Early Fractional Access</div>
                      <div className="text-sm text-muted-foreground">First access to fractional asset offerings</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <div className="font-medium text-foreground">Staking Rewards</div>
                      <div className="text-sm text-muted-foreground">Additional rewards for long-term holders</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="my-8" />

        {/* Section 10: Roadmap */}
        <section id="roadmap" className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-foreground flex items-center gap-2">
            <Target className="w-6 h-6 text-primary" />
            10. Development Roadmap
          </h2>
          <div className="space-y-4">
            <Card>
              <CardContent className="p-6">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 text-center">
                      <Badge className="bg-green-500 text-white">Q1</Badge>
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">Platform Launch</div>
                      <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                        <li>AI identification system live</li>
                        <li>Fixed-price marketplace launch</li>
                        <li>Token sale Round 1</li>
                      </ul>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 text-center">
                      <Badge variant="outline">Q2</Badge>
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">Marketplace Expansion</div>
                      <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                        <li>Auction system launch</li>
                        <li>Mobile app beta release</li>
                        <li>Token sale Round 2</li>
                      </ul>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 text-center">
                      <Badge variant="outline">Q3</Badge>
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">Fractional Launch</div>
                      <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                        <li>Fractional asset marketplace</li>
                        <li>iOS and Android app release</li>
                        <li>Token sale Round 3</li>
                      </ul>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 text-center">
                      <Badge variant="outline">Q4</Badge>
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">Scale & Growth</div>
                      <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                        <li>Premium auction events</li>
                        <li>First quarterly profit distribution</li>
                        <li>International expansion</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="my-8" />

        {/* Section 11: Risk Factors */}
        <section id="risk-factors" className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-foreground flex items-center gap-2">
            <Shield className="w-6 h-6 text-primary" />
            11. Risk Factors
          </h2>
          <div className="space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              Prospective token purchasers should carefully consider the following risk factors before making an investment decision.
            </p>
            
            <Card className="border-orange-500/30">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Scale className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-foreground">Regulatory Risk</div>
                      <div className="text-sm text-muted-foreground">Digital asset regulations vary by jurisdiction and may change. Token classification and treatment may be affected by future regulatory developments.</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <TrendingUp className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-foreground">Market Risk</div>
                      <div className="text-sm text-muted-foreground">Token values may fluctuate significantly. Past performance does not guarantee future results. The antiques market is subject to economic cycles.</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Building2 className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-foreground">Platform Risk</div>
                      <div className="text-sm text-muted-foreground">Platform success depends on user adoption, technological reliability, and competitive positioning. Revenue projections are estimates based on market research.</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Brain className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-foreground">Technology Risk</div>
                      <div className="text-sm text-muted-foreground">AI accuracy rates are based on testing and may vary in production. Smart contracts, while audited, may contain unforeseen vulnerabilities.</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Eye className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-foreground">Liquidity Risk</div>
                      <div className="text-sm text-muted-foreground">Token liquidity depends on market conditions and trading volume. There may be limited markets for token trading.</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="my-8" />

        {/* Section 12: Legal Disclaimer */}
        <section id="legal-disclaimer" className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-foreground flex items-center gap-2">
            <FileText className="w-6 h-6 text-primary" />
            12. Legal Disclaimer
          </h2>
          <Card className="bg-muted/30">
            <CardContent className="p-6">
              <div className="text-sm text-muted-foreground space-y-4">
                <p>
                  This white paper is for informational purposes only and does not constitute an offer to sell or a solicitation of an offer to buy any securities or tokens in any jurisdiction where such offer or sale would be unlawful.
                </p>
                <p>
                  Metti Art Tokens represent ownership shares in the Metti Art platform. Token values and distributions are not guaranteed and depend on platform performance. Digital assets involve significant risk, including the potential loss of all invested capital.
                </p>
                <p>
                  This document is not financial, legal, or tax advice. Prospective purchasers should consult with qualified advisors before making any investment decision. Projections and estimates contained herein are based on market research and industry benchmarks; actual results may vary materially.
                </p>
                <p>
                  The information in this white paper is subject to change without notice. Metti Art reserves the right to modify tokenomics, platform features, and distribution mechanisms as business conditions require.
                </p>
                <p className="font-medium text-foreground">
                  Metti Art - Revolutionizing Antique Authentication Through AI
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* CTA */}
        <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4 text-foreground">Ready to Invest?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Join the token holders who will share in the success of Metti Art. Connect your wallet and purchase tokens today.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/nft-offering">
                <Button size="lg" className="bg-primary hover:bg-primary/90" data-testid="button-view-token-offering">
                  <Wallet className="w-5 h-5 mr-2" />
                  View Token Offering
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-12 pt-8 border-t text-sm text-muted-foreground">
          <p>Metti Art White Paper v1.0 | January 2026</p>
          <p className="mt-2">mettiart.live</p>
        </div>
      </div>
    </div>
  );
}
