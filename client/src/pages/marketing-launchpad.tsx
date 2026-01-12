import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  Palette,
  Video,
  Layout,
  Megaphone,
  Users,
  CheckCircle,
  Circle,
  Image,
  FileText,
  MessageSquare,
  Calendar,
  Globe,
  Share2,
  Mail,
  Target,
  Rocket,
  ClipboardList,
  Download,
  ExternalLink,
  Sparkles,
  Radio,
  Send,
  UserPlus,
  Languages,
  Handshake,
  MapPin,
  Crown,
  Mic
} from "lucide-react";

interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  team: "both" | "us" | "vietnam";
  status: "pending" | "in-progress" | "completed";
}

export default function MarketingLaunchpad() {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    const newChecked = new Set(checkedItems);
    if (newChecked.has(id)) {
      newChecked.delete(id);
    } else {
      newChecked.add(id);
    }
    setCheckedItems(newChecked);
  };

  const visualAssets: ChecklistItem[] = [
    { id: "v1", title: "Professional token/share artwork", description: "High-quality visuals representing ownership shares (not NFT art)", priority: "high", team: "both", status: "pending" },
    { id: "v2", title: "Clean Metti Art logo - PNG format", description: "Transparent background, high resolution (1024x1024 minimum)", priority: "high", team: "both", status: "pending" },
    { id: "v3", title: "Clean Metti Art logo - SVG format", description: "Vector format for scalable use across all media", priority: "high", team: "both", status: "pending" },
    { id: "v4", title: "Logo variations (dark/light)", description: "Versions optimized for both dark and light backgrounds", priority: "medium", team: "both", status: "pending" },
    { id: "v5", title: "Brand color palette document", description: "Primary: Antique Blue, Secondary colors, accent colors with hex codes", priority: "high", team: "both", status: "pending" },
    { id: "v6", title: "Social media templates - Instagram", description: "1080x1080 post, 1080x1920 story templates", priority: "medium", team: "both", status: "pending" },
    { id: "v7", title: "Social media templates - LinkedIn", description: "1200x627 post, 1128x191 banner templates", priority: "medium", team: "us", status: "pending" },
    { id: "v8", title: "Social media templates - Twitter/X", description: "1200x675 post, 1500x500 header templates", priority: "medium", team: "both", status: "pending" },
  ];

  const contentAssets: ChecklistItem[] = [
    { id: "c1", title: "Opportunity overview video", description: "2-3 minute explainer video covering the investment opportunity", priority: "high", team: "both", status: "pending" },
    { id: "c2", title: "Platform demo video", description: "Walkthrough of Metti Art platform features and AI identification", priority: "high", team: "both", status: "pending" },
    { id: "c3", title: "Team introduction video", description: "Meet the founders and key team members", priority: "medium", team: "both", status: "pending" },
    { id: "c4", title: "One-pager PDF for investors", description: "Single page summary with key metrics, tokenomics, and value proposition", priority: "high", team: "us", status: "pending" },
    { id: "c5", title: "FAQ document", description: "Comprehensive answers to common investor and user questions", priority: "high", team: "both", status: "pending" },
    { id: "c6", title: "Success stories/case studies", description: "Real examples of successful identifications and sales (when available)", priority: "low", team: "both", status: "pending" },
    { id: "c7", title: "Press kit", description: "Media-ready assets, company facts, and founder bios", priority: "medium", team: "us", status: "pending" },
  ];

  const pageImprovements: ChecklistItem[] = [
    { id: "p1", title: "Hero section with stronger visuals", description: "Eye-catching imagery that conveys antiques, AI, and investment", priority: "high", team: "both", status: "pending" },
    { id: "p2", title: "Social proof elements", description: "Press mentions, partner logos, testimonials", priority: "high", team: "both", status: "pending" },
    { id: "p3", title: "Team/advisor photos and bios", description: "Professional headshots with credentials and backgrounds", priority: "medium", team: "both", status: "pending" },
    { id: "p4", title: "Countdown timer for launch", description: "Visual countdown to key milestones (token launch, platform launch)", priority: "medium", team: "both", status: "pending" },
    { id: "p5", title: "Animated statistics", description: "Dynamic counters showing platform growth metrics", priority: "low", team: "both", status: "pending" },
    { id: "p6", title: "Interactive tokenomics visualization", description: "Animated pie chart or graph showing token distribution", priority: "low", team: "both", status: "pending" },
  ];

  const marketingTools: ChecklistItem[] = [
    { id: "m1", title: "Social share buttons", description: "Easy sharing to Twitter, LinkedIn, Facebook, WhatsApp", priority: "high", team: "both", status: "pending" },
    { id: "m2", title: "Referral/ambassador tracking links", description: "Unique URLs to track referral performance", priority: "high", team: "both", status: "pending" },
    { id: "m3", title: "Email newsletter signup", description: "Capture interested investor emails for updates", priority: "high", team: "both", status: "pending" },
    { id: "m4", title: "WhatsApp community link", description: "Direct join link to WhatsApp investor community", priority: "medium", team: "vietnam", status: "pending" },
    { id: "m5", title: "Telegram community link", description: "Direct join link to Telegram community", priority: "medium", team: "both", status: "pending" },
    { id: "m6", title: "Discord server setup", description: "Community server for investors and enthusiasts", priority: "low", team: "us", status: "pending" },
  ];

  const teamCoordination: ChecklistItem[] = [
    { id: "t1", title: "Shared marketing calendar", description: "Coordinated schedule for campaigns, posts, and launches", priority: "high", team: "both", status: "pending" },
    { id: "t2", title: "Campaign tracking dashboard", description: "Analytics to measure marketing performance", priority: "medium", team: "both", status: "pending" },
    { id: "t3", title: "Unified messaging document", description: "Key talking points and messaging guidelines for consistency", priority: "high", team: "both", status: "pending" },
    { id: "t4", title: "Weekly sync meetings", description: "Regular US-Vietnam coordination calls", priority: "medium", team: "both", status: "pending" },
    { id: "t5", title: "Content approval workflow", description: "Process for reviewing and approving marketing materials", priority: "medium", team: "both", status: "pending" },
  ];

  const communicationPlan: ChecklistItem[] = [
    { id: "comm1", title: "Twitter/X content calendar", description: "Schedule of daily/weekly posts, announcements, and engagement", priority: "high", team: "both", status: "pending" },
    { id: "comm2", title: "Telegram community posts", description: "Regular updates, announcements, and community engagement", priority: "high", team: "both", status: "pending" },
    { id: "comm3", title: "AMA Session #1 - Founders", description: "Live Q&A with founders explaining the vision and opportunity", priority: "high", team: "us", status: "pending" },
    { id: "comm4", title: "AMA Session #2 - Technical", description: "Deep dive into AI technology and platform features", priority: "medium", team: "both", status: "pending" },
    { id: "comm5", title: "AMA Session #3 - Investment", description: "Focus on tokenomics, profit sharing, and investor benefits", priority: "high", team: "us", status: "pending" },
    { id: "comm6", title: "Weekly Twitter Spaces", description: "Regular live audio discussions with the community", priority: "medium", team: "us", status: "pending" },
    { id: "comm7", title: "Instagram content strategy", description: "Visual content showcasing antiques, AI demos, and behind-the-scenes", priority: "medium", team: "both", status: "pending" },
    { id: "comm8", title: "LinkedIn thought leadership", description: "Professional articles and company updates for business audience", priority: "medium", team: "us", status: "pending" },
    { id: "comm9", title: "YouTube video series", description: "Educational content about antiques, AI, and investing", priority: "low", team: "both", status: "pending" },
    { id: "comm10", title: "Email newsletter schedule", description: "Regular investor updates and platform news", priority: "high", team: "both", status: "pending" },
  ];

  const outreachPlan: ChecklistItem[] = [
    { id: "out1", title: "California VIP contact list", description: "Compile list of art collectors, dealers, and investors in California network", priority: "high", team: "us", status: "pending" },
    { id: "out2", title: "Personal outreach emails - California", description: "Personalized invitations to VIP friends and connections", priority: "high", team: "us", status: "pending" },
    { id: "out3", title: "Art community events - California", description: "Identify and attend local art shows, auctions, and gallery openings", priority: "medium", team: "us", status: "pending" },
    { id: "out4", title: "Asian VIP contact list", description: "Compile list of art collectors, dealers, and investors in Asia network", priority: "high", team: "both", status: "pending" },
    { id: "out5", title: "Personal outreach - Asia connections", description: "Personalized invitations to VIP friends and connections in Asia", priority: "high", team: "both", status: "pending" },
    { id: "out6", title: "Art dealer partnerships", description: "Reach out to established antique dealers for platform partnerships", priority: "high", team: "both", status: "pending" },
    { id: "out7", title: "Gallery owner introductions", description: "Connect with gallery owners who may benefit from AI identification", priority: "medium", team: "us", status: "pending" },
    { id: "out8", title: "Auction house relationships", description: "Build connections with auction houses for potential integrations", priority: "medium", team: "both", status: "pending" },
    { id: "out9", title: "Investor referral program", description: "Incentivize existing investors to bring in new participants", priority: "high", team: "both", status: "pending" },
    { id: "out10", title: "Private investor presentations", description: "Schedule one-on-one or small group presentations for high-value prospects", priority: "high", team: "us", status: "pending" },
  ];

  const vietnameseTranslations: ChecklistItem[] = [
    { id: "vn1", title: "Token offering page - Vietnamese", description: "Full translation of the main investment page", priority: "high", team: "vietnam", status: "pending" },
    { id: "vn2", title: "One-pager PDF - Vietnamese", description: "Investor summary document in Vietnamese", priority: "high", team: "vietnam", status: "pending" },
    { id: "vn3", title: "FAQ document - Vietnamese", description: "All investor questions answered in Vietnamese", priority: "high", team: "vietnam", status: "pending" },
    { id: "vn4", title: "Platform UI - Vietnamese", description: "Translate key interface elements for Vietnamese users", priority: "medium", team: "vietnam", status: "pending" },
    { id: "vn5", title: "Video subtitles - Vietnamese", description: "Add Vietnamese subtitles to all marketing videos", priority: "medium", team: "vietnam", status: "pending" },
    { id: "vn6", title: "Social media templates - Vietnamese", description: "Localized versions of all social media graphics", priority: "medium", team: "vietnam", status: "pending" },
    { id: "vn7", title: "Email templates - Vietnamese", description: "Newsletter and outreach emails in Vietnamese", priority: "medium", team: "vietnam", status: "pending" },
    { id: "vn8", title: "Talking points - Vietnamese", description: "Translated messaging guide for Vietnam team", priority: "high", team: "vietnam", status: "pending" },
    { id: "vn9", title: "Press release - Vietnamese", description: "Official announcement for Vietnamese media", priority: "medium", team: "vietnam", status: "pending" },
    { id: "vn10", title: "Legal disclaimers - Vietnamese", description: "Investment disclaimers and terms in Vietnamese", priority: "high", team: "vietnam", status: "pending" },
  ];

  const allItems = [...visualAssets, ...contentAssets, ...pageImprovements, ...marketingTools, ...teamCoordination, ...communicationPlan, ...outreachPlan, ...vietnameseTranslations];
  const completedCount = checkedItems.size;
  const totalCount = allItems.length;
  const progressPercentage = Math.round((completedCount / totalCount) * 100);

  const renderChecklist = (items: ChecklistItem[], icon: React.ReactNode, title: string, description: string) => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {icon}
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className={`flex items-start gap-3 p-3 rounded-lg border transition-colors ${
              checkedItems.has(item.id) ? "bg-primary/5 border-primary/20" : "bg-muted/30 border-transparent"
            }`}
          >
            <Checkbox
              id={item.id}
              checked={checkedItems.has(item.id)}
              onCheckedChange={() => toggleItem(item.id)}
              className="mt-1"
              data-testid={`checkbox-${item.id}`}
            />
            <div className="flex-1 space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <label
                  htmlFor={item.id}
                  className={`font-medium cursor-pointer ${checkedItems.has(item.id) ? "line-through text-muted-foreground" : "text-foreground"}`}
                >
                  {item.title}
                </label>
                <Badge variant={item.priority === "high" ? "destructive" : item.priority === "medium" ? "default" : "secondary"} className="text-xs">
                  {item.priority}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {item.team === "both" ? "US + VN" : item.team === "us" ? "US" : "Vietnam"}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </div>
            {checkedItems.has(item.id) ? (
              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
            ) : (
              <Circle className="w-5 h-5 text-muted-foreground/30 flex-shrink-0" />
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="icon" data-testid="button-back">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div>
                <h1 className="text-xl font-bold text-foreground">Marketing Launchpad</h1>
                <p className="text-sm text-muted-foreground">Metti Art Token Launch Campaign</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/nft-offering">
                <Button variant="outline" data-testid="button-view-offering">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Token Offering Page
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Rocket className="w-6 h-6 text-primary" />
                    <h2 className="text-2xl font-bold text-foreground">Launch Progress</h2>
                  </div>
                  <p className="text-muted-foreground">
                    Track your marketing preparation across all teams
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-bold text-primary">{progressPercentage}%</div>
                  <div className="text-sm text-muted-foreground">{completedCount} of {totalCount} tasks</div>
                </div>
              </div>
              <Progress value={progressPercentage} className="mt-4 h-3" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                Campaign Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground">The Opportunity</h3>
                  <p className="text-sm text-muted-foreground">
                    Metti Art is raising <span className="font-semibold text-primary">$1,000,000</span> through the sale of 
                    <span className="font-semibold text-primary"> 1,000,000 Metti Art Tokens</span> at $1 each. 
                    This represents 15% of the total supply of 6,666,667 tokens.
                  </p>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground">Token Holder Benefits</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      Quarterly profit share distributions (15% of net revenue)
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      Reduced marketplace transaction fees
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      Priority access to premium auctions
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      Exclusive investor community access
                    </li>
                  </ul>
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-3">
                <h3 className="font-semibold text-foreground">Key Messaging Points</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <Sparkles className="w-5 h-5 text-primary mb-2" />
                    <h4 className="font-medium text-foreground text-sm">AI-Powered Platform</h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      Three-tier AI identification system with 92%+ accuracy for antiques and art
                    </p>
                  </div>
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <Share2 className="w-5 h-5 text-primary mb-2" />
                    <h4 className="font-medium text-foreground text-sm">Fractional Ownership</h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      Own pieces of valuable antiques and art through tokenized shares
                    </p>
                  </div>
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <Globe className="w-5 h-5 text-primary mb-2" />
                    <h4 className="font-medium text-foreground text-sm">Global Marketplace</h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      Fixed-price, auction, and fractional sales for collectors worldwide
                    </p>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <h3 className="font-semibold text-foreground">Revenue Model (for talking points)</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <div className="text-2xl font-bold text-primary">50%</div>
                    <div className="text-xs text-muted-foreground">Auction Commissions</div>
                  </div>
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <div className="text-2xl font-bold text-primary">25%</div>
                    <div className="text-xs text-muted-foreground">Fractional Marketplace</div>
                  </div>
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <div className="text-2xl font-bold text-primary">15%</div>
                    <div className="text-xs text-muted-foreground">Premium Auctions</div>
                  </div>
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <div className="text-2xl font-bold text-primary">10%</div>
                    <div className="text-xs text-muted-foreground">App Subscriptions</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="visual" className="space-y-6">
            <TabsList className="grid grid-cols-4 md:grid-cols-8 w-full h-auto gap-1">
              <TabsTrigger value="visual" className="flex items-center gap-1 text-xs" data-testid="tab-visual">
                <Palette className="w-3 h-3" />
                <span className="hidden sm:inline">Visual</span>
              </TabsTrigger>
              <TabsTrigger value="content" className="flex items-center gap-1 text-xs" data-testid="tab-content">
                <Video className="w-3 h-3" />
                <span className="hidden sm:inline">Content</span>
              </TabsTrigger>
              <TabsTrigger value="page" className="flex items-center gap-1 text-xs" data-testid="tab-page">
                <Layout className="w-3 h-3" />
                <span className="hidden sm:inline">Page</span>
              </TabsTrigger>
              <TabsTrigger value="tools" className="flex items-center gap-1 text-xs" data-testid="tab-tools">
                <Megaphone className="w-3 h-3" />
                <span className="hidden sm:inline">Tools</span>
              </TabsTrigger>
              <TabsTrigger value="comms" className="flex items-center gap-1 text-xs" data-testid="tab-comms">
                <Radio className="w-3 h-3" />
                <span className="hidden sm:inline">Comms</span>
              </TabsTrigger>
              <TabsTrigger value="outreach" className="flex items-center gap-1 text-xs" data-testid="tab-outreach">
                <Handshake className="w-3 h-3" />
                <span className="hidden sm:inline">Outreach</span>
              </TabsTrigger>
              <TabsTrigger value="vietnamese" className="flex items-center gap-1 text-xs" data-testid="tab-vietnamese">
                <Languages className="w-3 h-3" />
                <span className="hidden sm:inline">Vietnamese</span>
              </TabsTrigger>
              <TabsTrigger value="team" className="flex items-center gap-1 text-xs" data-testid="tab-team">
                <Users className="w-3 h-3" />
                <span className="hidden sm:inline">Team</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="visual">
              {renderChecklist(
                visualAssets,
                <Image className="w-5 h-5 text-primary" />,
                "Visual Assets",
                "Professional graphics, logos, and templates for consistent branding"
              )}
            </TabsContent>

            <TabsContent value="content">
              {renderChecklist(
                contentAssets,
                <FileText className="w-5 h-5 text-primary" />,
                "Content Assets",
                "Videos, documents, and materials to communicate the opportunity"
              )}
            </TabsContent>

            <TabsContent value="page">
              {renderChecklist(
                pageImprovements,
                <Layout className="w-5 h-5 text-primary" />,
                "Token Offering Page Improvements",
                "Enhancements to make the investment page more compelling"
              )}
            </TabsContent>

            <TabsContent value="tools">
              {renderChecklist(
                marketingTools,
                <Megaphone className="w-5 h-5 text-primary" />,
                "Marketing Tools",
                "Systems to capture leads, track referrals, and build community"
              )}
            </TabsContent>

            <TabsContent value="comms">
              {renderChecklist(
                communicationPlan,
                <Radio className="w-5 h-5 text-primary" />,
                "Communication Plan",
                "AMAs, social media posts, and community engagement schedule"
              )}
            </TabsContent>

            <TabsContent value="outreach">
              {renderChecklist(
                outreachPlan,
                <Handshake className="w-5 h-5 text-primary" />,
                "VIP Outreach (California & Asia)",
                "Personal connections, art community events, and investor introductions"
              )}
            </TabsContent>

            <TabsContent value="vietnamese">
              {renderChecklist(
                vietnameseTranslations,
                <Languages className="w-5 h-5 text-primary" />,
                "Vietnamese Translations",
                "Localized content and materials for the Vietnam market"
              )}
            </TabsContent>

            <TabsContent value="team">
              {renderChecklist(
                teamCoordination,
                <Users className="w-5 h-5 text-primary" />,
                "Team Coordination (US + Vietnam)",
                "Processes and tools to keep both teams aligned and effective"
              )}
            </TabsContent>
          </Tabs>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-primary" />
                Unified Talking Points
              </CardTitle>
              <CardDescription>Key messages for consistent communication across all channels</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">The Elevator Pitch (30 seconds)</h3>
                  <div className="p-4 bg-muted/30 rounded-lg text-sm text-muted-foreground italic">
                    "Metti Art is an AI-powered marketplace where anyone can buy, sell, and invest in antiques and art. 
                    Our three-tier AI system identifies and values items with over 92% accuracy. We're raising $1M to 
                    accelerate growth, and token holders receive 15% of quarterly profits plus exclusive benefits."
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">Why Now?</h3>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      AI technology has reached the accuracy level needed for reliable identification
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      $50B+ antiques market is fragmented and lacks trusted online platforms
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      Fractional ownership unlocks access for everyday investors
                    </li>
                  </ul>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">Handling Common Questions</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg space-y-2">
                    <h4 className="font-medium text-foreground text-sm">Q: How do I receive profit distributions?</h4>
                    <p className="text-xs text-muted-foreground">
                      A: Quarterly distributions are sent automatically to your registered wallet via smart contract. 
                      Your share is proportional to your token holdings.
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg space-y-2">
                    <h4 className="font-medium text-foreground text-sm">Q: How accurate is the AI identification?</h4>
                    <p className="text-xs text-muted-foreground">
                      A: Our three-tier system (Nyckel AI + Google Lens + GPT-4 Vision) achieves 92%+ accuracy 
                      by cross-referencing multiple AI engines.
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg space-y-2">
                    <h4 className="font-medium text-foreground text-sm">Q: What's the minimum investment?</h4>
                    <p className="text-xs text-muted-foreground">
                      A: Tokens are priced at $1 each with a minimum purchase of 100 tokens ($100). 
                      This makes ownership accessible to everyone.
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg space-y-2">
                    <h4 className="font-medium text-foreground text-sm">Q: When does the token launch?</h4>
                    <p className="text-xs text-muted-foreground">
                      A: Join our mailing list to be notified of the exact launch date. 
                      Early registrants will have priority access.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Suggested Launch Timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { week: "Week 1-2", title: "Asset Collection", tasks: "Gather logos, create brand guidelines, prepare visual templates" },
                  { week: "Week 2-3", title: "Content Creation", tasks: "Produce videos, write FAQ, finalize one-pager" },
                  { week: "Week 3-4", title: "Page Enhancement", tasks: "Implement hero visuals, add social proof, team bios" },
                  { week: "Week 4-5", title: "Tool Setup", tasks: "Configure email capture, referral tracking, community links" },
                  { week: "Week 5-6", title: "Soft Launch", tasks: "Limited release to test communities, gather feedback" },
                  { week: "Week 6+", title: "Full Launch", tasks: "Public marketing campaign, press outreach, community growth" },
                ].map((phase, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg">
                    <div className="w-24 flex-shrink-0">
                      <Badge variant="outline" className="font-mono">{phase.week}</Badge>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">{phase.title}</h4>
                      <p className="text-sm text-muted-foreground">{phase.tasks}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="text-center py-8">
            <p className="text-sm text-muted-foreground mb-4">
              This page is a living document. Check items as they're completed to track progress.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link href="/nft-offering">
                <Button data-testid="button-view-offering-bottom">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Token Offering Page
                </Button>
              </Link>
              <Link href="/">
                <Button variant="outline" data-testid="button-back-home">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
