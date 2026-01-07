import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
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
  Building2,
  Scale,
  Clock,
  Target,
  Award,
  LineChart,
  Layers,
  Lock
} from "lucide-react";

export default function MettiInvestment() {
  const features = [
    {
      icon: Brain,
      title: "Three-Tier AI Authentication",
      description: "Our proprietary cascade system combines Nyckel neural networks, Google Lens, and GPT-4 Vision for 92%+ accuracy"
    },
    {
      icon: Zap,
      title: "Instant Results",
      description: "What takes human experts days, our AI delivers in seconds - enabling massive scale"
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "24/7 authentication accessible anywhere in the world via mobile app"
    },
    {
      icon: Shield,
      title: "Fraud Prevention",
      description: "Trained on thousands of authentic and counterfeit samples to protect buyers"
    }
  ];

  const advantages = [
    {
      competitor: "Christie's & Sotheby's",
      theirWay: "Human experts charge $500+ per authentication, weeks of wait time, limited to major cities",
      ourWay: "AI authentication in seconds for a fraction of the cost, accessible globally via smartphone"
    },
    {
      competitor: "eBay & Online Marketplaces",
      theirWay: "No authentication - buyers take all the risk, rampant counterfeits, no trust",
      ourWay: "Every item verified by AI before listing, confidence scores displayed, buyer protection"
    },
    {
      competitor: "Traditional Appraisers",
      theirWay: "Expensive hourly rates, geographic limitations, subjective opinions, no scalability",
      ourWay: "Consistent AI analysis, unlimited scale, continuous learning from new data"
    }
  ];

  const tokenomics = [
    { label: "Token Symbol", value: "METTI" },
    { label: "Total Supply", value: "10,000,000" },
    { label: "Available for Sale", value: "4,000,000 (40%)" },
    { label: "Team & Advisors", value: "2,000,000 (20%)" },
    { label: "Platform Development", value: "2,500,000 (25%)" },
    { label: "Community Rewards", value: "1,500,000 (15%)" }
  ];

  const revenueStreams = [
    { source: "AI Scan Subscriptions", percentage: 35, color: "bg-blue-500" },
    { source: "Marketplace Commissions", percentage: 30, color: "bg-green-500" },
    { source: "Fractional Asset Fees", percentage: 20, color: "bg-purple-500" },
    { source: "Enterprise/API Licensing", percentage: 15, color: "bg-orange-500" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900/10 via-transparent to-orange-900/10" />
        
        <div className="container mx-auto px-4 py-16 relative z-10">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0 px-4 py-1">
              <Sparkles className="w-4 h-4 mr-2" />
              Fractional Ownership Opportunity
            </Badge>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-center mb-6 bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-200 bg-clip-text text-transparent">
            Own a Piece of the Future
          </h1>
          
          <p className="text-xl md:text-2xl text-center text-slate-300 max-w-3xl mx-auto mb-8">
            Invest in Metti Art - the AI-powered platform revolutionizing the $50 billion antiques market
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Button size="lg" className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-lg px-8" data-testid="button-invest-onfa">
              <Wallet className="w-5 h-5 mr-2" />
              Invest with ONFA
            </Button>
            <Button size="lg" variant="outline" className="border-amber-500 text-amber-400 hover:bg-amber-500/10 text-lg px-8" data-testid="button-invest-metamask">
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/36/MetaMask_Fox.svg" alt="MetaMask" className="w-5 h-5 mr-2" />
              Connect MetaMask
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-amber-400">$50B+</div>
                <div className="text-slate-400 text-sm">Market Size</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-green-400">92%</div>
                <div className="text-slate-400 text-sm">AI Accuracy</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-blue-400">3-Tier</div>
                <div className="text-slate-400 text-sm">AI System</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-purple-400">2x/Year</div>
                <div className="text-slate-400 text-sm">Profit Distribution</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Why Invest Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Invest in Metti Art?</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Be part of the AI revolution that's disrupting a centuries-old industry dominated by gatekeepers
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="bg-slate-800/50 border-slate-700 hover:border-amber-500/50 transition-colors">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-amber-400" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* AI Revolution Section */}
      <div className="bg-gradient-to-r from-amber-900/20 via-orange-900/20 to-amber-900/20 py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30 mb-4">
                <Brain className="w-4 h-4 mr-2" />
                Revolutionary Technology
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                The AI That's Changing Everything
              </h2>
              <p className="text-slate-300 mb-6 leading-relaxed">
                For centuries, authenticating antiques and luxury goods required expensive human experts 
                with decades of specialized knowledge. This created an exclusive market where only the 
                wealthy could participate with confidence.
              </p>
              <p className="text-slate-300 mb-6 leading-relaxed">
                <strong className="text-amber-400">Metti Art changes everything.</strong> Our three-tier 
                AI system democratizes authentication, making it accessible to everyone. We're not just 
                competing with auction houses - we're making them obsolete.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold">Nyckel Neural Network</div>
                    <div className="text-slate-400 text-sm">Custom-trained on authenticated antiques and known fakes</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold">Google Lens Integration</div>
                    <div className="text-slate-400 text-sm">Fallback visual search for items outside our specialty</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold">GPT-4 Vision Analysis</div>
                    <div className="text-slate-400 text-sm">Detailed descriptions, historical context, and valuations</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-2xl blur-3xl" />
              <Card className="relative bg-slate-800/80 border-slate-700 overflow-hidden">
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center mb-4">
                      <Brain className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold">AI Authentication Flow</h3>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 rounded-lg bg-slate-700/50">
                      <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold">1</div>
                      <div>
                        <div className="font-semibold">Upload Image</div>
                        <div className="text-slate-400 text-sm">User captures photo of item</div>
                      </div>
                    </div>
                    <ArrowRight className="w-6 h-6 mx-auto text-slate-500" />
                    <div className="flex items-center gap-4 p-4 rounded-lg bg-slate-700/50">
                      <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold">2</div>
                      <div>
                        <div className="font-semibold">AI Analysis</div>
                        <div className="text-slate-400 text-sm">Three-tier cascade processing</div>
                      </div>
                    </div>
                    <ArrowRight className="w-6 h-6 mx-auto text-slate-500" />
                    <div className="flex items-center gap-4 p-4 rounded-lg bg-slate-700/50">
                      <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 font-bold">3</div>
                      <div>
                        <div className="font-semibold">Instant Results</div>
                        <div className="text-slate-400 text-sm">Confidence score + valuation</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Competitive Advantages */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <Badge className="bg-red-500/20 text-red-400 border-red-500/30 mb-4">
            <Target className="w-4 h-4 mr-2" />
            Competitive Analysis
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why We Win</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            See how Metti Art disrupts the established players in the antiques and collectibles market
          </p>
        </div>

        <div className="space-y-6">
          {advantages.map((advantage, index) => (
            <Card key={index} className="bg-slate-800/50 border-slate-700 overflow-hidden">
              <CardContent className="p-0">
                <div className="grid md:grid-cols-3">
                  <div className="p-6 bg-slate-700/50 flex items-center justify-center">
                    <div className="text-center">
                      <Building2 className="w-8 h-8 mx-auto mb-2 text-slate-400" />
                      <div className="font-bold text-lg">{advantage.competitor}</div>
                    </div>
                  </div>
                  <div className="p-6 border-l border-slate-700">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center">
                        <span className="text-red-400 text-xs font-bold">X</span>
                      </div>
                      <span className="text-slate-400 text-sm font-semibold">Their Way</span>
                    </div>
                    <p className="text-slate-300">{advantage.theirWay}</p>
                  </div>
                  <div className="p-6 border-l border-slate-700 bg-gradient-to-r from-green-900/20 to-transparent">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                      </div>
                      <span className="text-green-400 text-sm font-semibold">Metti Art Way</span>
                    </div>
                    <p className="text-slate-300">{advantage.ourWay}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Revenue Distribution */}
      <div className="bg-slate-800/50 py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30 mb-4">
                <BarChart3 className="w-4 h-4 mr-2" />
                Revenue Model
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Transparent Profit Sharing
              </h2>
              <p className="text-slate-300 mb-6 leading-relaxed">
                As a METTI token holder, you receive your share of platform profits distributed 
                directly to your ONFA or MetaMask wallet. No intermediaries, no delays - 
                just transparent, automated distributions via smart contract.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <Scale className="w-5 h-5 text-amber-400" />
                  <span><strong className="text-amber-400">Bi-Annual Audits:</strong> Independent verification of all revenues</span>
                </div>
                <div className="flex items-center gap-3">
                  <Lock className="w-5 h-5 text-amber-400" />
                  <span><strong className="text-amber-400">Smart Contract:</strong> Automated, trustless distribution</span>
                </div>
                <div className="flex items-center gap-3">
                  <Wallet className="w-5 h-5 text-amber-400" />
                  <span><strong className="text-amber-400">Direct to Wallet:</strong> ONFA or MetaMask compatible</span>
                </div>
              </div>

              <Card className="bg-slate-700/50 border-slate-600">
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-4">Revenue Streams</h4>
                  <div className="space-y-3">
                    {revenueStreams.map((stream, index) => (
                      <div key={index}>
                        <div className="flex justify-between text-sm mb-1">
                          <span>{stream.source}</span>
                          <span className="text-slate-400">{stream.percentage}%</span>
                        </div>
                        <Progress value={stream.percentage} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card className="bg-gradient-to-br from-amber-900/30 to-orange-900/30 border-amber-500/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Layers className="w-5 h-5 text-amber-400" />
                    Token Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {tokenomics.map((item, index) => (
                      <div key={index} className="flex justify-between items-center p-3 rounded-lg bg-slate-800/50">
                        <span className="text-slate-300">{item.label}</span>
                        <span className="font-mono font-bold text-amber-400">{item.value}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 p-4 rounded-lg bg-green-900/30 border border-green-500/30">
                    <div className="flex items-center gap-2 mb-2">
                      <Award className="w-5 h-5 text-green-400" />
                      <span className="font-semibold text-green-400">Holder Benefits</span>
                    </div>
                    <ul className="text-sm text-slate-300 space-y-1">
                      <li>Proportional profit share (2x yearly)</li>
                      <li>Governance voting rights</li>
                      <li>Priority access to new features</li>
                      <li>Reduced marketplace fees</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Growth Projections */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 mb-4">
            <LineChart className="w-4 h-4 mr-2" />
            Financial Projections
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Growth Trajectory</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Conservative projections based on market analysis and industry benchmarks
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            { year: "Year 1", users: "50K", revenue: "$425K", status: "Foundation" },
            { year: "Year 2", users: "200K", revenue: "$2.8M", status: "Growth" },
            { year: "Year 3", users: "750K", revenue: "$12.5M", status: "Scale" },
            { year: "Year 5", users: "2.5M", revenue: "$65M", status: "Maturity" }
          ].map((projection, index) => (
            <Card key={index} className="bg-slate-800/50 border-slate-700 hover:border-blue-500/50 transition-all hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="text-sm text-slate-400 mb-2">{projection.year}</div>
                <div className="text-3xl font-bold text-blue-400 mb-1">{projection.revenue}</div>
                <div className="text-lg text-slate-300 mb-2">{projection.users} Users</div>
                <Badge variant="outline" className="border-slate-600">
                  {projection.status}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-amber-600 to-orange-600 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Join the Revolution
          </h2>
          <p className="text-xl text-amber-100 max-w-2xl mx-auto mb-8">
            Don't miss your chance to own a piece of the platform that's democratizing 
            the antiques market. Early investors benefit the most.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Button size="lg" className="bg-white text-amber-600 hover:bg-amber-50 text-lg px-8" data-testid="button-invest-now">
              <Wallet className="w-5 h-5 mr-2" />
              Invest Now
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-8" data-testid="button-download-whitepaper">
              Download Whitepaper
            </Button>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 text-amber-100">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              <span>Smart Contract Secured</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>2x Yearly Distributions</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span>Community Governed</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="container mx-auto px-4 py-8 text-center text-slate-500 text-sm">
        <p>
          Investment involves risk. Past performance is not indicative of future results. 
          Cryptocurrency and token investments are highly volatile.
        </p>
        <p className="mt-2">
          Metti Art - Revolutionizing Antique Authentication Through AI
        </p>
      </div>
    </div>
  );
}
