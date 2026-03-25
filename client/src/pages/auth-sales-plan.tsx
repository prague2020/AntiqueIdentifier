import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Building2,
  Shield,
  Landmark,
  Mail,
  Globe,
  TrendingUp,
  Users,
  DollarSign,
  Target,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Star,
  Clock,
  Zap,
} from "lucide-react";
import { useState } from "react";

const SECTORS = [
  {
    id: "customs",
    icon: Shield,
    color: "blue",
    label: "Customs & Border Agencies",
    tagline: "Government contracts — slow to close, large in scale",
    contractSize: "$500K – $5M+",
    salesCycle: "12–24 months",
    priority: "Long-Term",
    priorityColor: "secondary",
    pitch: "Port authorities intercept millions of counterfeit shipments annually. AI-powered authentication at point of inspection dramatically reduces manual review time and increases detection accuracy — CBP alone seizes over $2.5B in counterfeit goods yearly.",
    valueProps: [
      "Real-time AI authentication integrated with existing scanning hardware",
      "Reduces reliance on specialist human authenticators at ports",
      "Audit trail and case documentation built in",
      "Scales across all ports nationally with one deployment",
    ],
    approach: "Target brand protection / trade enforcement divisions. Pursue pilot grants through DHS Science & Technology Directorate (US) or Innovate UK (UK). Government procurement requires FedRAMP or equivalent security certification — start the process early.",
    contacts: [
      {
        org: "US Customs & Border Protection (CBP)",
        country: "United States",
        division: "Office of Trade — Enforcement Programs",
        contact: "Trade Enforcement Director",
        email: "cbp_trade_enforcement@cbp.dhs.gov",
        web: "cbp.gov/trade",
        notes: "Procurement via SAM.gov. Look for active solicitations under NAICS 541512 (Computer Systems Design). Connect at annual CBP Trade Symposium.",
      },
      {
        org: "HMRC / UK Border Force",
        country: "United Kingdom",
        division: "Fraud Investigation Service — Intellectual Property Crime Unit",
        contact: "Head of IPR Enforcement",
        email: "enquiries.eini@hmrc.gsi.gov.uk",
        web: "gov.uk/government/organisations/hm-revenue-customs",
        notes: "Approach via Innovate UK grant programmes. Also connect through the Anti-Counterfeiting Group (ACG) in the UK.",
      },
      {
        org: "EU OLAF (European Anti-Fraud Office)",
        country: "European Union",
        division: "Operations Directorate — Customs & Trade",
        contact: "Director of Operations",
        email: "olaf-info@ec.europa.eu",
        web: "ec.europa.eu/anti-fraud",
        notes: "EU Horizon Europe grants available for AI/anti-fraud tools. Best entry via consortium with a European university or research institution.",
      },
      {
        org: "Canada Border Services Agency (CBSA)",
        country: "Canada",
        division: "Trade Compliance — Intellectual Property Rights",
        contact: "A/Director, Trade Programs",
        email: "contact@cbsa-asfc.gc.ca",
        web: "cbsa-asfc.gc.ca",
        notes: "Procurement via Buyandsell.gc.ca. Canada has a dedicated IP crime strategy — good fit. Consider approaching via Canadian IP Office partnership.",
      },
      {
        org: "Singapore Customs",
        country: "Singapore",
        division: "Tradenet / Trade Facilitation Branch",
        contact: "Director, Procedures & Systems Branch",
        email: "customs_feedback@customs.gov.sg",
        web: "customs.gov.sg",
        notes: "Singapore actively pilots new tech through its Customs@SG programme. Strong digital-first government culture — fast pilot approvals.",
      },
      {
        org: "Australian Border Force (ABF)",
        country: "Australia",
        division: "Trade Modernisation Branch",
        contact: "National Manager, Trade Modernisation",
        email: "ABFenquiries@homeaffairs.gov.au",
        web: "abf.gov.au",
        notes: "Australia's IP enforcement is coordinated through IP Australia. Good entry point via AusTrade export programme for tech companies.",
      },
      {
        org: "Japan Customs",
        country: "Japan",
        division: "Trade Control Department — IP Division",
        contact: "Director, Intellectual Property Division",
        email: "customs.info@mof.go.jp",
        web: "customs.go.jp/english",
        notes: "Japan is a top-5 source of luxury good sales — very active on counterfeiting. Best entered via a local Japanese partner or trading house.",
      },
    ],
  },
  {
    id: "insurance",
    icon: Building2,
    color: "amber",
    label: "Insurance Companies",
    tagline: "Fraud prevention and claims validation",
    contractSize: "$200K – $2M/yr",
    salesCycle: "6–12 months",
    priority: "Medium-Term",
    priorityColor: "secondary",
    pitch: "Art and collectibles insurance is a $10B+ annual market. Insurers face significant exposure from fraudulent claims on fake items insured as authentic. AI authentication at point of claim — and at point of policy issuance — dramatically reduces fraud risk and losses.",
    valueProps: [
      "Authenticate items at policy inception, eliminating coverage of known fakes",
      "Instantly validate claims — is the item presented the insured item?",
      "Reduce reliance on costly in-person appraisers for routine claims",
      "Build a proprietary database of insured items with AI-verified provenance",
    ],
    approach: "Target high-net-worth personal lines and fine art divisions. Lead with loss ratio improvement and fraud detection ROI. Offer a pilot on a subset of incoming claims for 90 days, with before/after fraud detection data. They buy on data.",
    contacts: [
      {
        org: "Lloyd's of London",
        country: "United Kingdom",
        division: "Fine Art & Specie Market",
        contact: "Active Underwriters — Specie & Fine Art syndicates",
        email: "enquiries@lloyds.com",
        web: "lloyds.com",
        notes: "The Art Loss Register is already embedded in Lloyd's — partner or compete with them. Target syndicates 1971 (Tokio Marine), 2987 (Brit), or 4444 (Canopius) directly.",
      },
      {
        org: "AXA XL",
        country: "United States / Global",
        division: "Fine Art & Specie",
        contact: "Head of Fine Art & Specie, Americas",
        email: "axaxl.fineart@axaxl.com",
        web: "axaxl.com/insurance/fine-art-specie",
        notes: "AXA XL is the largest fine art insurer by premium volume. They have an in-house innovation lab — approach via their 'Scale Up' vendor programme.",
      },
      {
        org: "Chubb (ACE Group)",
        country: "United States",
        division: "Personal Risk Services — Valuable Articles",
        contact: "VP, Valuable Articles Product Management",
        email: "chubb_prs@chubb.com",
        web: "chubb.com/us-en/individuals-families/products/valuable-items",
        notes: "Chubb insures more private collections than anyone in the US. They run a technology vendor programme — ask for their Innovation & Strategy team.",
      },
      {
        org: "AIG Private Client Group",
        country: "United States",
        division: "Fine Art & Collections",
        contact: "Director, Fine Art & Collections",
        email: "privateClient@aig.com",
        web: "aig.com/individuals/private-client-group",
        notes: "AIG PCG covers some of the world's most significant private collections. They already use digital tools for appraisal — a natural extension.",
      },
      {
        org: "Berkley One",
        country: "United States",
        division: "Valuables & Collectibles",
        contact: "President, Berkley One",
        email: "info@berkleyone.com",
        web: "berkleyone.com",
        notes: "Smaller, more agile insurer that actively innovates. Good pilot partner — faster procurement cycle than larger carriers.",
      },
      {
        org: "Hagerty",
        country: "United States",
        division: "Collectible Auto & Specialty",
        contact: "Head of Product Innovation",
        email: "contact@hagerty.com",
        web: "hagerty.com",
        notes: "Hagerty insures collectible vehicles — a natural extension of the authentication model to VINs, parts provenance, and classic car fraud.",
      },
      {
        org: "Helvetia Art Insurance",
        country: "Switzerland",
        division: "Art & Private Clients",
        contact: "Head of Art Competence Centre",
        email: "info@helvetia.com",
        web: "helvetia.com",
        notes: "Major European art insurer. Switzerland is home to many significant private collections and Geneva Freeport storage — high-value authentication use case.",
      },
    ],
  },
  {
    id: "auction",
    icon: Landmark,
    color: "violet",
    label: "Banks & Auction Houses",
    tagline: "Pre-sale authentication and private wealth services",
    contractSize: "$150K – $1.5M/yr",
    salesCycle: "3–9 months",
    priority: "Near-Term",
    priorityColor: "default",
    pitch: "Auction houses authenticate every lot before it goes on the block. A single embarrassing fake at Christie's or Sotheby's generates headlines and lawsuits. Private banks with art advisory desks need authentication when clients buy, sell, or use art as loan collateral — a $30B+ market.",
    valueProps: [
      "Pre-sale AI screening flags questionable lots before expensive in-person expert review",
      "Art-backed lending requires authentication — AI provides fast preliminary assessment",
      "Client-facing authentication builds trust and differentiates wealth management offering",
      "Permanent digital certificates of authenticity tied to sale records",
    ],
    approach: "Lead with speed and cost reduction in the authentication pipeline. For auction houses, offer a 'first screen' AI filter that reduces the workload on expensive human experts by 60–80%. For private banks, position as a client benefit — they offer it as a premium service to HNW clients.",
    contacts: [
      {
        org: "Christie's",
        country: "United Kingdom / Global",
        division: "Appraisal Services & Head of Sale",
        contact: "Global Head of Appraisal Services",
        email: "info@christies.com",
        web: "christies.com",
        notes: "Christie's has an in-house tech lab (Christie's Tech). Best approached through their Chief Technology Officer or Head of Innovation. They ran a blockchain provenance pilot in 2021.",
      },
      {
        org: "Sotheby's",
        country: "United States / Global",
        division: "Valuations & Appraisals",
        contact: "Head of Valuations, Americas",
        email: "info@sothebys.com",
        web: "sothebys.com",
        notes: "Sotheby's acquired Mei Moses (art market analytics) — very tech forward. They have an internal innovation team and venture partnerships. Strong luxury goods authentication use case.",
      },
      {
        org: "Bonhams",
        country: "United Kingdom",
        division: "Specialist Departments — Authentication",
        contact: "Head of Private Sales",
        email: "info@bonhams.com",
        web: "bonhams.com",
        notes: "Mid-tier but global. Bonhams handles a huge volume of watches, jewellery, and handbags — categories with high counterfeiting rates and strong AI authentication potential.",
      },
      {
        org: "Phillips",
        country: "United States / Global",
        division: "Head of Sale — Watches & Handbags",
        contact: "Global Head of Watches",
        email: "info@phillips.com",
        web: "phillips.com",
        notes: "Phillips focuses on watches, design, and photographs — all high-fraud categories. They are more open to partnerships than Christie's or Sotheby's due to their smaller scale.",
      },
      {
        org: "Heritage Auctions",
        country: "United States",
        division: "Consignment & Authentication",
        contact: "VP of Consignments",
        email: "consign@ha.com",
        web: "ha.com",
        notes: "World's largest collectibles auction house by lot volume. Covers coins, comics, sports cards, pop culture — massive authentication need and less legacy infrastructure than the Big 3.",
      },
      {
        org: "UBS Wealth Management",
        country: "Switzerland / Global",
        division: "Art Banking & Advisory",
        contact: "Head of Art Competence Center",
        email: "ubs-art@ubs.com",
        web: "ubs.com/global/en/wealth-management/art-banking.html",
        notes: "UBS publishes the annual Art Basel / UBS Art Market Report — the most cited in the industry. A co-branding partnership here would be transformative for credibility.",
      },
      {
        org: "Julius Baer",
        country: "Switzerland",
        division: "Art Advisory Services",
        contact: "Head of Art Advisory",
        email: "media.relations@juliusbaer.com",
        web: "juliusbaer.com",
        notes: "Julius Baer provides art-backed loans and advisory to UHNW clients. They require authentication as part of the lending process — immediate operational need.",
      },
      {
        org: "JPMorgan Private Bank",
        country: "United States",
        division: "Art Advisory & Finance",
        contact: "Head of Art Finance",
        email: "privatebank.jpmorganchase.com",
        web: "privatebank.jpmorgan.com",
        notes: "JPMorgan has the largest art finance book in the US. Uses authentication for loan collateral valuation. Approach via their wealth management innovation team.",
      },
      {
        org: "Citibank Private Bank",
        country: "United States",
        division: "Art Advisory Group",
        contact: "Head of Art Advisory",
        email: "citiprivatebank@citi.com",
        web: "privatebank.citibank.com",
        notes: "Citi Art Advisory is one of the oldest bank art services. They authenticate and advise on 1,000+ works per year for lending purposes.",
      },
    ],
  },
];

