import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  TrendingUp,
  ChevronRight,
  Building2,
  Coins,
  Users,
  ShieldCheck,
  RefreshCw,
  DollarSign,
  Zap,
  Globe,
  BarChart3,
  ArrowUpRight,
  Lock,
  Layers,
  CheckCircle2,
  Clock,
  Wallet,
  PieChart,
  Megaphone,
} from "lucide-react";

const pillars = [
  {
    number: "01",
    icon: TrendingUp,
    title: "Tokens Trade at a Premium",
    subtitle: "Higher fungibility commands higher prices",
    body: "A traditional real estate share in an LLC is illiquid, hard to value, and nearly impossible to sell quickly. A tokenized equivalent trades on an open market 24/7. Secondary buyers pay a measurable premium for that liquidity — typically 10–20% above NAV. Your same asset, packaged differently, is simply worth more.",
    proof: "Liquidity premium is well-documented in financial markets. Treasury bonds with higher trading volume consistently price above comparable illiquid instruments — the same dynamic applies to tokenized real estate.",
    accent: "border-emerald-500/30",
    badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  },
  {
    number: "02",
    icon: RefreshCw,
    title: "Easier to Sell Downstream",
    subtitle: "Your exit is no longer your problem alone",
    body: "Traditional real estate exits require finding a single qualified buyer, months of due diligence, and legal transfer of title. Tokenized shares can be listed on a marketplace, sold in hours, and transferred in seconds. Investors who need liquidity don't create pressure to sell the whole asset at the wrong time.",
    proof: "Fractional holders can exit their position independently. The underlying property is unaffected. Other holders retain their stake. This structural flexibility simply doesn't exist in traditional ownership.",
    accent: "border-blue-500/30",
    badge: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  },
  {
    number: "03",
    icon: Zap,
    title: "Payments & Receipts Are Automatic",
    subtitle: "Rent, distributions, and reporting run themselves",
    body: "Rental income, operating expenses, and distributions are handled by smart contract logic. Every holder receives their proportional share automatically — no manual wire transfers, no pro-rata calculations, no chasing co-investors. Tax documentation is generated from on-chain transaction history.",
    proof: "Reconciliation time for a 10-investor syndicate averages 4–6 hours per distribution cycle. A tokenized equivalent: under 60 seconds. At scale, this is not just convenience — it is a significant operational cost reduction.",
    accent: "border-violet-500/30",
    badge: "bg-violet-500/10 text-violet-400 border-violet-500/20",
  },
  {
    number: "04",
    icon: Users,
    title: "Small Investors Get Institutional Terms",
    subtitle: "The same deal, regardless of check size",
    body: "In traditional real estate syndication, minimum investments of $250,000–$1,000,000 lock out smaller investors — who then pay retail for inferior products. Tokenization allows a $500 investor to hold the exact same asset, at the exact same terms, as a $5,000,000 institutional buyer. Cap rates, lease structures, and property quality are no longer gated by check size.",
    proof: "A 200-unit apartment complex generating 7% cap rate is inaccessible to most investors directly. Tokenized, that same return is available to anyone — with full transparency into the underlying asset, verified on-chain.",
    accent: "border-amber-500/30",
    badge: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  },
];

const howItWorks = [
  {
    step: "01",
    title: "Property is Appraised & Verified",
    desc: "Independent appraisal, title search, and legal structuring. The property is placed into a special purpose vehicle (SPV) or trust that issues digital tokens representing fractional ownership.",
  },
  {
    step: "02",
    title: "Tokens Are Issued on the Metti Platform",
    desc: "Each token represents a defined percentage of the property. Token metadata includes the property address, appraisal value, lease terms, and projected distributions. All information is verifiable on-chain.",
  },
  {
    step: "03",
    title: "Primary Sale — Raise Capital",
    desc: "Token holders purchase shares in the primary offering at a set price. The raise is completed in days, not months. Minimum investments can be set as low as you choose — $100, $500, or $5,000.",
  },
  {
    step: "04",
    title: "Ongoing Distributions — Fully Automatic",
    desc: "Rental income flows into the SPV and is distributed proportionally to all token holders via smart contract. No bank transfers, no manual calculations. Holders see income in their wallet in real time.",
  },
  {
    step: "05",
    title: "Secondary Market — Holders Trade Freely",
    desc: "Any token holder can list their shares on the Metti secondary market at any time. Buyers and sellers set prices. The property ownership continues uninterrupted — only the holder record changes.",
  },
  {
    step: "06",
    title: "Exit or Refinance — At Your Terms",
    desc: "When you choose to sell the underlying property, token holders receive their proportional share of the proceeds. Alternatively, refinance the property and return capital to holders — all handled automatically.",
  },
];

