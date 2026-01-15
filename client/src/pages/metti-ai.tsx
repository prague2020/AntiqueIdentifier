import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  ArrowDown,
  Clock,
  Award,
  Layers,
  Lock,
  Coins,
  ArrowLeft,
  Target,
  Briefcase,
  Camera,
  Package,
  Store,
  Gavel,
  PieChart,
  DollarSign,
  Smartphone,
  Building2,
  Lightbulb,
  Network,
  ShieldCheck,
  Sparkles,
  Eye,
  RefreshCw,
  Scale,
  FileText,
  Upload,
  ClipboardList,
  Languages
} from "lucide-react";
import { Link } from "wouter";

type Language = 'en' | 'vi';

const translations = {
  en: {
    platformToken: "Platform Token",
    heroTitle: "BUY Metti Art Tokens",
    heroSubtitle: "Own tokens in the AI platform revolutionizing the $50 billion antiques market. Token holders receive quarterly profit distributions directly to their wallet.",
    buyTokens: "Buy Metti Art Tokens",
    tokenRaiseTarget: "Token Raise Target",
    profitSharePool: "Profit Share Pool",
    yearlyDistributions: "Yearly Distributions",
    aiAccuracy: "AI Accuracy",
    tokenDetails: "Token Details",
    whatYoureGetting: "What You're Getting",
    tokenDetailsDesc: "Metti Art Tokens represent ownership in the Metti Art platform ecosystem. Each token entitles you to a proportional share of the platform's quarterly profit distributions, reduced transaction fees, and exclusive access to premium features.",
    tokenPrice: "Token Price",
    perToken: "per token",
    publicSale: "Public Sale",
    tokens: "tokens",
    totalSupply: "Total Supply",
    profitShare: "Profit Share",
    ofNetRevenue: "of net revenue",
    minimum: "Minimum",
    holderBenefitsTitle: "Token Holder Benefits",
    benefit1: "Quarterly profit distributions via smart contract",
    benefit2: "Priority access to new features and services",
    benefit3: "Reduced marketplace transaction fees",
    benefit4: "Exclusive investor community access",
    benefit5: "Early access to fractional asset offerings",
    benefit6: "Staking rewards for long-term holders",
    tokenDistribution: "Token Distribution",
    distributionDesc: "Fair allocation designed for long-term value creation",
    publicSaleDesc: "Available for public purchase at $1 per token",
    platformDevelopment: "Platform Development",
    platformDevDesc: "Ongoing platform improvements and features",
    teamAdvisors: "Team & Advisors",
    teamDesc: "Core team with 4-year vesting, 1-year cliff",
    communityRewards: "Community Rewards",
    communityDesc: "User incentives and loyalty programs",
    reserve: "Reserve",
    reserveDesc: "Future partnerships and opportunities",
    howItWorks: "How It Works",
    howItWorksDesc: "Simple steps to start earning from the antiques market",
    step1Title: "Buy Tokens",
    step1Desc: "Purchase Metti Art Tokens using your preferred wallet",
    step2Title: "Hold & Earn",
    step2Desc: "Receive quarterly distributions proportional to your holdings",
    step3Title: "Benefit",
    step3Desc: "Enjoy reduced fees, priority access, and community perks",
    thePlatform: "The Platform",
    platformDesc: "A comprehensive ecosystem for antiques and art",
    aiIdentification: "AI Identification",
    aiIdentificationDesc: "Three-tier AI system (Nyckel + Google Lens + GPT-4) provides 92%+ accuracy in identifying and valuing antiques.",
    marketplace: "Marketplace",
    marketplaceDesc: "Buy and sell antiques through fixed-price listings, auctions, and fractional ownership opportunities.",
    inventoryManagement: "Inventory Management",
    inventoryDesc: "Professional tools for dealers to catalog, track, and list their collections with AI assistance.",
    fractionalOwnership: "Fractional Ownership",
    fractionalDesc: "Own shares in high-value antiques and art pieces, making premium items accessible to all investors.",
    brandAuthentication: "Brand Authentication",
    brandAuthDesc: "Specialized AI for detecting counterfeit luxury goods with high accuracy fraud detection.",
    mobileApps: "Mobile Apps",
    mobileAppsDesc: "Native iOS and Android apps for on-the-go identification, inventory management, and trading.",
    revenueModel: "Revenue Model",
    revenueModelDesc: "Diversified income streams powering your profit distributions",
    auctionCommissions: "Auction Commissions",
    auctionCommissionsDesc: "Platform fees on auction sales",
    fractionalMarketplace: "Fractional Marketplace",
    fractionalMarketplaceDesc: "Fees on fractional trades",
    premiumAuctions: "Premium Auctions",
    premiumAuctionsDesc: "Featured listing fees",
    appSubscriptions: "App Subscriptions",
    appSubscriptionsDesc: "Premium dealer features",
    tokenomics: "Tokenomics",
    tokenomicsDesc: "Transparent token economics designed for sustainable growth",
    vestingSchedule: "Vesting Schedule",
    teamVesting: "Team: 4-year vesting with 1-year cliff",
    advisorVesting: "Advisors: 2-year vesting with 6-month cliff",
    communityVesting: "Community: 36-month gradual release",
    publicNoVesting: "Public Sale: No lock-up period",
    profitDistribution: "Profit Distribution",
    profitDistributionDesc: "15% of net revenue distributed quarterly to token holders proportional to their holdings. Smart contract ensures transparent, automatic distributions.",
    investmentHighlights: "Investment Highlights",
    investmentDesc: "Key factors that make Metti Art an attractive opportunity",
    marketOpportunity: "Market Opportunity",
    marketOpportunityDesc: "The $50B+ antiques market is fragmented, underserved by technology, and ripe for AI disruption. No major platform combines AI authentication with marketplace and fractional ownership.",
    verticalIntegration: "Vertical Integration",
    verticalIntegrationDesc: "Authentication feeds directly into marketplace listings. Inventory management creates switching costs. Fractional ownership creates long-term engagement.",
    firstMoverAdvantage: "First-Mover Advantage",
    firstMoverAdvantageDesc: "No major competitor offers AI-powered authentication + marketplace + fractional ownership in one platform. Early brand partnerships create defensible moats.",
    ctaTitle: "Buy Your Metti Art Tokens",
    ctaSubtitle: "Join the token holders who will share in the success of Metti Art. Connect your wallet and buy tokens today.",
    chooseWallet: "Choose Your Wallet",
    smartContractSecured: "Smart Contract Secured",
    quarterlyDistributions: "Quarterly Distributions",
    communityGoverned: "Community Governed",
    disclaimer: "Metti Art Tokens represent ownership shares in the Metti Art platform. Token values and distributions are not guaranteed and depend on platform performance. Digital assets involve risk. This is not financial advice. Projections are estimates based on market research and industry benchmarks. Actual results may vary.",
    disclaimerTagline: "Metti Art - Revolutionizing Antique Authentication Through AI",
    dialogTitle: "Buy Metti Art Tokens",
    dialogDesc: "Choose your wallet and enter the amount of tokens you want to buy.",
    selectWallet: "Select Your Wallet",
    onfaWallet: "ONFA Wallet",
    metaMask: "MetaMask",
    walletAddress: "Wallet Address",
    numberOfTokens: "Number of Tokens (min. 100)",
    pricePerToken: "Price per Token",
    total: "Total",
    buyTokensButton: "Buy Metti Art Tokens",
    backToAsset: "Back to Asset",
    marketingLaunchpad: "Marketing Launchpad",
    platformTokenBadge: "Platform Token",
    marketSize: "Market Size",
    marketSizeValue: "$50B+",
    growthRate: "Growth Rate",
    annuallyLabel: "annually",
    targetUsers: "Target Users",
    targetUsersValue: "Dealers & Collectors",
    globalReach: "Global Reach",
    globalReachValue: "Worldwide",
    ofRevenue: "of revenue",
    tokenOfferingRounds: "Token Offering Rounds",
    round: "Round",
    currentRound: "CURRENT",
    upcoming: "Upcoming",
    completed: "Completed",
    pricePerTokenLabel: "Price per Token",
    tokensAvailable: "Tokens Available",
    sold: "Sold",
    round1Bonus: "Early Investor Bonus",
    round2Bonus: "Growth Phase",
    round3Bonus: "Final Round"
  },
  vi: {
    platformToken: "Token Nền Tảng",
    heroTitle: "MUA Token Metti Art",
    heroSubtitle: "Sở hữu token trong nền tảng AI đang cách mạng hóa thị trường đồ cổ trị giá 50 tỷ đô la. Chủ sở hữu token nhận được phân phối lợi nhuận hàng quý trực tiếp vào ví của họ.",
    buyTokens: "Mua Token Metti Art",
    tokenRaiseTarget: "Mục Tiêu Huy Động",
    profitSharePool: "Quỹ Chia Sẻ Lợi Nhuận",
    yearlyDistributions: "Phân Phối Hàng Năm",
    aiAccuracy: "Độ Chính Xác AI",
    tokenDetails: "Chi Tiết Token",
    whatYoureGetting: "Những Gì Bạn Nhận Được",
    tokenDetailsDesc: "Token Metti Art đại diện cho quyền sở hữu trong hệ sinh thái nền tảng Metti Art. Mỗi token cho phép bạn nhận phần chia lợi nhuận hàng quý theo tỷ lệ, giảm phí giao dịch và quyền truy cập độc quyền vào các tính năng cao cấp.",
    tokenPrice: "Giá Token",
    perToken: "mỗi token",
    publicSale: "Bán Công Khai",
    tokens: "token",
    totalSupply: "Tổng Cung",
    profitShare: "Chia Sẻ Lợi Nhuận",
    ofNetRevenue: "doanh thu ròng",
    minimum: "Tối Thiểu",
    holderBenefitsTitle: "Quyền Lợi Chủ Sở Hữu Token",
    benefit1: "Phân phối lợi nhuận hàng quý qua hợp đồng thông minh",
    benefit2: "Ưu tiên truy cập các tính năng và dịch vụ mới",
    benefit3: "Giảm phí giao dịch trên thị trường",
    benefit4: "Truy cập cộng đồng nhà đầu tư độc quyền",
    benefit5: "Truy cập sớm các đợt phát hành tài sản phân đoạn",
    benefit6: "Phần thưởng staking cho người nắm giữ dài hạn",
    tokenDistribution: "Phân Phối Token",
    distributionDesc: "Phân bổ công bằng được thiết kế để tạo giá trị dài hạn",
    publicSaleDesc: "Có sẵn để mua công khai với giá $1 mỗi token",
    platformDevelopment: "Phát Triển Nền Tảng",
    platformDevDesc: "Cải tiến và tính năng nền tảng liên tục",
    teamAdvisors: "Đội Ngũ & Cố Vấn",
    teamDesc: "Đội ngũ cốt lõi với vesting 4 năm, cliff 1 năm",
    communityRewards: "Phần Thưởng Cộng Đồng",
    communityDesc: "Khuyến khích người dùng và chương trình khách hàng thân thiết",
    reserve: "Dự Trữ",
    reserveDesc: "Đối tác và cơ hội trong tương lai",
    howItWorks: "Cách Thức Hoạt Động",
    howItWorksDesc: "Các bước đơn giản để bắt đầu kiếm tiền từ thị trường đồ cổ",
    step1Title: "Mua Token",
    step1Desc: "Mua Token Metti Art bằng ví ưa thích của bạn",
    step2Title: "Giữ & Kiếm Tiền",
    step2Desc: "Nhận phân phối hàng quý tỷ lệ với số token nắm giữ",
    step3Title: "Hưởng Lợi",
    step3Desc: "Tận hưởng phí giảm, quyền truy cập ưu tiên và đặc quyền cộng đồng",
    thePlatform: "Nền Tảng",
    platformDesc: "Một hệ sinh thái toàn diện cho đồ cổ và nghệ thuật",
    aiIdentification: "Nhận Dạng AI",
    aiIdentificationDesc: "Hệ thống AI ba tầng (Nyckel + Google Lens + GPT-4) cung cấp độ chính xác 92%+ trong việc nhận dạng và định giá đồ cổ.",
    marketplace: "Thị Trường",
    marketplaceDesc: "Mua và bán đồ cổ thông qua danh sách giá cố định, đấu giá và cơ hội sở hữu phân đoạn.",
    inventoryManagement: "Quản Lý Kho",
    inventoryDesc: "Công cụ chuyên nghiệp cho các đại lý để lập danh mục, theo dõi và liệt kê bộ sưu tập của họ với sự hỗ trợ của AI.",
    fractionalOwnership: "Sở Hữu Phân Đoạn",
    fractionalDesc: "Sở hữu cổ phần trong các món đồ cổ và tác phẩm nghệ thuật có giá trị cao, giúp các mặt hàng cao cấp trở nên dễ tiếp cận với tất cả nhà đầu tư.",
    brandAuthentication: "Xác Thực Thương Hiệu",
    brandAuthDesc: "AI chuyên biệt để phát hiện hàng xa xỉ giả với độ chính xác cao trong phát hiện gian lận.",
    mobileApps: "Ứng Dụng Di Động",
    mobileAppsDesc: "Ứng dụng iOS và Android gốc để nhận dạng, quản lý kho và giao dịch khi di chuyển.",
    revenueModel: "Mô Hình Doanh Thu",
    revenueModelDesc: "Các nguồn thu nhập đa dạng cung cấp phân phối lợi nhuận của bạn",
    auctionCommissions: "Hoa Hồng Đấu Giá",
    auctionCommissionsDesc: "Phí nền tảng trên doanh số đấu giá",
    fractionalMarketplace: "Thị Trường Phân Đoạn",
    fractionalMarketplaceDesc: "Phí giao dịch phân đoạn",
    premiumAuctions: "Đấu Giá Cao Cấp",
    premiumAuctionsDesc: "Phí danh sách nổi bật",
    appSubscriptions: "Đăng Ký Ứng Dụng",
    appSubscriptionsDesc: "Tính năng đại lý cao cấp",
    tokenomics: "Tokenomics",
    tokenomicsDesc: "Kinh tế token minh bạch được thiết kế cho tăng trưởng bền vững",
    vestingSchedule: "Lịch Trình Vesting",
    teamVesting: "Đội ngũ: Vesting 4 năm với cliff 1 năm",
    advisorVesting: "Cố vấn: Vesting 2 năm với cliff 6 tháng",
    communityVesting: "Cộng đồng: Phát hành dần trong 36 tháng",
    publicNoVesting: "Bán công khai: Không có thời gian khóa",
    profitDistribution: "Phân Phối Lợi Nhuận",
    profitDistributionDesc: "15% doanh thu ròng được phân phối hàng quý cho chủ sở hữu token theo tỷ lệ nắm giữ. Hợp đồng thông minh đảm bảo phân phối minh bạch, tự động.",
    investmentHighlights: "Điểm Nổi Bật Đầu Tư",
    investmentDesc: "Các yếu tố chính làm cho Metti Art trở thành cơ hội hấp dẫn",
    marketOpportunity: "Cơ Hội Thị Trường",
    marketOpportunityDesc: "Thị trường đồ cổ trị giá $50B+ bị phân mảnh, thiếu công nghệ và sẵn sàng cho sự gián đoạn AI. Không có nền tảng lớn nào kết hợp xác thực AI với thị trường và sở hữu phân đoạn.",
    verticalIntegration: "Tích Hợp Dọc",
    verticalIntegrationDesc: "Xác thực kết nối trực tiếp vào danh sách thị trường. Quản lý kho tạo ra chi phí chuyển đổi. Sở hữu phân đoạn tạo ra sự tương tác dài hạn.",
    firstMoverAdvantage: "Lợi Thế Người Đi Đầu",
    firstMoverAdvantageDesc: "Không có đối thủ lớn nào cung cấp xác thực AI + thị trường + sở hữu phân đoạn trong một nền tảng. Các đối tác thương hiệu sớm tạo ra hào bảo vệ.",
    ctaTitle: "Mua Token Metti Art Của Bạn",
    ctaSubtitle: "Tham gia cùng các chủ sở hữu token sẽ chia sẻ thành công của Metti Art. Kết nối ví của bạn và mua token ngay hôm nay.",
    chooseWallet: "Chọn Ví Của Bạn",
    smartContractSecured: "Bảo Mật Hợp Đồng Thông Minh",
    quarterlyDistributions: "Phân Phối Hàng Quý",
    communityGoverned: "Cộng Đồng Quản Lý",
    disclaimer: "Token Metti Art đại diện cho cổ phần sở hữu trong nền tảng Metti Art. Giá trị token và phân phối không được đảm bảo và phụ thuộc vào hiệu suất nền tảng. Tài sản số có rủi ro. Đây không phải là lời khuyên tài chính. Các dự báo là ước tính dựa trên nghiên cứu thị trường và tiêu chuẩn ngành. Kết quả thực tế có thể khác.",
    disclaimerTagline: "Metti Art - Cách Mạng Hóa Xác Thực Đồ Cổ Thông Qua AI",
    dialogTitle: "Mua Token Metti Art",
    dialogDesc: "Chọn ví của bạn và nhập số lượng token bạn muốn mua.",
    selectWallet: "Chọn Ví Của Bạn",
    onfaWallet: "Ví ONFA",
    metaMask: "MetaMask",
    walletAddress: "Địa Chỉ Ví",
    numberOfTokens: "Số Lượng Token (tối thiểu 100)",
    pricePerToken: "Giá Mỗi Token",
    total: "Tổng Cộng",
    buyTokensButton: "Mua Token Metti Art",
    backToAsset: "Quay Lại Tài Sản",
    marketingLaunchpad: "Bệ Phóng Marketing",
    platformTokenBadge: "Token Nền Tảng",
    marketSize: "Quy Mô Thị Trường",
    marketSizeValue: "$50B+",
    growthRate: "Tỷ Lệ Tăng Trưởng",
    annuallyLabel: "hàng năm",
    targetUsers: "Người Dùng Mục Tiêu",
    targetUsersValue: "Đại Lý & Nhà Sưu Tập",
    globalReach: "Phạm Vi Toàn Cầu",
    globalReachValue: "Toàn Thế Giới",
    ofRevenue: "doanh thu",
    tokenOfferingRounds: "Các Vòng Phát Hành Token",
    round: "Vòng",
    currentRound: "HIỆN TẠI",
    upcoming: "Sắp Tới",
    completed: "Hoàn Thành",
    pricePerTokenLabel: "Giá Mỗi Token",
    tokensAvailable: "Token Khả Dụng",
    sold: "Đã Bán",
    round1Bonus: "Ưu Đãi Nhà Đầu Tư Sớm",
    round2Bonus: "Giai Đoạn Tăng Trưởng",
    round3Bonus: "Vòng Cuối Cùng"
  }
};