const STOCK_OFFERING = {
  headline: "Funding Growth Through Public Equity",
  summary: "Collector AI is raising growth capital by offering equity to strategic enterprise partners. Institutional buyers who integrate the platform receive preferential access to an early-stage public offering — aligning their financial interest with the platform's success and accelerating adoption across their networks.",
  points: [
    {
      title: "Strategic Alignment",
      desc: "Partners who hold equity become advocates, not just customers. Their success is tied directly to the platform's growth.",
    },
    {
      title: "Preferential Pricing",
      desc: "Early institutional investors receive shares at pre-public pricing — a meaningful discount to future market value as revenue scales.",
    },
    {
      title: "Revenue Share Option",
      desc: "In lieu of (or in addition to) equity, large-volume partners can negotiate a revenue share on authentications they facilitate.",
    },
    {
      title: "Board Observer Rights",
      desc: "Anchor investors ($500K+) receive quarterly board briefings and input on product roadmap — ensuring the platform evolves to meet their operational needs.",
    },
  ],
  use_of_funds: [
    { item: "AI Model Training — Expanded Brand Coverage", pct: 35 },
    { item: "Regulatory Compliance & Certifications (FedRAMP, ISO)", pct: 20 },
    { item: "Enterprise Sales & Business Development", pct: 20 },
    { item: "Platform Infrastructure & API Scaling", pct: 15 },
    { item: "Legal, IP Protection & Patent Filing", pct: 10 },
  ],
};

