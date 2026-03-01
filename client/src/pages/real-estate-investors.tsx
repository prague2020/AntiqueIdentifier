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
  ShieldCheck,
  DollarSign,
  Globe,
  BarChart3,
  ArrowUpRight,
  Layers,
  CheckCircle2,
  Wallet,
  PieChart,
  RefreshCw,
  Zap,
  Lock,
  Users,
} from "lucide-react";

const sellingPoints = [
  {
    number: "01",
    icon: TrendingUp,
    title: "You Sell for More Than You Paid",
    subtitle: "Fungibility creates a built-in premium",
    body: "Real estate tokens are more liquid than a traditional property share. Because they can be listed and sold instantly on an open market, secondary buyers pay a premium for that flexibility — typically 10–20% above the underlying asset value. You bought at asset price. You can sell at liquidity premium.",
    stat: "10–20%",
    statLabel: "Typical liquidity premium on secondary sale",
    accent: "border-emerald-500/30",
    badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  },
  {
    number: "02",
    icon: RefreshCw,
    title: "Exit Whenever You Want",
    subtitle: "No waiting for the whole property to sell",
    body: "In a traditional real estate syndicate, you're stuck until the sponsor decides to sell the property — which could be 5, 7, or 10 years. With a Metti real estate token, you list your position on the secondary market today and a buyer can settle it in minutes. Your exit is yours to control.",
    stat: "Minutes",
    statLabel: "To sell your position on the secondary market",
    accent: "border-blue-500/30",
    badge: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  },
  {
    number: "03",
    icon: Zap,
    title: "Income Lands in Your Wallet Automatically",
    subtitle: "No chasing payments, no spreadsheets",
    body: "Rental income from the underlying property is distributed to every token holder proportionally — automatically, on schedule, with a full on-chain record. You don't invoice anyone. You don't follow up. You watch your wallet balance update. Tax records are generated from transaction history.",
    stat: "<60s",
    statLabel: "From rent collected to your wallet",
    accent: "border-violet-500/30",
    badge: "bg-violet-500/10 text-violet-400 border-violet-500/20",
  },
  {
    number: "04",
    icon: Users,
    title: "The Same Deal as the Big Guys",
    subtitle: "Institutional cap rates, no minimum check size",
    body: "Commercial real estate generating 7–9% annual cap rates has been accessible only to investors with $250,000+ minimums for decades. A $500 Metti token holds the same asset, at the same rate, with the same legal protections as an institutional co-investor. The token doesn't care how much you invested. It pays proportionally. Always.",
    stat: "$500",
    statLabel: "Minimum to access institutional-grade real estate",
    accent: "border-amber-500/30",
    badge: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  },
];

const howItWorks = [
  {
    step: "01",
    title: "Browse Listed Properties",
    desc: "Each property on the Metti platform includes full documentation: independent appraisal, lease terms, location, projected yield, and on-chain verification. You know exactly what you're buying before you commit.",
  },
  {
    step: "02",
    title: "Choose How Much to Invest",
    desc: "Select the number of tokens you want. Each token equals a defined fractional ownership share in the underlying property SPV. No minimums beyond the token price — invest $500 or $500,000.",
  },
  {
    step: "03",
    title: "Receive Rental Income Automatically",
    desc: "As the property generates rental income, your share lands in your Metti wallet on a regular distribution schedule. Full transaction records are available on-chain for your accounting.",
  },
  {
    step: "04",
    title: "Watch Your Asset Appreciate",
    desc: "As property values rise and your token gains a liquidity premium on the secondary market, your position increases in value. You can hold for long-term appreciation or sell at any point.",
  },
  {
    step: "05",
    title: "Sell Anytime on the Secondary Market",
    desc: "List your tokens at any time. Set your price. Buyers settle in seconds. Your exit doesn't depend on the property being sold — it depends only on a buyer existing, and on a 24/7 marketplace, one usually does.",
  },
  {
    step: "06",
    title: "Property Sale — Final Distribution",
    desc: "When the underlying property is eventually sold, token holders receive their proportional share of the net proceeds automatically — including any appreciation over the original investment.",
  },
];

const vsTraditional = [
  { metric: "Minimum Investment", old: "$250,000+", token: "From $500", win: true },
  { metric: "Time to Exit", old: "5–10 year hold", token: "Sell anytime", win: true },
  { metric: "Income Distribution", old: "Manual, quarterly", token: "Automatic, on-chain", win: true },
  { metric: "Transparency", old: "Quarterly PDF reports", token: "Real-time on-chain data", win: true },
  { metric: "Liquidity", old: "None — fixed hold period", token: "Secondary market, 24/7", win: true },
  { metric: "Resale Premium", old: "None", token: "10–20% liquidity premium", win: true },
  { metric: "Geographic Access", old: "Local only", token: "US, Vietnam, global", win: true },
  { metric: "Portfolio Diversification", old: "Requires large capital", token: "Spread across properties from $500", win: true },
];