export default function MettiAI() {
  const [showWalletDialog, setShowWalletDialog] = useState(false);
  const [selectedWallet, setSelectedWallet] = useState<'onfa' | 'metamask' | null>(null);
  const [tokenAmount, setTokenAmount] = useState(1000);
  const [walletAddress, setWalletAddress] = useState('');
  const [language, setLanguage] = useState<Language>('en');

  const t = translations[language];

  const PRICE_PER_TOKEN = 0.60; // Round 1 pricing
  const TOTAL_RAISE = 1000000;
  const PROFIT_SHARE = 15;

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

  const holderBenefits = [
    t.benefit1,
    t.benefit2,
    t.benefit3,
    t.benefit4,
    t.benefit5,
    t.benefit6
  ];

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <Link href="/fractional/49">
            <Button variant="ghost" className="mb-4" data-testid="button-back-fractional">
              <ArrowLeft className="h-4 w-4 mr-2" />
              {t.backToAsset}
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <div className="flex items-center border rounded-lg overflow-hidden" data-testid="language-toggle">
              <Button
                variant={language === 'en' ? 'default' : 'ghost'}
                size="sm"
                className="rounded-none"
                onClick={() => setLanguage('en')}
                data-testid="button-lang-en"
              >
                <span className="mr-1">🇺🇸</span>
                EN
              </Button>
              <Button
                variant={language === 'vi' ? 'default' : 'ghost'}
                size="sm"
                className="rounded-none"
                onClick={() => setLanguage('vi')}
                data-testid="button-lang-vi"
              >
                <span className="mr-1">🇻🇳</span>
                VI
              </Button>
            </div>
            <Link href="/marketing-launchpad">
              <Button variant="outline" size="sm" data-testid="button-marketing-launchpad">
                <ClipboardList className="h-4 w-4 mr-2" />
                {t.marketingLaunchpad}
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-accent/5 to-background border-b border-border">
        <div className="container mx-auto px-4 py-12 relative z-10">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Badge className="bg-primary text-primary-foreground px-4 py-1">
              <Coins className="w-4 h-4 mr-2" />
              {t.platformToken}
            </Badge>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-center mb-6 text-foreground">
            {t.heroTitle}
          </h1>
          
          <p className="text-lg md:text-xl text-center text-muted-foreground max-w-3xl mx-auto mb-8">
            {t.heroSubtitle}
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8" 
              onClick={() => setShowWalletDialog(true)}
              data-testid="button-buy-tokens"
            >
              <Wallet className="w-5 h-5 mr-2" />
              {t.buyTokens}
            </Button>
          </div>

          {/* Key Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-primary">${(TOTAL_RAISE / 1000000).toFixed(0)}M</div>
                <div className="text-muted-foreground text-sm">{t.tokenRaiseTarget}</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-primary">{PROFIT_SHARE}%</div>
                <div className="text-muted-foreground text-sm">{t.profitSharePool}</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-primary">4x</div>
                <div className="text-muted-foreground text-sm">{t.yearlyDistributions}</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-primary">92%</div>
                <div className="text-muted-foreground text-sm">{t.aiAccuracy}</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Token Offering Rounds Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <Badge variant="outline" className="mb-4">
            <Coins className="w-4 h-4 mr-2" />
            {t.tokenOfferingRounds}
          </Badge>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Round 1 - Current */}
          <Card className="relative overflow-hidden border-2 border-green-500/50 bg-gradient-to-br from-green-50/80 to-emerald-50/50 dark:from-green-950/30 dark:to-emerald-950/20">
            <div className="absolute top-3 right-3">
              <Badge className="bg-green-500 text-white animate-pulse">
                {t.currentRound}
              </Badge>
            </div>
            <CardHeader className="pb-2">
              <CardTitle className="text-2xl text-green-700 dark:text-green-400">
                {t.round} 1
              </CardTitle>
              <p className="text-sm text-green-600 dark:text-green-500">{t.round1Bonus}</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center py-4">
                <div className="text-4xl font-bold text-green-600 dark:text-green-400">$0.60</div>
                <div className="text-sm text-muted-foreground">{t.pricePerTokenLabel}</div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t.tokensAvailable}</span>
                  <span className="font-medium">333,333</span>
                </div>
                <Progress value={25} className="h-3 bg-green-100 dark:bg-green-900/50" />
                <div className="text-right text-sm text-green-600 dark:text-green-400 font-medium">
                  25% {t.sold}
                </div>
              </div>
              <Button 
                className="w-full bg-green-600 hover:bg-green-700 text-white"
                onClick={() => setShowWalletDialog(true)}
                data-testid="button-buy-round1"
              >
                <Wallet className="w-4 h-4 mr-2" />
                {t.buyTokens}
              </Button>
            </CardContent>
          </Card>

          {/* Round 2 - Upcoming */}
          <Card className="relative overflow-hidden bg-gradient-to-br from-blue-50/80 to-indigo-50/50 dark:from-blue-950/30 dark:to-indigo-950/20 opacity-80">
            <div className="absolute top-3 right-3">
              <Badge variant="secondary">
                {t.upcoming}
              </Badge>
            </div>
            <CardHeader className="pb-2">
              <CardTitle className="text-2xl text-blue-700 dark:text-blue-400">
                {t.round} 2
              </CardTitle>
              <p className="text-sm text-blue-600 dark:text-blue-500">{t.round2Bonus}</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center py-4">
                <div className="text-4xl font-bold text-blue-600 dark:text-blue-400">$1.00</div>
                <div className="text-sm text-muted-foreground">{t.pricePerTokenLabel}</div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t.tokensAvailable}</span>
                  <span className="font-medium">333,333</span>
                </div>
                <Progress value={0} className="h-3 bg-blue-100 dark:bg-blue-900/50" />
                <div className="text-right text-sm text-muted-foreground">
                  0% {t.sold}
                </div>
              </div>
              <Button 
                className="w-full"
                variant="outline"
                disabled
              >
                <Clock className="w-4 h-4 mr-2" />
                {t.upcoming}
              </Button>
            </CardContent>
          </Card>

          {/* Round 3 - Upcoming */}
          <Card className="relative overflow-hidden bg-gradient-to-br from-purple-50/80 to-violet-50/50 dark:from-purple-950/30 dark:to-violet-950/20 opacity-80">
            <div className="absolute top-3 right-3">
              <Badge variant="secondary">
                {t.upcoming}
              </Badge>
            </div>
            <CardHeader className="pb-2">
              <CardTitle className="text-2xl text-purple-700 dark:text-purple-400">
                {t.round} 3
              </CardTitle>
              <p className="text-sm text-purple-600 dark:text-purple-500">{t.round3Bonus}</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center py-4">
                <div className="text-4xl font-bold text-purple-600 dark:text-purple-400">$1.40</div>
                <div className="text-sm text-muted-foreground">{t.pricePerTokenLabel}</div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t.tokensAvailable}</span>
                  <span className="font-medium">333,334</span>
                </div>
                <Progress value={0} className="h-3 bg-purple-100 dark:bg-purple-900/50" />
                <div className="text-right text-sm text-muted-foreground">
                  0% {t.sold}
                </div>
              </div>
              <Button 
                className="w-full"
                variant="outline"
                disabled
              >
                <Clock className="w-4 h-4 mr-2" />
                {t.upcoming}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Token Details Section */}
      <div className="container mx-auto px-6 md:px-8 lg:px-12 py-16">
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
              Metti Art Tokens are ownership units in the Metti Art AI Platform. 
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

      {/* ========== THE PLATFORM BEHIND THE TOKEN - EXPANDED ========== */}
      
      {/* Mission & Vision */}
      <div className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">
              <Target className="w-4 h-4 mr-2" />
              Mission & Vision
            </Badge>
            <h2 className="text-3xl font-bold mb-4 text-foreground">The Platform Behind the Token</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              Metti Art is a comprehensive digital platform ecosystem revolutionizing the antiques, art, and collectibles 
              market through AI-powered identification, marketplace services, and fractional asset ownership.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Lightbulb className="w-5 h-5 text-primary" />
                  Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Democratize access to the antiques, art, and collectibles market by solving the identification problem that has 
                  historically required expensive human experts, while creating new revenue streams through 
                  marketplace commissions, fractional ownership, and luxury brand fraud detection services.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Eye className="w-5 h-5 text-primary" />
                  Our Vision
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Become the global standard for antique, art, and collectible identification. We envision a world where 
                  anyone can confidently buy, sell, and collect with AI-powered trust - making the 
                  $50+ billion market accessible to everyone, not just experts.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* How It Works - User Journey */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">
            <Camera className="w-4 h-4 mr-2" />
            How It Works
          </Badge>
          <h2 className="text-3xl font-bold mb-4 text-foreground">Snap. Identify. Sell.</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            AI makes everything effortless - from discovering what you have to selling it at the best price
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* User Journey Steps */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 mb-12">
            {[
              { step: 1, icon: Camera, title: "Take a Photo", desc: "Snap a picture of any antique, art, or collectible" },
              { step: 2, icon: Brain, title: "AI Identifies", desc: "Instantly know what it is and what it's worth" },
              { step: 3, icon: ShieldCheck, title: "Fake Detection", desc: "AI tells you if it's authentic or counterfeit" },
              { step: 4, icon: Briefcase, title: "Add to Portfolio", desc: "One tap to save to your private collection" },
              { step: 5, icon: Gavel, title: "List for Sale", desc: "Ready-made listings for marketplace or auction" },
              { step: 6, icon: DollarSign, title: "Get Paid", desc: "Secure payments with Stripe integration" }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="relative inline-block">
                  <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center mx-auto mb-3">
                    <item.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center">
                    {item.step}
                  </div>
                </div>
                <h4 className="font-semibold text-sm text-foreground mb-1">{item.title}</h4>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* For Collectors vs For Dealers */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-2 border-primary/30">
              <CardHeader className="bg-primary/5">
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  For Collectors
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">Take pictures to discover what items are and what they're worth</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">Detect fakes before you buy - avoid costly mistakes</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">Build your private portfolio with AI-verified items</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">List items for auction when you're ready to sell</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-accent/30">
              <CardHeader className="bg-accent/5">
                <CardTitle className="flex items-center gap-2">
                  <Store className="w-5 h-5 text-primary" />
                  For Dealers
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">Create in-house inventory by scanning your entire stock</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">AI writes descriptions and suggests pricing automatically</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">Built-in POS system for in-person sales at your shop</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">Unlimited scans with API access for high-volume operations</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Key Value Prop */}
          <Card className="mt-8 bg-primary text-primary-foreground">
            <CardContent className="p-8 text-center">
              <Sparkles className="w-10 h-10 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-3">AI Makes Everything Easier</h3>
              <p className="text-primary-foreground/90 max-w-2xl mx-auto">
                No expertise required. Just point your camera. Our AI handles identification, valuation, 
                fake detection, description writing, and listing creation. What used to take hours of research 
                now takes seconds.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* The Problem We Solve */}
      <div className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">
              <ShieldCheck className="w-4 h-4 mr-2" />
              The Problem
            </Badge>
            <h2 className="text-3xl font-bold mb-4 text-foreground">Why the Market Needs Metti Art</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                icon: Scale,
                title: "Authentication Complexity",
                description: "Distinguishing authentic pieces from reproductions requires years of specialized expertise that most people don't have"
              },
              {
                icon: DollarSign,
                title: "Expert Scarcity",
                description: "Qualified appraisers charge $50-500+ per item and are geographically limited to major cities"
              },
              {
                icon: Shield,
                title: "Fraud Prevalence",
                description: "Counterfeit goods and fake antiques cost consumers billions annually with no easy way to verify"
              },
              {
                icon: TrendingUp,
                title: "Market Friction",
                description: "Uncertainty about authenticity depresses prices and trading volume across the entire market"
              },
              {
                icon: Users,
                title: "Barrier to Entry",
                description: "New collectors hesitate to enter the market without expert guidance, limiting market growth"
              },
              {
                icon: Clock,
                title: "Time Delays",
                description: "Traditional authentication takes days or weeks, slowing transactions and frustrating buyers/sellers"
              }
            ].map((problem, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center mb-4">
                    <problem.icon className="w-6 h-6 text-destructive" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-foreground">{problem.title}</h3>
                  <p className="text-muted-foreground text-sm">{problem.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* The AI Flywheel */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">
            <RefreshCw className="w-4 h-4 mr-2" />
            The Growth Engine
          </Badge>
          <h2 className="text-3xl font-bold mb-4 text-foreground">Why Users Will Come to Us Naturally</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            People want to know what they have and what it's worth. Every photo they take to satisfy that curiosity 
            becomes training data that makes our AI smarter - which attracts even more users.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-14 h-14 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-3">
                  <Camera className="w-7 h-7 text-blue-500" />
                </div>
                <h4 className="font-semibold mb-1 text-foreground">Natural Curiosity</h4>
                <p className="text-xs text-muted-foreground">"What is this? What's it worth?"</p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-14 h-14 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-3">
                  <Upload className="w-7 h-7 text-purple-500" />
                </div>
                <h4 className="font-semibold mb-1 text-foreground">User Uploads</h4>
                <p className="text-xs text-muted-foreground">Every scan = training data</p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-14 h-14 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-3">
                  <Brain className="w-7 h-7 text-green-500" />
                </div>
                <h4 className="font-semibold mb-1 text-foreground">AI Gets Smarter</h4>
                <p className="text-xs text-muted-foreground">More data = better results</p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-14 h-14 rounded-full bg-orange-500/20 flex items-center justify-center mx-auto mb-3">
                  <Users className="w-7 h-7 text-orange-500" />
                </div>
                <h4 className="font-semibold mb-1 text-foreground">More Users Join</h4>
                <p className="text-xs text-muted-foreground">Word spreads, cycle repeats</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Network className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Natural User Acquisition</h4>
                    <p className="text-muted-foreground text-sm">
                      Unlike apps that require users to change behavior, we meet them where they already are. 
                      Found something at an estate sale? Inherited antiques from grandma? See something at a flea market? 
                      The instinct to photograph and identify is already there - we just make it actionable.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-accent/5 border-accent/20">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <TrendingUp className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Compounding Advantage</h4>
                    <p className="text-muted-foreground text-sm">
                      Every scan strengthens our moat. More data = better AI = more users = more data. 
                      Competitors can't catch up without the same volume of real-world images and user corrections. 
                      We're not just building an app - we're building an unassailable data asset.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Three-Tier AI System */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">
            <Brain className="w-4 h-4 mr-2" />
            Core Technology
          </Badge>
          <h2 className="text-3xl font-bold mb-4 text-foreground">Three-Tier AI Identification System</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our proprietary cascade architecture combines multiple AI systems for maximum accuracy
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-2 border-blue-500/30">
              <CardHeader className="bg-blue-500/10">
                <CardTitle className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">1</div>
                  Nyckel Neural Network
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span>Custom-trained on antiques, art, and collectibles</span>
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

            <Card className="border-2 border-purple-500/30">
              <CardHeader className="bg-purple-500/10">
                <CardTitle className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-purple-500 text-white flex items-center justify-center font-bold">2</div>
                  Google Visual Search
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ul className="space-y-3 text-sm text-muted-foreground">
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

            <Card className="border-2 border-green-500/30">
              <CardHeader className="bg-green-500/10">
                <CardTitle className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center font-bold">3</div>
                  GPT-4 Vision Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ul className="space-y-3 text-sm text-muted-foreground">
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
      </div>

      {/* Platform Features - Portfolio, Marketplace, Auction */}
      <div className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">
              <Package className="w-4 h-4 mr-2" />
              Platform Ecosystem
            </Badge>
            <h2 className="text-3xl font-bold mb-4 text-foreground">Complete Antique Management Platform</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From identification to sale - everything a collector or dealer needs in one place
            </p>
          </div>

          <Tabs defaultValue="portfolio" className="max-w-5xl mx-auto">
            <TabsList className="grid grid-cols-4 mb-8">
              <TabsTrigger value="portfolio" className="flex items-center gap-2">
                <Briefcase className="w-4 h-4" />
                <span className="hidden sm:inline">Portfolio</span>
              </TabsTrigger>
              <TabsTrigger value="marketplace" className="flex items-center gap-2">
                <Store className="w-4 h-4" />
                <span className="hidden sm:inline">Marketplace</span>
              </TabsTrigger>
              <TabsTrigger value="auction" className="flex items-center gap-2">
                <Gavel className="w-4 h-4" />
                <span className="hidden sm:inline">Auction</span>
              </TabsTrigger>
              <TabsTrigger value="fractional" className="flex items-center gap-2">
                <PieChart className="w-4 h-4" />
                <span className="hidden sm:inline">Fractional</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="portfolio">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-primary" />
                    Private Portfolio Management
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Users can manage their personal antique collections with full AI authentication. 
                    Items stay private until they decide to list them for sale.
                  </p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                      <Upload className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <div className="font-semibold text-foreground">AI-Powered Inventory</div>
                        <div className="text-sm text-muted-foreground">Upload photos and get instant identification, descriptions, and valuations</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                      <Shield className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <div className="font-semibold text-foreground">Private Until Ready</div>
                        <div className="text-sm text-muted-foreground">Your collection stays private - you decide when to list items for sale</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                      <TrendingUp className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <div className="font-semibold text-foreground">Value Tracking</div>
                        <div className="text-sm text-muted-foreground">Monitor your collection's worth over time with market-based valuations</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                      <FileText className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <div className="font-semibold text-foreground">Authentication Records</div>
                        <div className="text-sm text-muted-foreground">Permanent record of AI authentication for provenance</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="marketplace">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Store className="w-5 h-5 text-primary" />
                    Fixed-Price Marketplace
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    List items from your portfolio at fixed prices. Every item comes with AI authentication 
                    so buyers can purchase with confidence.
                  </p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                      <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <div className="font-semibold text-foreground">AI-Verified Listings</div>
                        <div className="text-sm text-muted-foreground">Every item shows confidence scores and authenticity verification</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                      <DollarSign className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <div className="font-semibold text-foreground">8% Commission</div>
                        <div className="text-sm text-muted-foreground">Competitive rates on successful sales</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                      <Users className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <div className="font-semibold text-foreground">Buyer-Seller Messaging</div>
                        <div className="text-sm text-muted-foreground">In-platform communication for negotiations</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                      <Sparkles className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <div className="font-semibold text-foreground">Featured Listings</div>
                        <div className="text-sm text-muted-foreground">Premium placement options for faster sales</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="auction">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Gavel className="w-5 h-5 text-primary" />
                    Auction House
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Full-featured auction system with real-time bidding, countdown timers, and reserve prices. 
                    Perfect for rare items where competitive bidding drives higher prices.
                  </p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                      <Clock className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <div className="font-semibold text-foreground">Real-Time Bidding</div>
                        <div className="text-sm text-muted-foreground">Live countdown timers and instant bid updates</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                      <DollarSign className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <div className="font-semibold text-foreground">10% Commission</div>
                        <div className="text-sm text-muted-foreground">Plus optional $25 reserve fee</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                      <Shield className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <div className="font-semibold text-foreground">Reserve Prices</div>
                        <div className="text-sm text-muted-foreground">Set minimum prices to protect valuable items</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                      <Eye className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <div className="font-semibold text-foreground">Catalog View</div>
                        <div className="text-sm text-muted-foreground">Classical auction house presentation</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="fractional">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="w-5 h-5 text-primary" />
                    Fractional Asset Marketplace
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    High-value antiques tokenized and sold as fractional shares. Enables investment in museum-quality 
                    pieces that would otherwise be inaccessible to most collectors.
                  </p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                      <Coins className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <div className="font-semibold text-foreground">Token-Based Ownership</div>
                        <div className="text-sm text-muted-foreground">Cross-chain compatible digital assets</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                      <DollarSign className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <div className="font-semibold text-foreground">3-5% Platform Fee</div>
                        <div className="text-sm text-muted-foreground">Based on asset value tier</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                      <RefreshCw className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <div className="font-semibold text-foreground">Secondary Trading</div>
                        <div className="text-sm text-muted-foreground">1% fee on peer-to-peer share trades</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                      <Award className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <div className="font-semibold text-foreground">Holder Perks</div>
                        <div className="text-sm text-muted-foreground">Special benefits based on ownership level</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Revenue Model */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">
            <DollarSign className="w-4 h-4 mr-2" />
            Revenue Model
          </Badge>
          <h2 className="text-3xl font-bold mb-4 text-foreground">Three Billion-Dollar Revenue Engines</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our revenue comes from transaction fees at massive scale - think eBay meets Sotheby's, plus a new asset class
          </p>
        </div>

        {/* Primary Revenue - Three Big Ones */}
        <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
          {/* Auction House */}
          <Card className="border-2 border-primary/30">
            <CardHeader className="bg-primary/5">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Gavel className="w-5 h-5 text-primary" />
                  Auction House
                </CardTitle>
                <Badge className="bg-primary text-primary-foreground">Primary</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-muted-foreground text-sm mb-4">
                eBay-scale volume with 8-10% commission on every transaction. Millions of items changing hands.
              </p>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Fixed-Price Sales</span>
                  <Badge variant="secondary">8%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Auction Sales</span>
                  <Badge variant="secondary">10%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Featured Listings</span>
                  <Badge variant="secondary">$15-50</Badge>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-border">
                <div className="text-xs text-muted-foreground">Year 5 Target GMV</div>
                <div className="text-2xl font-bold text-primary">$20B+</div>
              </div>
            </CardContent>
          </Card>

          {/* Premium Auctions */}
          <Card className="border-2 border-accent/30">
            <CardHeader className="bg-accent/5">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary" />
                  Premium Auctions
                </CardTitle>
                <Badge variant="outline">High-Value</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-muted-foreground text-sm mb-4">
                Sotheby's-style curated events for museum-quality pieces. Higher commissions, white-glove service.
              </p>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Seller Commission</span>
                  <Badge variant="secondary">15%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Buyer Premium</span>
                  <Badge variant="secondary">20%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Reserve Fee</span>
                  <Badge variant="secondary">$100+</Badge>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-border">
                <div className="text-xs text-muted-foreground">Avg. Lot Value</div>
                <div className="text-2xl font-bold text-primary">$50,000+</div>
              </div>
            </CardContent>
          </Card>

          {/* Fractional Assets */}
          <Card className="border-2 border-green-500/30">
            <CardHeader className="bg-green-500/5">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="w-5 h-5 text-primary" />
                  Fractional Assets
                </CardTitle>
                <Badge variant="outline" className="border-green-500 text-green-600">New Asset Class</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-muted-foreground text-sm mb-4">
                Tokenize high-value antiques. Enable anyone to own a piece of a $10M painting or rare artifact.
              </p>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Primary Sale Fee</span>
                  <Badge variant="secondary">5%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Secondary Trading</span>
                  <Badge variant="secondary">1%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Management Fee</span>
                  <Badge variant="secondary">0.5%/yr</Badge>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-border">
                <div className="text-xs text-muted-foreground">Market Opportunity</div>
                <div className="text-2xl font-bold text-primary">$500B+</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Secondary Revenue Streams */}
        <div className="max-w-6xl mx-auto">
          <h3 className="text-xl font-bold mb-6 text-foreground text-center">Additional Revenue Streams</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* App Subscriptions - Minor */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-primary" />
                  App Subscriptions
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Basic (AI ID)</span>
                    <span className="font-medium">Free</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Premium Features</span>
                    <span className="font-medium">$9/mo</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Luxury Brand Fake Detection</span>
                    <span className="font-medium">$20/mo</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Authentication Certificates */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <FileText className="w-4 h-4 text-primary" />
                  Authentication Certificates
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Standard Certificate</span>
                    <span className="font-medium">$25</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Premium (Expert Review)</span>
                    <span className="font-medium">$99</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Provenance Report</span>
                    <span className="font-medium">$199</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Insurance Partnerships */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Shield className="w-4 h-4 text-primary" />
                  Insurance Partnerships
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Policy Referral</span>
                    <span className="font-medium">10% commission</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Valuation Services</span>
                    <span className="font-medium">Per-item fee</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Claims Support</span>
                    <span className="font-medium">Hourly rate</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* API Licensing */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Zap className="w-4 h-4 text-primary" />
                  API Licensing
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Per Scan</span>
                    <span className="font-medium">$0.25-0.50</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">White-Label</span>
                    <span className="font-medium">$5,000+/mo</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Custom Training</span>
                    <span className="font-medium">$25,000+</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Data Licensing */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-primary" />
                  Data & Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Market Reports</span>
                    <span className="font-medium">$500-5,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Price Index Access</span>
                    <span className="font-medium">$1,000/mo</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Trend Analytics</span>
                    <span className="font-medium">Enterprise</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Dealer Storefronts */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Store className="w-4 h-4 text-primary" />
                  Dealer Storefronts
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Basic Storefront</span>
                    <span className="font-medium">$49/mo</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Premium Branding</span>
                    <span className="font-medium">$199/mo</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Custom Domain</span>
                    <span className="font-medium">$299/mo</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Revenue Mix */}
        <Card className="max-w-3xl mx-auto mt-12 bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="text-center">Projected Revenue Mix at Scale</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-foreground font-medium">Auction House Commissions</span>
                  <span className="text-primary font-bold">50%</span>
                </div>
                <Progress value={50} className="h-4" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-foreground font-medium">Fractional Asset Fees</span>
                  <span className="text-primary font-bold">25%</span>
                </div>
                <Progress value={25} className="h-4" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-foreground font-medium">Premium Auction Events</span>
                  <span className="text-primary font-bold">15%</span>
                </div>
                <Progress value={15} className="h-4" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-foreground font-medium">Subscriptions, API & Other</span>
                  <span className="text-muted-foreground">10%</span>
                </div>
                <Progress value={10} className="h-4" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Financial Projections - Updated for Multi-Billion Scale */}
      <div className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">
              <BarChart3 className="w-4 h-4 mr-2" />
              Financial Projections
            </Badge>
            <h2 className="text-3xl font-bold mb-4 text-foreground">Path to Multi-Billion Valuation</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              With eBay-scale transaction volume and Sotheby's-level premiums, plus a new fractional asset class
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-4 max-w-6xl mx-auto mb-12">
            {[
              { year: "Year 1", gmv: "$50M", revenue: "$5M", users: "100K", phase: "Launch" },
              { year: "Year 2", gmv: "$500M", revenue: "$50M", users: "1M", phase: "Growth" },
              { year: "Year 3", gmv: "$2.5B", revenue: "$250M", users: "5M", phase: "Scale" },
              { year: "Year 4", gmv: "$10B", revenue: "$1B", users: "15M", phase: "Expansion" },
              { year: "Year 5", gmv: "$25B+", revenue: "$2.5B+", users: "50M+", phase: "Dominance" }
            ].map((data, index) => (
              <Card key={index} className={index === 4 ? "border-2 border-primary" : ""}>
                <CardContent className="p-4 text-center">
                  <Badge variant={index === 4 ? "default" : "secondary"} className="mb-2">{data.phase}</Badge>
                  <div className="text-sm text-muted-foreground mb-1">{data.year}</div>
                  <div className="text-2xl font-bold text-primary mb-2">{data.revenue}</div>
                  <Separator className="my-2" />
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">GMV</span>
                      <span className="font-semibold">{data.gmv}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Users</span>
                      <span className="font-semibold">{data.users}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Token Holder Returns - Updated */}
          <Card className="max-w-4xl mx-auto border-primary/30 bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 justify-center">
                <Coins className="w-5 h-5 text-primary" />
                Token Holder Profit Pool (15% of Net Revenue)
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground mb-6">
                Quarterly distributions grow exponentially as the platform scales
              </p>
              <div className="grid grid-cols-5 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground">Year 1</div>
                  <div className="text-xl font-bold text-primary">$750K</div>
                  <div className="text-xs text-muted-foreground">$187K/quarter</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Year 2</div>
                  <div className="text-xl font-bold text-primary">$7.5M</div>
                  <div className="text-xs text-muted-foreground">$1.87M/quarter</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Year 3</div>
                  <div className="text-xl font-bold text-primary">$37.5M</div>
                  <div className="text-xs text-muted-foreground">$9.4M/quarter</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Year 4</div>
                  <div className="text-xl font-bold text-primary">$150M</div>
                  <div className="text-xs text-muted-foreground">$37.5M/quarter</div>
                </div>
                <div className="bg-primary/10 rounded-lg p-2">
                  <div className="text-sm text-muted-foreground">Year 5</div>
                  <div className="text-2xl font-bold text-primary">$375M+</div>
                  <div className="text-xs text-muted-foreground">$93M+/quarter</div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-6">
                * Distributed proportionally based on token ownership. Own 0.1% of tokens = receive 0.1% of pool.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Tokenomics */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">
            <PieChart className="w-4 h-4 mr-2" />
            Tokenomics
          </Badge>
          <h2 className="text-3xl font-bold mb-4 text-foreground">Metti Art Token Distribution</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Total Supply: 6,666,667 Metti Art Tokens
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Token Allocation */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Coins className="w-5 h-5 text-primary" />
                Token Allocation
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: "Public Sale", percentage: 15, color: "bg-primary", description: "Current offering - $1M raise" },
                { label: "Team & Founders", percentage: 20, color: "bg-blue-500", description: "4-year vesting, 1-year cliff" },
                { label: "Platform Reserve", percentage: 25, color: "bg-green-500", description: "Future development & partnerships" },
                { label: "Community Rewards", percentage: 15, color: "bg-purple-500", description: "User incentives & airdrops" },
                { label: "Advisors", percentage: 10, color: "bg-orange-500", description: "2-year vesting, 6-month cliff" },
                { label: "Liquidity Pool", percentage: 15, color: "bg-pink-500", description: "Exchange listings & trading" }
              ].map((item, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-foreground">{item.label}</span>
                    <span className="text-sm font-bold text-primary">{item.percentage}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className={`${item.color} h-2 rounded-full`} style={{ width: `${item.percentage}%` }} />
                  </div>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Token Utility & Vesting */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  Token Utility
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  "Quarterly profit share distributions (15% of net revenue)",
                  "Reduced marketplace transaction fees",
                  "Priority access to premium auctions",
                  "Early access to fractional asset offerings",
                  "Exclusive investor community access",
                  "Staking rewards for long-term holders"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  Vesting Schedule
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Public Sale</span>
                    <span className="font-medium">No lock-up</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Team & Founders</span>
                    <span className="font-medium">48 months (12mo cliff)</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Advisors</span>
                    <span className="font-medium">24 months (6mo cliff)</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Community</span>
                    <span className="font-medium">Released over 36 months</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Use of Funds - Keep but continue from here */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">
            <Briefcase className="w-4 h-4 mr-2" />
            Use of Funds
          </Badge>
          <h2 className="text-3xl font-bold mb-4 text-foreground">How We'll Use the $1M Raise</h2>
        </div>

        <div className="grid md:grid-cols-5 gap-6 max-w-5xl mx-auto">
          {[
            { label: "AI Development", percentage: 35, description: "Model training, accuracy improvement, new categories", icon: Brain },
            { label: "Marketing", percentage: 25, description: "User acquisition, brand partnerships, influencer campaigns", icon: Users },
            { label: "Engineering", percentage: 20, description: "Platform features, mobile apps, infrastructure", icon: Smartphone },
            { label: "Operations", percentage: 10, description: "Customer support, legal, compliance", icon: Building2 },
            { label: "Reserve", percentage: 10, description: "Working capital, contingencies", icon: Shield }
          ].map((item, index) => (
            <Card key={index} className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary mb-1">{item.percentage}%</div>
                <div className="font-semibold text-foreground mb-2">{item.label}</div>
                <p className="text-xs text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Competitive Advantages */}
      <div className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">
              <Target className="w-4 h-4 mr-2" />
              Competitive Advantages
            </Badge>
            <h2 className="text-3xl font-bold mb-4 text-foreground">Why We Win</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Brain className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Proprietary AI Pipeline</h4>
                    <p className="text-muted-foreground text-sm">
                      Continuous improvement through user feedback, brand-specific specialization, 
                      and expanding counterfeit database. Each scan makes the system smarter.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Network className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Network Effects</h4>
                    <p className="text-muted-foreground text-sm">
                      More users = more training data = better accuracy. More sellers = more buyers = higher GMV. 
                      More authenticated items = larger reference database.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Layers className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Vertical Integration</h4>
                    <p className="text-muted-foreground text-sm">
                      Authentication feeds directly into marketplace listings. Inventory management creates 
                      switching costs. Fractional ownership creates long-term engagement.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">First-Mover Advantage</h4>
                    <p className="text-muted-foreground text-sm">
                      No major competitor offers AI-powered authentication + marketplace + fractional ownership 
                      in one platform. Early brand partnerships create defensible moats.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4 text-primary-foreground">
            {t.ctaTitle}
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            {t.ctaSubtitle}
          </p>
          
          <Button 
            size="lg" 
            variant="secondary"
            className="text-lg px-8" 
            onClick={() => setShowWalletDialog(true)}
            data-testid="button-buy-tokens-bottom"
          >
            <Wallet className="w-5 h-5 mr-2" />
            {t.chooseWallet}
          </Button>
          
          <div className="flex flex-wrap justify-center gap-8 mt-8 text-primary-foreground/80">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              <span>{t.smartContractSecured}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>{t.quarterlyDistributions}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span>{t.communityGoverned}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="container mx-auto px-4 py-8 text-center text-muted-foreground text-sm">
        <p>
          {t.disclaimer}
        </p>
        <p className="mt-2">
          {t.disclaimerTagline}
        </p>
      </div>

      {/* Wallet Selection Dialog */}
      <Dialog open={showWalletDialog} onOpenChange={setShowWalletDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{t.dialogTitle}</DialogTitle>
            <DialogDescription>
              {t.dialogDesc}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            <div className="space-y-3">
              <Label>{t.selectWallet}</Label>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  type="button"
                  variant={selectedWallet === 'onfa' ? 'default' : 'outline'}
                  className="h-20 flex flex-col gap-2"
                  onClick={() => handleWalletSelect('onfa')}
                  data-testid="button-select-onfa"
                >
                  <Wallet className="w-6 h-6" />
                  <span>{t.onfaWallet}</span>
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
                  <span>{t.metaMask}</span>
                </Button>
              </div>
            </div>

            {selectedWallet && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="wallet-address">
                    {selectedWallet === 'onfa' ? 'ONFA' : 'MetaMask'} {t.walletAddress}
                  </Label>
                  <Input
                    id="wallet-address"
                    placeholder="0x..."
                    value={walletAddress}
                    onChange={(e) => setWalletAddress(e.target.value)}
                    data-testid="input-wallet-address"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="token-amount">{t.numberOfTokens}</Label>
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

                <Card className="bg-muted/50">
                  <CardContent className="p-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{t.pricePerToken}</span>
                      <span className="font-medium">${PRICE_PER_TOKEN.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{t.tokens}</span>
                      <span className="font-medium">{tokenAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-border">
                      <span className="font-semibold">{t.total}</span>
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
                  {t.buyTokensButton} ({tokenAmount.toLocaleString()})
                </Button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