const comparison = [
  { metric: "Minimum Investment", traditional: "$250,000+", tokenized: "From $500", win: true },
  { metric: "Time to Exit", traditional: "6–18 months", tokenized: "Hours to days", win: true },
  { metric: "Distribution Processing", traditional: "Manual, 3–7 days", tokenized: "Automatic, <60 sec", win: true },
  { metric: "Investor Reporting", traditional: "Quarterly PDFs", tokenized: "Real-time on-chain", win: true },
  { metric: "Secondary Market", traditional: "None — find your own buyer", tokenized: "Open marketplace 24/7", win: true },
  { metric: "Liquidity Premium", traditional: "None", tokenized: "10–20% above NAV", win: true },
  { metric: "Geographic Reach", traditional: "Local/regional", tokenized: "Global investor base", win: true },
  { metric: "Legal Transfer Time", traditional: "30–90 days", tokenized: "Seconds", win: true },
];

const useCases = [
  {
    icon: Building2,
    title: "Multi-Family Residential",
    desc: "Tokenize a 50-unit apartment building across 1,000 tokens. Retail investors hold shares starting at $500. Rental income distributes monthly. When the building appreciates, any holder can sell their tokens — at a premium — on the secondary market.",
    example: "Example: $5M building → 50,000 tokens at $100 each → 500 investors → automatic monthly distributions from rent rolls.",
  },
  {
    icon: Globe,
    title: "International Commercial Property",
    desc: "A commercial property in Vietnam or Southeast Asia — historically accessible only to large institutional buyers — can be tokenized and offered to a global pool of investors. Currency conversion is handled at the token level.",
    example: "Example: $2M Ho Chi Minh City office building → fractional shares offered globally → 8% cap rate accessible from $200.",
  },
  {
    icon: BarChart3,
    title: "Real Estate Development Projects",
    desc: "Raise construction capital through token pre-sales. Investors receive tokens representing a stake in the completed development. As construction progresses, token value appreciates. At completion, holders receive rental income or sale proceeds.",
    example: "Example: $10M development raises $3M via token pre-sale → construction funded → completed property generates 9% yield for holders.",
  },
  {
    icon: Layers,
    title: "Mixed-Use Portfolios",
    desc: "Tokenize a portfolio of 5–10 properties across multiple cities. Investors hold diversified exposure in a single token. One token = fractional ownership of the whole portfolio — spreading risk across geographies and asset types.",
    example: "Example: Portfolio of 6 properties across LA, SF, and HCMC → single token class → diversified income stream for every holder.",
  },
];

const tokenomicsPoints = [
  { icon: PieChart, label: "Proportional Ownership", desc: "Each token = defined % of the underlying SPV" },
  { icon: DollarSign, label: "Income Rights", desc: "Proportional share of net rental income, automatically distributed" },
  { icon: ArrowUpRight, label: "Appreciation Rights", desc: "Pro-rata share of capital gains on property sale" },
  { icon: Wallet, label: "Secondary Tradability", desc: "Freely listable and transferable on Metti marketplace" },
  { icon: Lock, label: "On-Chain Verification", desc: "All ownership records, transactions, and distributions verifiable" },
  { icon: ShieldCheck, label: "Legal Protections", desc: "SPV structure provides the same legal rights as traditional syndication" },
];

