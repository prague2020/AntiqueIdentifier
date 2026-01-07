import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AppHeader } from "@/components/app-header";
import { 
  Brain, 
  TrendingUp, 
  Shield, 
  Users, 
  Zap, 
  Globe, 
  BarChart3, 
  Wallet,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Clock,
  Award,
  Layers,
  Lock,
  Coins,
  ArrowLeft
} from "lucide-react";
import { Link } from "wouter";

export default function MettiInvestment() {
  const [showWalletDialog, setShowWalletDialog] = useState(false);
  const [selectedWallet, setSelectedWallet] = useState<'onfa' | 'metamask' | null>(null);
  const [tokenAmount, setTokenAmount] = useState(1000);
  const [walletAddress, setWalletAddress] = useState('');

  const PRICE_PER_TOKEN = 1.00;
  const TOTAL_RAISE = 1000000;
  const PROFIT_SHARE = 15;
  const TOKENS_AVAILABLE = 1000000;

  const handleWalletSelect = (wallet: 'onfa' | 'metamask') => {
    setSelectedWallet(wallet);
  };

  const handlePurchase = () => {
    if (!selectedWallet || !walletAddress || tokenAmount < 100) return;
    setShowWalletDialog(false);
    setSelectedWallet(null);
    setWalletAddress('');
    setTokenAmount(1000);
  };

  const features = [
    {
      icon: Brain,
      title: "Three-Tier AI System",
      description: "Nyckel neural networks, Google visual search, and GPT-4 Vision working together for 92%+ accuracy"
    },
    {
      icon: Zap,
      title: "Instant Authentication",
      description: "What takes human experts days, our AI delivers in seconds"
    },
    {
      icon: Globe,
      title: "Global Access",
      description: "24/7 authentication from anywhere via our mobile app"
    },
    {
      icon: Shield,
      title: "Fraud Protection",
      description: "Trained on thousands of authentic and counterfeit samples"
    }
  ];

  const holderBenefits = [
    "Quarterly profit distributions via smart contract",
    "Governance voting rights on platform decisions",
    "Priority access to new features and services",
    "Reduced marketplace transaction fees",
    "Exclusive investor community access",
    "Early access to fractional asset offerings"
  ];

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      
      <div className="container mx-auto px-4 py-6">
        <Link href="/fractional/49">
          <Button variant="ghost" className="mb-4" data-testid="button-back-fractional">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Asset
          </Button>
        </Link>
      </div>

      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-accent/5 to-background border-b border-border">
        <div className="container mx-auto px-4 py-12 relative z-10">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Badge className="bg-primary text-primary-foreground px-4 py-1">
              <Coins className="w-4 h-4 mr-2" />
              Fractional NFT Token
            </Badge>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-center mb-6 text-foreground">
            METTI Token Opportunity
          </h1>
          
          <p className="text-lg md:text-xl text-center text-muted-foreground max-w-3xl mx-auto mb-8">
            Own fractional NFT tokens in the AI platform revolutionizing the $50 billion antiques market. 
            Token holders receive quarterly profit distributions directly to their wallet.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8" 
              onClick={() => setShowWalletDialog(true)}
              data-testid="button-acquire-tokens"
            >
              <Wallet className="w-5 h-5 mr-2" />
              Acquire METTI Tokens
            </Button>
          </div>

          {/* Key Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-primary">${(TOTAL_RAISE / 1000000).toFixed(0)}M</div>
                <div className="text-muted-foreground text-sm">Token Raise Target</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-primary">{PROFIT_SHARE}%</div>
                <div className="text-muted-foreground text-sm">Profit Share Pool</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-primary">4x</div>
                <div className="text-muted-foreground text-sm">Yearly Distributions</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-primary">92%</div>
                <div className="text-muted-foreground text-sm">AI Accuracy</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Token Details Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <Badge variant="outline" className="mb-4">
              <Coins className="w-4 h-4 mr-2" />
              Token Details
            </Badge>
            <h2 className="text-3xl font-bold mb-6 text-foreground">
              What You're Acquiring
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              METTI tokens are fractional NFT ownership units in the Metti Art AI Platform. 
              This is not a traditional investment - it's a digital token that represents 
              a share in the platform's profit distribution pool.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <div className="font-semibold text-foreground">$1 Per Token</div>
                  <div className="text-muted-foreground text-sm">Fixed price during token offering</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <div className="font-semibold text-foreground">1,000,000 Tokens Available</div>
                  <div className="text-muted-foreground text-sm">Limited supply for this offering round</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <div className="font-semibold text-foreground">15% Profit Share Pool</div>
                  <div className="text-muted-foreground text-sm">Distributed proportionally to all token holders</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <div className="font-semibold text-foreground">Quarterly Smart Contract Distributions</div>
                  <div className="text-muted-foreground text-sm">Automatic payments to your ONFA or MetaMask wallet</div>
                </div>
              </div>
            </div>

            <Card className="bg-accent/10 border-accent/30">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <span className="font-semibold text-foreground">Our Vision</span>
                </div>
                <p className="text-muted-foreground">
                  We're building Metti Art to become a multi-billion dollar enterprise. 
                  As we scale, token holders share in the profits proportionally - 
                  the more the platform grows, the larger your quarterly distributions.
                </p>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="border-primary/30">
              <CardHeader className="border-b border-border">
                <CardTitle className="flex items-center gap-2">
                  <Layers className="w-5 h-5 text-primary" />
                  Token Holder Benefits
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {holderBenefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                      <Award className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 pt-6 border-t border-border">
                  <div className="flex items-center gap-2 mb-3">
                    <Lock className="w-5 h-5 text-primary" />
                    <span className="font-semibold text-foreground">Smart Contract Secured</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    All distributions are automated via smart contract - no intermediaries, 
                    no manual processes. Your tokens, your wallet, your distributions.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Why Metti Art Section */}
      <div className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-foreground">The Platform Behind the Token</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Metti Art is disrupting a centuries-old industry with AI technology
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="hover-elevate">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">
            <Wallet className="w-4 h-4 mr-2" />
            How Token Distributions Work
          </Badge>
          <h2 className="text-3xl font-bold mb-4 text-foreground">Quarterly Profit Sharing</h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-4 gap-4">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary font-bold text-xl">1</span>
                </div>
                <h4 className="font-semibold mb-2 text-foreground">Platform Earns</h4>
                <p className="text-sm text-muted-foreground">Revenue from AI scans, marketplace fees, and services</p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary font-bold text-xl">2</span>
                </div>
                <h4 className="font-semibold mb-2 text-foreground">15% Allocated</h4>
                <p className="text-sm text-muted-foreground">Profits pooled for token holder distribution</p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary font-bold text-xl">3</span>
                </div>
                <h4 className="font-semibold mb-2 text-foreground">Smart Contract</h4>
                <p className="text-sm text-muted-foreground">Calculates each holder's share automatically</p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary font-bold text-xl">4</span>
                </div>
                <h4 className="font-semibold mb-2 text-foreground">Direct to Wallet</h4>
                <p className="text-sm text-muted-foreground">Funds sent to your ONFA or MetaMask quarterly</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Growth Potential */}
      <div className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">
              <BarChart3 className="w-4 h-4 mr-2" />
              Growth Trajectory
            </Badge>
            <h2 className="text-3xl font-bold mb-4 text-foreground">Building a Multi-Billion Enterprise</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our goal is to become the global standard for antique authentication
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { year: "Year 1", revenue: "$425K", milestone: "Platform Launch" },
              { year: "Year 2", revenue: "$2.8M", milestone: "National Expansion" },
              { year: "Year 3", revenue: "$12.5M", milestone: "Global Reach" },
              { year: "Year 5", revenue: "$65M+", milestone: "Market Leader" }
            ].map((projection, index) => (
              <Card key={index} className="hover-elevate">
                <CardContent className="p-6 text-center">
                  <div className="text-sm text-muted-foreground mb-2">{projection.year}</div>
                  <div className="text-2xl font-bold text-primary mb-1">{projection.revenue}</div>
                  <Badge variant="secondary">{projection.milestone}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4 text-primary-foreground">
            Acquire Your METTI Tokens
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Join the token holders who will share in the success of Metti Art. 
            Connect your wallet and acquire tokens today.
          </p>
          
          <Button 
            size="lg" 
            variant="secondary"
            className="text-lg px-8" 
            onClick={() => setShowWalletDialog(true)}
            data-testid="button-acquire-tokens-bottom"
          >
            <Wallet className="w-5 h-5 mr-2" />
            Choose Your Wallet
          </Button>
          
          <div className="flex flex-wrap justify-center gap-8 mt-8 text-primary-foreground/80">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              <span>Smart Contract Secured</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>Quarterly Distributions</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span>Community Governed</span>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="container mx-auto px-4 py-8 text-center text-muted-foreground text-sm">
        <p>
          METTI tokens represent fractional NFT ownership in the Metti Art platform. 
          Token values and distributions are not guaranteed and depend on platform performance. 
          Digital assets involve risk. This is not financial advice.
        </p>
        <p className="mt-2">
          Metti Art - Revolutionizing Antique Authentication Through AI
        </p>
      </div>

      {/* Wallet Selection Dialog */}
      <Dialog open={showWalletDialog} onOpenChange={setShowWalletDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Acquire METTI Tokens</DialogTitle>
            <DialogDescription>
              Choose your wallet and enter the amount of tokens you want to acquire.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            {/* Wallet Selection */}
            <div className="space-y-3">
              <Label>Select Your Wallet</Label>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  type="button"
                  variant={selectedWallet === 'onfa' ? 'default' : 'outline'}
                  className="h-20 flex flex-col gap-2"
                  onClick={() => handleWalletSelect('onfa')}
                  data-testid="button-select-onfa"
                >
                  <Wallet className="w-6 h-6" />
                  <span>ONFA Wallet</span>
                </Button>
                <Button
                  type="button"
                  variant={selectedWallet === 'metamask' ? 'default' : 'outline'}
                  className="h-20 flex flex-col gap-2"
                  onClick={() => handleWalletSelect('metamask')}
                  data-testid="button-select-metamask"
                >
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/3/36/MetaMask_Fox.svg" 
                    alt="MetaMask" 
                    className="w-6 h-6" 
                  />
                  <span>MetaMask</span>
                </Button>
              </div>
            </div>

            {selectedWallet && (
              <>
                {/* Wallet Address */}
                <div className="space-y-2">
                  <Label htmlFor="wallet-address">
                    {selectedWallet === 'onfa' ? 'ONFA' : 'MetaMask'} Wallet Address
                  </Label>
                  <Input
                    id="wallet-address"
                    placeholder="0x..."
                    value={walletAddress}
                    onChange={(e) => setWalletAddress(e.target.value)}
                    data-testid="input-wallet-address"
                  />
                </div>

                {/* Token Amount */}
                <div className="space-y-2">
                  <Label htmlFor="token-amount">Number of Tokens (min. 100)</Label>
                  <Input
                    id="token-amount"
                    type="number"
                    min={100}
                    max={100000}
                    value={tokenAmount}
                    onChange={(e) => setTokenAmount(parseInt(e.target.value) || 0)}
                    data-testid="input-token-amount"
                  />
                </div>

                {/* Summary */}
                <Card className="bg-muted/50">
                  <CardContent className="p-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Price per Token</span>
                      <span className="font-medium">${PRICE_PER_TOKEN.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tokens</span>
                      <span className="font-medium">{tokenAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-border">
                      <span className="font-semibold">Total</span>
                      <span className="font-bold text-primary">
                        ${(tokenAmount * PRICE_PER_TOKEN).toLocaleString()}
                      </span>
                    </div>
                  </CardContent>
                </Card>

                <Button 
                  className="w-full" 
                  onClick={handlePurchase}
                  disabled={!walletAddress || tokenAmount < 100}
                  data-testid="button-confirm-purchase"
                >
                  <Coins className="w-4 h-4 mr-2" />
                  Acquire {tokenAmount.toLocaleString()} METTI Tokens
                </Button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