function SectorCard({ sector }: { sector: typeof SECTORS[0] }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = sector.icon;

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-md bg-muted">
              <Icon className="h-6 w-6 text-foreground" />
            </div>
            <div>
              <CardTitle className="text-xl">{sector.label}</CardTitle>
              <p className="text-base text-muted-foreground mt-0.5">{sector.tagline}</p>
            </div>
          </div>
          <Badge variant={sector.priorityColor as any}>{sector.priority}</Badge>
        </div>

        <div className="flex flex-wrap gap-5 mt-3">
          <div className="flex items-center gap-2 text-base">
            <DollarSign className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Contract size:</span>
            <span className="font-semibold">{sector.contractSize}</span>
          </div>
          <div className="flex items-center gap-2 text-base">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Sales cycle:</span>
            <span className="font-semibold">{sector.salesCycle}</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        <p className="text-base text-muted-foreground leading-relaxed">{sector.pitch}</p>

        <div>
          <p className="text-base font-semibold mb-3">Key Value Propositions</p>
          <ul className="space-y-2">
            {sector.valueProps.map((vp, i) => (
              <li key={i} className="flex items-start gap-2 text-base text-muted-foreground">
                <Zap className="h-4 w-4 mt-0.5 shrink-0 text-foreground" />
                {vp}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-muted rounded-md p-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-2">Sales Approach</p>
          <p className="text-base text-muted-foreground leading-relaxed">{sector.approach}</p>
        </div>

        <Button
          variant="outline"
          className="w-full"
          onClick={() => setExpanded(!expanded)}
          data-testid={`button-expand-${sector.id}`}
        >
          {expanded ? (
            <><ChevronUp className="h-4 w-4 mr-2" />Hide Call List ({sector.contacts.length} targets)</>
          ) : (
            <><ChevronDown className="h-4 w-4 mr-2" />Show Call List ({sector.contacts.length} targets)</>
          )}
        </Button>

        {expanded && (
          <div className="space-y-4 pt-1">
            <p className="text-base font-semibold">Sales Call List</p>
            {sector.contacts.map((c, i) => (
              <div key={i} className="border rounded-md p-4 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-base">{c.org}</p>
                    <p className="text-sm text-muted-foreground mt-0.5">{c.country} · {c.division}</p>
                  </div>
                  <Badge variant="outline" className="shrink-0">{c.country}</Badge>
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Users className="h-4 w-4 shrink-0" />
                    <span>{c.contact}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4 shrink-0" />
                    <span>{c.email}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Globe className="h-4 w-4 shrink-0" />
                    <span>{c.web}</span>
                  </div>
                </div>
                <div className="bg-muted rounded px-3 py-2">
                  <p className="text-sm text-muted-foreground leading-relaxed">{c.notes}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function AuthSalesPlanPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">

        {/* Header */}
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Badge variant="default">Confidential</Badge>
            <Badge variant="outline">Enterprise Sales</Badge>
          </div>
          <h1 className="text-4xl font-bold">Authentication Sales Plan</h1>
          <p className="text-lg text-muted-foreground mt-3 max-w-2xl leading-relaxed">
            Strategic roadmap for monetising Collector AI's anti-counterfeiting technology across three high-value enterprise verticals — government customs, insurance, and financial/auction institutions.
          </p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Target Verticals", value: "3", icon: Target },
            { label: "Prospect Organisations", value: "21", icon: Building2 },
            { label: "Total Addressable Market", value: "$40B+", icon: TrendingUp },
            { label: "Est. Year-1 Revenue Potential", value: "$2–8M", icon: DollarSign },
          ].map((stat) => (
            <Card key={stat.label}>
              <CardContent className="pt-5 pb-5">
                <stat.icon className="h-5 w-5 text-muted-foreground mb-3" />
                <p className="text-3xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Equity / Stock Offering */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-md bg-muted">
                <Star className="h-6 w-6 text-foreground" />
              </div>
              <div>
                <CardTitle className="text-xl">Equity Offering for Strategic Partners</CardTitle>
                <p className="text-base text-muted-foreground mt-0.5">Public stock as a tool to accelerate enterprise adoption</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-base text-muted-foreground leading-relaxed">{STOCK_OFFERING.summary}</p>

            <div className="grid sm:grid-cols-2 gap-4">
              {STOCK_OFFERING.points.map((p) => (
                <div key={p.title} className="bg-muted rounded-md p-4">
                  <p className="text-base font-semibold">{p.title}</p>
                  <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>

            <div>
              <p className="text-base font-semibold mb-4">Use of Raised Funds</p>
              <div className="space-y-3">
                {STOCK_OFFERING.use_of_funds.map((f) => (
                  <div key={f.item}>
                    <div className="flex justify-between text-base mb-1.5">
                      <span className="text-muted-foreground">{f.item}</span>
                      <span className="font-semibold">{f.pct}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-foreground rounded-full"
                        style={{ width: `${f.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sector Plans */}
        <div>
          <h2 className="text-2xl font-bold mb-2">Target Verticals</h2>
          <p className="text-base text-muted-foreground mb-6">
            Expand each vertical to reveal the full sales call list with contacts, divisions, and outreach notes.
          </p>
          <div className="space-y-6">
            {SECTORS.map((sector) => (
              <SectorCard key={sector.id} sector={sector} />
            ))}
          </div>
        </div>

        {/* Sales Execution Timeline */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-md bg-muted">
                <Clock className="h-6 w-6 text-foreground" />
              </div>
              <CardTitle className="text-xl">Recommended Sales Execution Timeline</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  phase: "Phase 1 — Months 1–3",
                  label: "Warm Outreach & Pilots",
                  steps: [
                    "Contact Heritage Auctions, Bonhams, and Phillips — smaller auction houses are faster to pilot",
                    "Reach out to Berkley One and Hagerty insurance — agile procurement, faster pilot approvals",
                    "Begin SAM.gov registration for US government contracting eligibility",
                    "Prepare a one-page authentication ROI calculator specific to each vertical",
                  ],
                },
                {
                  phase: "Phase 2 — Months 4–8",
                  label: "Anchor Client Close",
                  steps: [
                    "Present pilot results to Christie's, Sotheby's, AXA XL, and Chubb",
                    "Engage CBP's Science & Technology Directorate with a formal capability brief",
                    "File FedRAMP readiness assessment to unlock government procurement",
                    "Close first equity partner — ideally an insurance carrier or auction house",
                  ],
                },
                {
                  phase: "Phase 3 — Months 9–18",
                  label: "Scale & International Expansion",
                  steps: [
                    "Activate European pipeline: Lloyd's, UBS Art Banking, HMRC, EU OLAF",
                    "Japan and Singapore customs pilots via local partners",
                    "Offer equity at scale to 2–3 anchor customers to align long-term incentives",
                    "Begin Series A or public offering preparation with traction data from Phase 1–2",
                  ],
                },
              ].map((phase) => (
                <div key={phase.phase} className="border rounded-md p-5">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <Badge variant="outline">{phase.phase}</Badge>
                    <span className="font-semibold text-base">{phase.label}</span>
                  </div>
                  <ul className="space-y-2">
                    {phase.steps.map((step, i) => (
                      <li key={i} className="flex items-start gap-2 text-base text-muted-foreground">
                        <span className="text-foreground font-semibold shrink-0">{i + 1}.</span>
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <div className="border rounded-md p-8 text-center space-y-4">
          <p className="text-lg font-semibold">Ready to start outreach?</p>
          <p className="text-base text-muted-foreground max-w-md mx-auto">
            Use the call lists above to prioritise your first 10 outreach conversations. Focus Phase 1 on auction houses and specialty insurers — fastest path to a signed pilot agreement.
          </p>
          <Button data-testid="button-download-plan">
            <ExternalLink className="h-4 w-4 mr-2" />
            Print / Export This Plan
          </Button>
        </div>

      </main>
    </div>
  );
}