export default function RealEstateInvestorsPage() {
  return (
    <div className="min-h-screen text-white" style={{ backgroundColor: "#020617" }}>

      {/* Navigation */}
      <div className="border-b border-white/10 backdrop-blur-sm sticky top-0 z-50" style={{ backgroundColor: "rgba(2,6,23,0.92)" }}>
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-white/60 hover:text-white" data-testid="button-back-home">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          <Separator orientation="vertical" className="h-5 bg-white/20" />
          <span className="text-sm text-white/40">Metti Art — Tokenized Real Estate</span>
        </div>
      </div>

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 10% 50%, rgba(16,185,129,0.18) 0%, transparent 55%), radial-gradient(ellipse at 90% 20%, rgba(99,102,241,0.15) 0%, transparent 55%), radial-gradient(ellipse at 50% 100%, rgba(245,158,11,0.1) 0%, transparent 60%)",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-6 pt-20 pb-24">
          <div className="max-w-3xl">
            <Badge className="mb-6 bg-white/10 text-white/70 border-white/20 text-sm px-4 py-1" data-testid="badge-hero">
              For Real Estate Investors
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-5 leading-tight tracking-tight" data-testid="text-hero-title">
              Your Property.<br />
              <span className="text-white/50">More Buyers.</span><br />
              Better Prices.
            </h1>
            <p className="text-lg text-white/60 leading-relaxed mb-8 max-w-2xl">
              Tokenizing your real estate on the Metti platform doesn't change what you own — it changes who can buy it, how fast it trades, and what buyers are willing to pay. The result is a structurally superior investment vehicle for everyone in the deal.
            </p>
            <div className="flex flex-wrap gap-8 mb-10">
              {[
                { value: "10–20%", label: "Liquidity Premium" },
                { value: "24/7", label: "Secondary Market" },
                { value: "<60s", label: "Distribution Time" },
                { value: "$500", label: "Min. Investment" },
              ].map((stat, i) => (
                <div key={i} data-testid={`stat-hero-${i}`}>
                  <p className="text-3xl font-bold text-white">{stat.value}</p>
                  <p className="text-sm text-white/40 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/invest">
                <Button size="lg" data-testid="button-explore-platform">
                  Explore the Platform
                </Button>
              </Link>
              <Link href="/white-paper">
                <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10" data-testid="button-whitepaper">
                  Read the White Paper
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-20 space-y-24">

        {/* The 4 Pillars */}
        <section>
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-white/10 text-white/60 border-white/20">Why Tokenize</Badge>
            <h2 className="text-3xl font-bold mb-4" data-testid="text-pillars-heading">
              Four Reasons Tokenized Real Estate Outperforms
            </h2>
            <p className="text-white/50 max-w-2xl mx-auto leading-relaxed">
              These aren't theoretical benefits. Each one represents a measurable, structural improvement over traditional real estate syndication — and they compound on each other.
            </p>
          </div>

          <div className="space-y-6">
            {pillars.map((pillar, i) => (
              <div
                key={i}
                className={`rounded-md border ${pillar.accent} bg-white/5 p-7`}
                data-testid={`card-pillar-${i}`}
              >
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-shrink-0 flex items-start gap-4">
                    <span className="text-5xl font-bold text-white/8 leading-none select-none">{pillar.number}</span>
                    <div className="p-2.5 rounded-md bg-white/10 mt-1 flex-shrink-0">
                      <pillar.icon className="w-5 h-5 text-white/60" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-3 mb-1">
                      <h3 className="text-lg font-bold text-white">{pillar.title}</h3>
                      <Badge className={`text-xs ${pillar.badge}`}>{pillar.subtitle}</Badge>
                    </div>
                    <p className="text-white/60 leading-relaxed mb-4">{pillar.body}</p>
                    <div className="rounded-md border border-white/10 bg-white/5 p-4">
                      <p className="text-xs text-white/40 leading-relaxed">
                        <span className="text-white/60 font-medium">Why this is real: </span>
                        {pillar.proof}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section>
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-white/10 text-white/60 border-white/20">The Process</Badge>
            <h2 className="text-3xl font-bold mb-4" data-testid="text-how-heading">
              How Tokenization Works on Metti
            </h2>
            <p className="text-white/50 max-w-2xl mx-auto leading-relaxed">
              From a single property to a global investor base — the steps are straightforward, and each one has a clear analogue to what you already know from traditional real estate.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {howItWorks.map((step, i) => (
              <div
                key={i}
                className="rounded-md border border-white/10 bg-white/5 p-6"
                data-testid={`card-how-${i}`}
              >
                <div className="flex gap-4">
                  <span className="text-4xl font-bold text-white/10 leading-none flex-shrink-0 select-none">{step.step}</span>
                  <div>
                    <p className="font-semibold text-white mb-2">{step.title}</p>
                    <p className="text-sm text-white/50 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Comparison table */}
        <section>
          <div className="text-center mb-10">
            <Badge className="mb-4 bg-white/10 text-white/60 border-white/20">Side by Side</Badge>
            <h2 className="text-3xl font-bold mb-4" data-testid="text-comparison-heading">
              Traditional Syndication vs. Tokenized
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">
              Every row is a structural advantage — not a feature, a fundamental improvement in how the asset behaves.
            </p>
          </div>

          <div className="rounded-md border border-white/10 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  <th className="text-left px-5 py-3 text-white/50 font-medium">Metric</th>
                  <th className="text-left px-5 py-3 text-white/50 font-medium">Traditional</th>
                  <th className="text-left px-5 py-3 text-white/70 font-medium">Tokenized (Metti)</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, i) => (
                  <tr key={i} className="border-b border-white/10 last:border-0" data-testid={`row-compare-${i}`}>
                    <td className="px-5 py-3 text-white/60">{row.metric}</td>
                    <td className="px-5 py-3 text-white/30">{row.traditional}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                        <span className="text-white/80 font-medium">{row.tokenized}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Token structure */}
        <section>
          <div className="text-center mb-10">
            <Badge className="mb-4 bg-white/10 text-white/60 border-white/20">Token Structure</Badge>
            <h2 className="text-3xl font-bold mb-4" data-testid="text-token-heading">
              What a Token Actually Represents
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">
              A Metti real estate token is not a speculative instrument. It represents concrete, legally-structured ownership rights in an underlying property.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {tokenomicsPoints.map((point, i) => (
              <div
                key={i}
                className="rounded-md border border-white/10 bg-white/5 p-5"
                data-testid={`card-token-${i}`}
              >
                <div className="p-2 rounded-md bg-white/10 w-9 h-9 flex items-center justify-center mb-3">
                  <point.icon className="w-4 h-4 text-white/60" />
                </div>
                <p className="font-semibold text-white text-sm mb-1">{point.label}</p>
                <p className="text-xs text-white/40 leading-relaxed">{point.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-md border border-white/20 bg-white/5 p-6">
            <p className="text-sm text-white/50 leading-relaxed">
              <span className="text-white/70 font-medium">Legal structure: </span>
              The underlying property is held in a Special Purpose Vehicle (SPV) — a standard legal entity used in real estate syndication for decades. The SPV issues tokens that represent membership interests in the SPV. Token holders have the same legal rights as LLC members in a traditional syndication: proportional income, appreciation, and voting rights where applicable. Tokenization changes the delivery mechanism — not the legal substance.
            </p>
          </div>
        </section>

        {/* Use Cases */}
        <section>
          <div className="text-center mb-10">
            <Badge className="mb-4 bg-white/10 text-white/60 border-white/20">Use Cases</Badge>
            <h2 className="text-3xl font-bold mb-4" data-testid="text-usecases-heading">
              What Can Be Tokenized
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">
              Any income-producing property is a candidate. Here are four models that work particularly well on the Metti platform.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {useCases.map((item, i) => (
              <div
                key={i}
                className="rounded-md border border-white/10 bg-white/5 p-6"
                data-testid={`card-usecase-${i}`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-md bg-white/10 flex-shrink-0 w-9 h-9 flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-white/60" />
                  </div>
                  <p className="font-semibold text-white">{item.title}</p>
                </div>
                <p className="text-sm text-white/50 leading-relaxed mb-4">{item.desc}</p>
                <div className="rounded-md border border-white/10 bg-white/5 p-3">
                  <p className="text-xs text-white/30 leading-relaxed">{item.example}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* The democratization argument */}
        <section>
          <div className="rounded-md border border-white/20 bg-white/5 p-10">
            <div className="max-w-3xl mx-auto text-center">
              <div className="p-3 rounded-md bg-white/10 w-12 h-12 flex items-center justify-center mx-auto mb-6">
                <Coins className="w-6 h-6 text-white/60" />
              </div>
              <h2 className="text-2xl font-bold mb-4" data-testid="text-democracy-heading">
                The Deal Nobody Tells Small Investors About
              </h2>
              <p className="text-white/60 leading-relaxed mb-6">
                Institutional investors have accessed 6–9% cap rate commercial real estate for decades. They have the minimum check sizes, the legal teams, and the relationships. Everyone else is stuck with REITs trading at 4% yields and 15% volatility — a fundamentally inferior product wrapped in a familiar package.
              </p>
              <p className="text-white/60 leading-relaxed mb-6">
                Tokenization removes the minimum check size as a gating mechanism. A $500 investor on the Metti platform holds the exact same asset, at the exact same cap rate, with the exact same legal protections as an institutional co-investor putting in $5,000,000. The token doesn't know who you are. It doesn't care. It pays proportionally, automatically, and permanently.
              </p>
              <p className="text-white/70 font-medium">
                This is not a consumer finance product. It is institutional-grade real estate — open to everyone.
              </p>
            </div>
          </div>
        </section>

        {/* Timeline / getting started */}
        <section>
          <div className="text-center mb-10">
            <Badge className="mb-4 bg-white/10 text-white/60 border-white/20">Getting Started</Badge>
            <h2 className="text-3xl font-bold mb-4" data-testid="text-timeline-heading">
              From Property to Live Token in 6–8 Weeks
            </h2>
          </div>

          <div className="space-y-3">
            {[
              { week: "Week 1–2", task: "Property submission & review", detail: "Submit property details, financials, and appraisal. Metti reviews for suitability and structures the SPV." },
              { week: "Week 2–4", task: "Legal structuring & token design", detail: "SPV formed, operating agreement drafted, token supply and price determined based on appraisal and target raise." },
              { week: "Week 4–5", task: "Token issuance & platform listing", detail: "Tokens minted, property listed on Metti marketplace with full documentation, financials, and verification records." },
              { week: "Week 5–6", task: "Primary sale opens", detail: "Investors purchase tokens. Raise completes. Capital is transferred to the SPV and used as agreed (acquisition, development, or refinance)." },
              { week: "Week 6+", task: "Ongoing distributions & secondary market", detail: "Rental income distributes automatically. Token holders can trade on the secondary market from day one of the secondary listing." },
            ].map((row, i) => (
              <div
                key={i}
                className="flex flex-col sm:flex-row gap-4 rounded-md border border-white/10 bg-white/5 p-5"
                data-testid={`row-timeline-${i}`}
              >
                <div className="flex-shrink-0 sm:w-28">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-white/30 flex-shrink-0" />
                    <span className="text-xs text-white/40">{row.week}</span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-white text-sm mb-1">{row.task}</p>
                  <p className="text-xs text-white/40 leading-relaxed">{row.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Why Metti */}
        <section>
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold mb-2" data-testid="text-why-metti-heading">Why List on Metti</h2>
            <p className="text-white/50">Beyond the technology — what the Metti platform brings to your deal</p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { icon: Globe, title: "Global Investor Base", desc: "Active buyers across the United States, Vietnam, and Southeast Asia. Your listing reaches investors that local syndicators never access." },
              { icon: Megaphone, title: "Active Promotion", desc: "Each listed property is marketed to our collector and investor community via email campaigns, social media, and the Metti marketplace homepage." },
              { icon: ShieldCheck, title: "AI Verification Layer", desc: "Property data is verified and published on-chain, giving buyers confidence that what they see is what they own." },
              { icon: BarChart3, title: "Real-Time Analytics", desc: "Sellers and holders see live data on token trading volume, price, distribution history, and holder count — full transparency at all times." },
              { icon: Coins, title: "Secondary Market Built In", desc: "Unlike most tokenization platforms, Metti includes a secondary trading market from day one. Holders never need to search for a buyer." },
              { icon: Layers, title: "Portfolio & Art Bundling", desc: "Optionally bundle real estate tokens with art and collectibles for a genuinely diversified alternative asset offering in a single vehicle." },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-md border border-white/10 bg-white/5 p-5"
                data-testid={`card-why-${i}`}
              >
                <div className="p-2 rounded-md bg-white/10 w-9 h-9 flex items-center justify-center mb-3">
                  <item.icon className="w-4 h-4 text-white/60" />
                </div>
                <p className="font-semibold text-white text-sm mb-1">{item.title}</p>
                <p className="text-xs text-white/40 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer nav */}
        <section className="flex flex-wrap justify-between items-center gap-4 pt-4 border-t border-white/10">
          <div>
            <p className="text-sm text-white/50 max-w-md leading-relaxed">
              Ready to explore how your property could be listed as a tokenized offering on the Metti platform?
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/invest">
              <Button size="default" data-testid="button-go-to-platform">
                Go to Platform
                <ArrowUpRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
            <Link href="/white-paper">
              <Button variant="outline" size="default" className="border-white/20 text-white hover:bg-white/10" data-testid="button-whitepaper-footer">
                White Paper
              </Button>
            </Link>
          </div>
        </section>

      </div>

      {/* Footer */}
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-white/30">© 2026 Metti Art. All rights reserved.</p>
          <p className="text-xs text-white/20">This page is for informational purposes only and does not constitute investment advice. Token offerings are subject to applicable securities regulations.</p>
        </div>
      </div>

    </div>
  );
}