const assetTypes = [
  {
    icon: Building2,
    title: "Multi-Family Residential",
    yield: "6–8% projected yield",
    desc: "Apartment buildings in growing US and Southeast Asian markets. Stable rental income with long-term appreciation potential driven by urbanization.",
  },
  {
    icon: Globe,
    title: "International Commercial",
    yield: "7–10% projected yield",
    desc: "Office and retail space in Vietnam and Southeast Asia — markets with strong GDP growth and rising commercial property demand. Access international cap rates without leaving your home country.",
  },
  {
    icon: Layers,
    title: "Development Projects",
    yield: "15–25% projected return",
    desc: "Pre-construction token sales fund development. Token holders receive a stake in the completed asset. Higher risk, higher return — and fully transparent on-chain.",
  },
  {
    icon: BarChart3,
    title: "Diversified Portfolios",
    yield: "7–9% blended yield",
    desc: "A single token representing fractional ownership across a portfolio of 5–10 properties. Diversified income streams, geographies, and asset types — in one position.",
  },
];

const returnModel = [
  { source: "Rental Income", type: "Recurring", desc: "Monthly or quarterly distributions proportional to your token holdings" },
  { source: "Asset Appreciation", type: "Capital Gain", desc: "Property value increases reflected in token price over time" },
  { source: "Liquidity Premium", type: "Secondary Sale", desc: "Buyers on the secondary market pay above-NAV for the flexibility of liquid real estate tokens" },
  { source: "Final Distribution", type: "Exit", desc: "Proportional share of net proceeds when the underlying property is sold" },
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
          <span className="text-sm text-white/40">Metti — Tokenized Real Estate</span>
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
              Real Estate Tokens — Now on Metti
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-5 leading-tight tracking-tight" data-testid="text-hero-title">
              Own Real Estate<br />
              <span className="text-white/50">From $500.</span><br />
              Sell It Tomorrow.
            </h1>
            <p className="text-lg text-white/60 leading-relaxed mb-8 max-w-2xl">
              Tokenized real estate gives you genuine fractional ownership of income-generating properties — with rental distributions paid automatically, a secondary market open 24/7, and the ability to exit your position in minutes, not years.
            </p>
            <div className="flex flex-wrap gap-8 mb-10">
              {[
                { value: "$500", label: "Minimum investment" },
                { value: "7–10%", label: "Projected annual yield" },
                { value: "10–20%", label: "Liquidity premium on resale" },
                { value: "24/7", label: "Secondary market access" },
              ].map((stat, i) => (
                <div key={i} data-testid={`stat-hero-${i}`}>
                  <p className="text-3xl font-bold text-white">{stat.value}</p>
                  <p className="text-sm text-white/40 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/invest">
                <Button size="lg" data-testid="button-start-investing">
                  Start Investing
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

        {/* 4 Selling Points */}
        <section>
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-white/10 text-white/60 border-white/20">Why Token Real Estate</Badge>
            <h2 className="text-3xl font-bold mb-4" data-testid="text-pillars-heading">
              Four Reasons Tokens Beat Traditional Real Estate Investment
            </h2>
            <p className="text-white/50 max-w-2xl mx-auto leading-relaxed">
              These aren't abstract advantages. Each one is a concrete, structural improvement over buying into a real estate fund or syndicate the traditional way.
            </p>
          </div>

          <div className="space-y-5">
            {sellingPoints.map((point, i) => (
              <div
                key={i}
                className={`rounded-md border ${point.accent} bg-white/5 p-7`}
                data-testid={`card-pillar-${i}`}
              >
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex items-start gap-4 flex-shrink-0">
                    <span className="text-5xl font-bold leading-none select-none" style={{ color: "rgba(255,255,255,0.06)" }}>{point.number}</span>
                    <div className="p-2.5 rounded-md bg-white/10 mt-0.5">
                      <point.icon className="w-5 h-5 text-white/60" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h3 className="text-lg font-bold text-white">{point.title}</h3>
                      <Badge className={`text-xs ${point.badge}`}>{point.subtitle}</Badge>
                    </div>
                    <p className="text-white/60 leading-relaxed mb-5">{point.body}</p>
                    <div className="flex items-center gap-5">
                      <div>
                        <p className="text-2xl font-bold text-white">{point.stat}</p>
                        <p className="text-xs text-white/40 mt-0.5">{point.statLabel}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works — buyer journey */}
        <section>
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-white/10 text-white/60 border-white/20">Your Journey</Badge>
            <h2 className="text-3xl font-bold mb-4" data-testid="text-how-heading">
              How It Works as a Token Buyer
            </h2>
            <p className="text-white/50 max-w-2xl mx-auto leading-relaxed">
              From your first purchase to your eventual exit — here is the complete investor experience on Metti.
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
                  <span className="text-4xl font-bold leading-none flex-shrink-0 select-none" style={{ color: "rgba(255,255,255,0.08)" }}>{step.step}</span>
                  <div>
                    <p className="font-semibold text-white mb-2">{step.title}</p>
                    <p className="text-sm text-white/50 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Return model */}
        <section>
          <div className="text-center mb-10">
            <Badge className="mb-4 bg-white/10 text-white/60 border-white/20">Returns</Badge>
            <h2 className="text-3xl font-bold mb-4" data-testid="text-returns-heading">
              Four Ways Your Investment Makes Money
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">
              Most tokenized real estate platforms offer one return mechanism. Metti offers four — stacked on top of each other.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {returnModel.map((item, i) => (
              <div
                key={i}
                className="rounded-md border border-white/10 bg-white/5 p-6"
                data-testid={`card-return-${i}`}
              >
                <div className="flex items-start justify-between gap-3 flex-wrap mb-3">
                  <p className="font-semibold text-white">{item.source}</p>
                  <Badge className="bg-white/10 text-white/50 border-white/20 text-xs">{item.type}</Badge>
                </div>
                <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-md border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-white/40 leading-relaxed">
              <span className="text-white/60 font-medium">Example: </span>
              You invest $5,000 in a tokenized apartment building with a 7% projected annual yield. Over 3 years you receive $1,050/year in automatic distributions ($3,150 total). The property appreciates 15%. You sell your tokens on the secondary market at a 12% liquidity premium. Total return on $5,000 invested: approximately <span className="text-white/70 font-medium">$1,850+ in income + $1,350 in capital appreciation = $3,200+ on a $5,000 position.</span>
            </p>
          </div>
        </section>

        {/* vs Traditional */}
        <section>
          <div className="text-center mb-10">
            <Badge className="mb-4 bg-white/10 text-white/60 border-white/20">Comparison</Badge>
            <h2 className="text-3xl font-bold mb-4" data-testid="text-compare-heading">
              Tokenized Real Estate vs. The Alternatives
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">
              Compare what you get as a buyer in a traditional syndicate versus a Metti real estate token.
            </p>
          </div>

          <div className="rounded-md border border-white/10 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  <th className="text-left px-5 py-3 text-white/50 font-medium">What You Get</th>
                  <th className="text-left px-5 py-3 text-white/40 font-medium">Traditional Syndicate / REIT</th>
                  <th className="text-left px-5 py-3 text-white/70 font-medium">Metti Real Estate Token</th>
                </tr>
              </thead>
              <tbody>
                {vsTraditional.map((row, i) => (
                  <tr key={i} className="border-b border-white/10 last:border-0" data-testid={`row-compare-${i}`}>
                    <td className="px-5 py-3 text-white/60">{row.metric}</td>
                    <td className="px-5 py-3 text-white/30">{row.old}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                        <span className="text-white/80 font-medium">{row.token}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Asset types */}
        <section>
          <div className="text-center mb-10">
            <Badge className="mb-4 bg-white/10 text-white/60 border-white/20">What to Buy</Badge>
            <h2 className="text-3xl font-bold mb-4" data-testid="text-assets-heading">
              Types of Properties You Can Invest In
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">
              From stable residential income to higher-return development plays — choose the risk and yield profile that fits your goals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {assetTypes.map((asset, i) => (
              <div
                key={i}
                className="rounded-md border border-white/10 bg-white/5 p-6"
                data-testid={`card-asset-${i}`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-md bg-white/10 w-9 h-9 flex items-center justify-center flex-shrink-0">
                    <asset.icon className="w-4 h-4 text-white/60" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-white text-sm">{asset.title}</p>
                  </div>
                  <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 text-xs flex-shrink-0">{asset.yield}</Badge>
                </div>
                <p className="text-sm text-white/50 leading-relaxed mt-3">{asset.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* The equality argument */}
        <section>
          <div className="rounded-md border border-white/20 bg-white/5 p-10">
            <div className="max-w-3xl mx-auto text-center">
              <div className="p-3 rounded-md bg-white/10 w-12 h-12 flex items-center justify-center mx-auto mb-6">
                <Coins className="w-6 h-6 text-white/60" />
              </div>
              <h2 className="text-2xl font-bold mb-5" data-testid="text-equality-heading">
                The Same Deal. Regardless of How Much You Invest.
              </h2>
              <p className="text-white/60 leading-relaxed mb-5">
                For decades, the best real estate deals — the commercial properties with strong cap rates, experienced operators, and institutional-quality assets — required a minimum check of $250,000 or more. Everyone below that threshold was steered toward retail REITs at lower yields and higher fees.
              </p>
              <p className="text-white/60 leading-relaxed mb-5">
                Tokenization removes the minimum as a gating mechanism. A $500 Metti real estate token and a $500,000 Metti real estate token hold the exact same asset. They receive the exact same proportional income. They have the exact same legal claim on appreciation and sale proceeds. The token doesn't know — and doesn't care — who you are.
              </p>
              <div className="grid sm:grid-cols-3 gap-4 mt-8 text-left">
                {[
                  { label: "Same asset", detail: "Institutional-grade property, not a retail substitute" },
                  { label: "Same terms", detail: "Same cap rate, same lease structure, same operating agreements" },
                  { label: "Same rights", detail: "Proportional income, appreciation, and SPV legal protections" },
                ].map((item, i) => (
                  <div key={i} className="rounded-md border border-white/10 p-4" data-testid={`equality-point-${i}`}>
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <p className="font-semibold text-white text-sm">{item.label}</p>
                    </div>
                    <p className="text-xs text-white/40 leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* What makes a token liquid */}
        <section>
          <div className="text-center mb-10">
            <Badge className="mb-4 bg-white/10 text-white/60 border-white/20">Liquidity Explained</Badge>
            <h2 className="text-3xl font-bold mb-4" data-testid="text-liquidity-heading">
              Why Tokens Resell at a Premium
            </h2>
            <p className="text-white/50 max-w-xl mx-auto leading-relaxed">
              This is the mechanism most platforms don't explain clearly.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                icon: Lock,
                title: "Traditional real estate shares are illiquid",
                desc: "A standard LLC membership interest in a real estate syndicate can only be transferred with sponsor approval, legal documentation, and often a lengthy qualification process. Finding a buyer yourself is nearly impossible. The illiquidity discount embedded in this structure reduces what buyers are willing to pay."
              },
              {
                icon: RefreshCw,
                title: "Tokens are liquid — and buyers pay for that",
                desc: "A Metti real estate token can be listed on the secondary marketplace and sold to any qualified buyer in minutes. This flexibility has a measurable value to buyers — they pay a premium above the underlying NAV (net asset value) to get it. You capture that premium when you sell."
              },
              {
                icon: PieChart,
                title: "More buyers = higher clearing price",
                desc: "A traditional syndicate searches for one buyer willing to buy the whole position. The Metti secondary market has hundreds of buyers competing for available tokens. Basic supply and demand: more buyers bidding on the same asset pushes the clearing price up. This is the liquidity premium."
              },
              {
                icon: Wallet,
                title: "Your tokens compound this advantage",
                desc: "Because Metti tokens also carry income rights, verification records, and a transparent price history, informed buyers are willing to pay above NAV for a token that already has an established yield track record. A 12-month-old token with documented distribution history is more valuable than a new offering at the same NAV."
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex gap-5 rounded-md border border-white/10 bg-white/5 p-6"
                data-testid={`liquidity-point-${i}`}
              >
                <div className="p-2.5 rounded-md bg-white/10 flex-shrink-0 w-10 h-10 flex items-center justify-center mt-0.5">
                  <item.icon className="w-4 h-4 text-white/60" />
                </div>
                <div>
                  <p className="font-semibold text-white mb-2">{item.title}</p>
                  <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer CTA strip */}
        <section className="flex flex-wrap justify-between items-center gap-6 pt-4 border-t border-white/10">
          <div>
            <p className="font-semibold text-white mb-1">Ready to invest in real estate from $500?</p>
            <p className="text-sm text-white/40">Browse available tokenized properties on the Metti platform.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/invest">
              <Button size="default" data-testid="button-go-invest">
                Browse Properties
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
          <p className="text-xs text-white/20">For informational purposes only. Not investment advice. Returns are projections and not guaranteed. Token offerings subject to applicable securities regulations.</p>
        </div>
      </div>

    </div>
  );
}
