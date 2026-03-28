import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ChevronRight,
  ChevronLeft,
  Check,
  RefreshCw,
  Edit3,
  FileText,
  Building2,
  TrendingUp,
  Users,
  Target,
  BarChart3,
  Briefcase,
  Megaphone,
  Settings,
  DollarSign,
  PieChart,
  AlertTriangle,
  Loader2,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

// ── Section Definitions ──────────────────────────────────────────────────────

const PLAN_SECTIONS = [
  {
    id: "executive_summary",
    title: "Executive Summary",
    icon: FileText,
    description:
      "A concise, compelling overview of the entire plan — written last, presented first. This is the section investors read first and most carefully.",
    questions: [
      {
        id: "problem",
        label: "What problem does your business solve?",
        placeholder:
          "e.g. Counterfeit luxury goods cost the industry $500B annually and there is no fast, scalable solution...",
      },
      {
        id: "solution",
        label: "What is your solution and how does it work?",
        placeholder:
          "e.g. An AI-powered three-tier authentication platform that identifies fakes in seconds via a mobile app...",
      },
      {
        id: "traction",
        label: "What traction or milestones have you already achieved?",
        placeholder:
          "e.g. 500 beta users, $50K in pilot revenue, 2 signed enterprise pilots, patent pending...",
      },
      {
        id: "ask",
        label: "What are you asking for in this document?",
        placeholder:
          "e.g. Raising $2M Seed round to fund enterprise sales expansion and AI model training...",
      },
    ],
  },
  {
    id: "business_overview",
    title: "Business Overview",
    icon: Building2,
    description:
      "Your company's mission, vision, founding story, and legal structure.",
    questions: [
      {
        id: "mission",
        label: "What is your mission statement?",
        placeholder:
          "e.g. To make authentic luxury goods verifiable by anyone, anywhere, in seconds...",
      },
      {
        id: "founded",
        label: "When was the company founded and where is it based?",
        placeholder:
          "e.g. Founded in 2023, headquartered in London with a remote engineering team...",
      },
      {
        id: "structure",
        label: "What is the legal structure?",
        placeholder:
          "e.g. Private limited company (Ltd) registered in England & Wales, company number 12345678...",
      },
      {
        id: "story",
        label:
          "What is the founding story? Why did you start this company?",
        placeholder:
          "e.g. The founders identified the problem while working in luxury retail and brand protection for 15 years...",
      },
    ],
  },
  {
    id: "market_analysis",
    title: "Industry & Market Analysis",
    icon: TrendingUp,
    description:
      "Research on market size, growth trends, and the broader industry landscape your business operates in.",
    questions: [
      {
        id: "industry_size",
        label:
          "What is the total addressable market (TAM) size and growth rate?",
        placeholder:
          "e.g. $40B global anti-counterfeiting market, growing at 11% CAGR through 2030...",
      },
      {
        id: "trends",
        label:
          "What are the key market trends driving demand for your solution?",
        placeholder:
          "e.g. Rise of online luxury resale, stricter IP enforcement regulations, AI cost reduction...",
      },
      {
        id: "regulation",
        label:
          "What regulatory or standards environment does your industry operate in?",
        placeholder:
          "e.g. TRIPS Agreement, EU Anti-Counterfeiting Regulation, US SHOP SAFE Act...",
      },
      {
        id: "timing",
        label: "Why is now the right time for this business?",
        placeholder:
          "e.g. AI capabilities have only recently reached the accuracy required; enforcement budgets are rising post-COVID...",
      },
    ],
  },
  {
    id: "target_market",
    title: "Target Market & Customer Profile",
    icon: Target,
    description:
      "Who your customers are, what they need, how they buy, and how large the opportunity is.",
    questions: [
      {
        id: "customer_type",
        label: "Who is your primary customer? (B2B, B2C, or B2G)",
        placeholder:
          "e.g. B2B — enterprise clients including customs agencies, insurers, and auction houses...",
      },
      {
        id: "customer_profile",
        label: "Describe your ideal customer profile in detail",
        placeholder:
          "e.g. Fine art insurer with $500M+ in annual premium seeking to reduce fraudulent claims by 30%...",
      },
      {
        id: "pain_points",
        label:
          "What are the specific pain points your customers experience today?",
        placeholder:
          "e.g. Current authentication takes 2–3 weeks and costs $2,000+ per item; no scalable solution exists...",
      },
      {
        id: "geography",
        label: "What is your initial geographic focus and why?",
        placeholder:
          "e.g. UK and US first — strongest luxury markets, clearest enforcement frameworks, most accessible procurement...",
      },
    ],
  },
  {
    id: "competitive_analysis",
    title: "Competitive Analysis",
    icon: BarChart3,
    description:
      "Your competitive landscape, how you compare, and what makes you hard to displace.",
    questions: [
      {
        id: "competitors",
        label: "Who are your top 3–5 direct competitors?",
        placeholder:
          "e.g. Entrupy ($50M raised, watches/handbags only), Legitmark (manual review model), Art Loss Register (theft only)...",
      },
      {
        id: "advantages",
        label: "What are your key competitive advantages?",
        placeholder:
          "e.g. Three-tier AI pipeline achieves 94% accuracy vs. industry average 70%; covers 50+ brand categories vs. competitors' 3–5...",
      },
      {
        id: "moat",
        label:
          "What is your competitive moat — what makes you hard to copy?",
        placeholder:
          "e.g. Proprietary training dataset of 2M+ authenticated items; exclusive data-sharing agreements with 3 major brands...",
      },
      {
        id: "weaknesses",
        label:
          "What weaknesses do competitors have that you exploit?",
        placeholder:
          "e.g. All incumbents are category-specific; we are the only category-agnostic platform with a single API...",
      },
    ],
  },
  {
    id: "products_services",
    title: "Products & Services",
    icon: Briefcase,
    description:
      "What you sell, how it works technically, your pricing model, and your product roadmap.",
    questions: [
      {
        id: "core_product",
        label: "What is your core product or service?",
        placeholder:
          "e.g. AI authentication API + white-label mobile app + enterprise dashboard with certificate issuance...",
      },
      {
        id: "pricing",
        label: "What is your pricing model?",
        placeholder:
          "e.g. SaaS licensing at $200K–$2M/year for enterprise clients; per-authentication API at $0.50–$2.00 for SMEs...",
      },
      {
        id: "margin",
        label:
          "What is your estimated gross margin and why?",
        placeholder:
          "e.g. 78% gross margin — software with near-zero marginal cost per authentication after infrastructure...",
      },
      {
        id: "roadmap",
        label: "What is on your 12–24 month product roadmap?",
        placeholder:
          "e.g. Q1: Expand to watches & jewellery. Q2: FedRAMP compliance. Q3: Physical NFC chip integration. Q4: Asia Pacific launch...",
      },
    ],
  },
  {
    id: "marketing_strategy",
    title: "Marketing & Sales Strategy",
    icon: Megaphone,
    description:
      "How you will reach customers, your acquisition model, and how you convert and retain them.",
    questions: [
      {
        id: "channels",
        label: "What are your primary marketing and sales channels?",
        placeholder:
          "e.g. Direct enterprise sales team, industry conference sponsorships, insurance broker referral network...",
      },
      {
        id: "cac_ltv",
        label:
          "What is your estimated customer acquisition cost (CAC) and lifetime value (LTV)?",
        placeholder:
          "e.g. Enterprise CAC $25K (6-month sales cycle), LTV $400K over 5-year contract; LTV:CAC ratio 16:1...",
      },
      {
        id: "sales_process",
        label: "Describe your sales process from first contact to close",
        placeholder:
          "e.g. Warm intro → demo → 90-day pilot → contract negotiation → close. Average 6-month cycle for enterprise...",
      },
      {
        id: "partnerships",
        label:
          "What strategic partnerships will accelerate customer acquisition?",
        placeholder:
          "e.g. Lloyd's of London broker network, Christie's authentication partnership, HSI technology partnership...",
      },
    ],
  },
  {
    id: "operations",
    title: "Operations Plan",
    icon: Settings,
    description:
      "How the business runs day-to-day, your technology infrastructure, and how you scale.",
    questions: [
      {
        id: "processes",
        label: "What are the key operational processes?",
        placeholder:
          "e.g. Image ingestion → AI pipeline processing → human review queue → certificate issuance → API delivery...",
      },
      {
        id: "technology",
        label:
          "What technology infrastructure does the business rely on?",
        placeholder:
          "e.g. AWS cloud, PostgreSQL on Neon, React/Node.js stack, Nyckel AI, OpenAI GPT-4, Stripe...",
      },
      {
        id: "suppliers",
        label: "Who are your key vendors, suppliers, or operational partners?",
        placeholder:
          "e.g. Nyckel AI (primary model), OpenAI (analysis), Stripe (payments), Neon (database)...",
      },
      {
        id: "scalability",
        label: "How does the operation scale as volume grows?",
        placeholder:
          "e.g. Fully cloud-native with auto-scaling; no marginal cost per additional authentication; AI improves with volume...",
      },
    ],
  },
  {
    id: "management_team",
    title: "Management & Team",
    icon: Users,
    description:
      "The leadership team, their relevant experience, advisors, and planned hires.",
    questions: [
      {
        id: "founders",
        label: "Who are the founders and key executives?",
        placeholder:
          "e.g. CEO: Jane Smith — 15 years luxury retail and brand protection. CTO: James Lee — former Google AI research lead...",
      },
      {
        id: "strengths",
        label:
          "What are the team's key strengths and most relevant credentials?",
        placeholder:
          "e.g. Combined 40 years across AI, luxury goods, and enterprise SaaS. Two successful exits between the founding team...",
      },
      {
        id: "advisors",
        label:
          "Do you have advisors or board members? Who are they and why do they matter?",
        placeholder:
          "e.g. Advisory board includes the former Head of IP Enforcement at UK Border Force and a partner at a top IP law firm...",
      },
      {
        id: "hires",
        label: "What key hires are planned in the next 12 months?",
        placeholder:
          "e.g. VP of Enterprise Sales, Head of Compliance, 3× ML engineers, 1× Customer Success Manager...",
      },
    ],
  },
  {
    id: "financial_projections",
    title: "Financial Projections",
    icon: DollarSign,
    description:
      "Revenue forecasts, cost structure, path to profitability, and the key assumptions behind your numbers.",
    questions: [
      {
        id: "revenue_model",
        label: "Describe your revenue model and primary income streams",
        placeholder:
          "e.g. 80% recurring SaaS licensing fees, 15% per-authentication API, 5% professional services...",
      },
      {
        id: "projections",
        label:
          "What are your Year 1, 2, and 3 revenue projections?",
        placeholder:
          "e.g. Year 1: $500K, Year 2: $2M, Year 3: $6M — based on 3, 10, and 25 enterprise clients respectively...",
      },
      {
        id: "costs",
        label:
          "What are your main cost categories and current monthly burn rate?",
        placeholder:
          "e.g. Salaries 60%, cloud infrastructure 15%, sales & marketing 20%, legal 5%. Burn: $150K/month...",
      },
      {
        id: "breakeven",
        label: "When do you expect to reach cash-flow break-even?",
        placeholder:
          "e.g. Month 18 post-funding, at approximately $180K MRR from 9 enterprise clients...",
      },
      {
        id: "assumptions",
        label:
          "What are the key assumptions behind your financial projections?",
        placeholder:
          "e.g. 3 enterprise closes in Year 1, 70% gross logo retention, 120% net revenue retention, 30% annual price uplift...",
      },
    ],
  },
  {
    id: "funding",
    title: "Funding Requirements",
    icon: PieChart,
    description:
      "How much capital you need, how it will be deployed, what investors receive, and what milestones the money unlocks.",
    questions: [
      {
        id: "amount",
        label: "How much are you raising in this round?",
        placeholder:
          "e.g. $2M Seed round — first institutional capital...",
      },
      {
        id: "use_of_funds",
        label: "How will the funds be used? (break down by category)",
        placeholder:
          "e.g. 40% AI model training & product, 30% enterprise sales team, 20% marketing, 10% legal & compliance...",
      },
      {
        id: "structure",
        label: "What is the proposed investment structure?",
        placeholder:
          "e.g. Equity at $8M pre-money valuation, or convertible note with 20% discount at Series A...",
      },
      {
        id: "milestones",
        label:
          "What specific milestones will this funding help you achieve?",
        placeholder:
          "e.g. Sign 5 enterprise clients, achieve FedRAMP certification, reach $1M ARR, hire VP Sales and 3 ML engineers...",
      },
    ],
  },
  {
    id: "risk_analysis",
    title: "Risk Analysis & Mitigation",
    icon: AlertTriangle,
    description:
      "Honest assessment of key risks facing the business and specific strategies to manage them.",
    questions: [
      {
        id: "market_risks",
        label: "What are the main market or commercial risks?",
        placeholder:
          "e.g. Enterprise sales cycles longer than projected; economic downturn reducing luxury spend and insurance budgets...",
      },
      {
        id: "operational_risks",
        label: "What are the key operational or technology risks?",
        placeholder:
          "e.g. AI model accuracy below threshold in new categories; cloud infrastructure failure during peak usage...",
      },
      {
        id: "regulatory_risks",
        label: "What regulatory or legal risks does the business face?",
        placeholder:
          "e.g. GDPR compliance for image processing; changes to IP enforcement law reducing demand; patent challenge...",
      },
      {
        id: "mitigation",
        label: "How are you mitigating the key risks identified above?",
        placeholder:
          "e.g. Pilot contracts reduce adoption risk; IP filed in 5 jurisdictions; ISO 27001 certification in progress...",
      },
    ],
  },
];

// ── Types ────────────────────────────────────────────────────────────────────

type DocType = "business_plan" | "prospectus";
type Phase = "planning" | "building" | "complete";

interface PlanConfig {
  docType: DocType;
  companyName: string;
  industry: string;
  keyIdeas: string;
  fundingTarget: string;
}

interface SectionState {
  answers: Record<string, string>;
  content: string;
  status: "pending" | "generating" | "done";
}

// ── Planning Phase ───────────────────────────────────────────────────────────

function PlanningPhase({
  onStart,
}: {
  onStart: (config: PlanConfig) => void;
}) {
  const [config, setConfig] = useState<PlanConfig>({
    docType: "business_plan",
    companyName: "",
    industry: "",
    keyIdeas: "",
    fundingTarget: "",
  });

  const canStart =
    config.companyName.trim() && config.industry.trim() && config.keyIdeas.trim();

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Business Plan Builder</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Answer a series of focused questions and the AI will build a
          professional{" "}
          {config.docType === "prospectus"
            ? "public company prospectus"
            : "business plan"}{" "}
          section by section. You can revise any section individually at the
          end.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Document Setup</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label className="text-base font-semibold mb-3 block">
              Document Type
            </Label>
            <div className="grid grid-cols-2 gap-3">
              {(
                [
                  {
                    value: "business_plan",
                    label: "Business Plan",
                    desc: "For investors, lenders, and internal planning",
                  },
                  {
                    value: "prospectus",
                    label: "Public Prospectus",
                    desc: "For public offerings, token sales, and IPOs",
                  },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.value}
                  onClick={() =>
                    setConfig((c) => ({ ...c, docType: opt.value }))
                  }
                  className={`text-left border rounded-md p-4 transition-colors ${
                    config.docType === opt.value
                      ? "border-foreground bg-muted"
                      : "border-border hover-elevate"
                  }`}
                  data-testid={`button-doctype-${opt.value}`}
                >
                  <p className="font-semibold text-base">{opt.label}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {opt.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="company-name" className="text-base font-semibold">
                Company Name *
              </Label>
              <Input
                id="company-name"
                placeholder="e.g. Metti Art Ltd"
                value={config.companyName}
                onChange={(e) =>
                  setConfig((c) => ({ ...c, companyName: e.target.value }))
                }
                data-testid="input-company-name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="industry" className="text-base font-semibold">
                Industry *
              </Label>
              <Input
                id="industry"
                placeholder="e.g. AI / Anti-Counterfeiting / Luxury Tech"
                value={config.industry}
                onChange={(e) =>
                  setConfig((c) => ({ ...c, industry: e.target.value }))
                }
                data-testid="input-industry"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="funding-target" className="text-base font-semibold">
              Funding Target{" "}
              <span className="text-muted-foreground font-normal">(optional)</span>
            </Label>
            <Input
              id="funding-target"
              placeholder="e.g. $2M Seed Round"
              value={config.fundingTarget}
              onChange={(e) =>
                setConfig((c) => ({ ...c, fundingTarget: e.target.value }))
              }
              data-testid="input-funding-target"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="key-ideas" className="text-base font-semibold">
              Key Ideas *
            </Label>
            <p className="text-sm text-muted-foreground">
              Describe your business, the problem you solve, and anything
              important the AI should know before building your plan. The more
              detail you provide here, the better every section will be.
            </p>
            <Textarea
              id="key-ideas"
              placeholder={`e.g. We are building an AI-powered authentication platform for luxury goods — handbags, watches, and art. Our three-tier AI system (Nyckel + Google Lens + GPT-4) identifies fakes with 94% accuracy. We currently have 500 beta users and 2 enterprise pilots. We are targeting customs agencies ($500K–$2M contracts), insurers, and auction houses. Our competitive moat is our proprietary dataset of 2M+ authenticated items. We plan to raise $2M to hire 3 enterprise sales reps and expand to 50 brand categories.`}
              value={config.keyIdeas}
              onChange={(e) =>
                setConfig((c) => ({ ...c, keyIdeas: e.target.value }))
              }
              className="min-h-40 text-base"
              data-testid="textarea-key-ideas"
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between">
        <div>
          <p className="text-base font-semibold">
            {PLAN_SECTIONS.length} sections to build
          </p>
          <p className="text-sm text-muted-foreground">
            You'll answer a few questions for each section, then accept or
            regenerate the AI draft.
          </p>
        </div>
        <Button
          size="lg"
          disabled={!canStart}
          onClick={() => onStart(config)}
          data-testid="button-start-building"
        >
          Start Building
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}

// ── Building Phase ───────────────────────────────────────────────────────────

function BuildingPhase({
  config,
  sections,
  currentIndex,
  onUpdateAnswers,
  onGenerate,
  onAccept,
  onRegenerate,
  onBack,
}: {
  config: PlanConfig;
  sections: SectionState[];
  currentIndex: number;
  onUpdateAnswers: (sectionIndex: number, answers: Record<string, string>) => void;
  onGenerate: (sectionIndex: number) => void;
  onAccept: (sectionIndex: number) => void;
  onRegenerate: (sectionIndex: number) => void;
  onBack: (sectionIndex: number) => void;
}) {
  const section = PLAN_SECTIONS[currentIndex];
  const state = sections[currentIndex];
  const Icon = section.icon;

  const completedCount = sections.filter((s) => s.status === "done").length;
  const progress = Math.round((completedCount / PLAN_SECTIONS.length) * 100);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Progress */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <p className="text-base font-semibold">
            Section {currentIndex + 1} of {PLAN_SECTIONS.length}
          </p>
          <p className="text-sm text-muted-foreground">
            {completedCount} completed
          </p>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-foreground rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        {/* Section pills */}
        <div className="flex flex-wrap gap-2 mt-3">
          {PLAN_SECTIONS.map((s, i) => {
            const sState = sections[i];
            return (
              <div
                key={s.id}
                className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-medium border ${
                  i === currentIndex
                    ? "bg-foreground text-background border-foreground"
                    : sState?.status === "done"
                    ? "bg-muted border-muted-foreground/30 text-muted-foreground"
                    : "border-muted text-muted-foreground"
                }`}
              >
                {sState?.status === "done" && i !== currentIndex && (
                  <Check className="h-3 w-3" />
                )}
                {s.title}
              </div>
            );
          })}
        </div>
      </div>

      {/* Current section */}
      <Card>
        <CardHeader>
          <div className="flex items-start gap-3">
            <div className="p-3 rounded-md bg-muted mt-0.5">
              <Icon className="h-5 w-5 text-foreground" />
            </div>
            <div>
              <CardTitle className="text-2xl">{section.title}</CardTitle>
              <p className="text-base text-muted-foreground mt-1 leading-relaxed">
                {section.description}
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Questions */}
          {state.status !== "done" && (
            <div className="space-y-5">
              <p className="text-base font-semibold">
                Answer these questions to guide the AI:
              </p>
              {section.questions.map((q) => (
                <div key={q.id} className="space-y-2">
                  <Label className="text-base">{q.label}</Label>
                  <Textarea
                    placeholder={q.placeholder}
                    value={state.answers[q.id] || ""}
                    onChange={(e) =>
                      onUpdateAnswers(currentIndex, {
                        ...state.answers,
                        [q.id]: e.target.value,
                      })
                    }
                    className="min-h-20 text-base"
                    data-testid={`textarea-${q.id}`}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Generating state */}
          {state.status === "generating" && (
            <div className="flex items-center gap-3 py-6 justify-center text-muted-foreground">
              <Loader2 className="h-5 w-5 animate-spin" />
              <span className="text-base">Writing {section.title}…</span>
            </div>
          )}

          {/* Generated content */}
          {state.content && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-base font-semibold">Generated Draft</p>
                {state.status !== "done" && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onRegenerate(currentIndex)}
                    data-testid="button-regenerate"
                  >
                    <RotateCcw className="h-3.5 w-3.5 mr-1.5" />
                    Regenerate
                  </Button>
                )}
              </div>
              <div className="bg-muted rounded-md p-5">
                <p className="text-base leading-relaxed whitespace-pre-line">
                  {state.content}
                </p>
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => onBack(currentIndex)}
              disabled={currentIndex === 0}
              data-testid="button-back"
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Back
            </Button>

            <div className="flex gap-3">
              {state.status !== "done" && !state.content && (
                <Button
                  onClick={() => onGenerate(currentIndex)}
                  disabled={state.status === "generating"}
                  data-testid="button-generate"
                >
                  {state.status === "generating" ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <RefreshCw className="h-4 w-4 mr-2" />
                  )}
                  Generate Section
                </Button>
              )}

              {state.content && state.status !== "done" && (
                <Button
                  onClick={() => onAccept(currentIndex)}
                  data-testid="button-accept"
                >
                  <Check className="h-4 w-4 mr-2" />
                  Accept & Continue
                </Button>
              )}

              {state.status === "done" && (
                <Button
                  onClick={() => onAccept(currentIndex)}
                  data-testid="button-next"
                >
                  Next Section
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ── Complete Phase ───────────────────────────────────────────────────────────

function CompletePlan({
  config,
  sections,
  onReviseSection,
}: {
  config: PlanConfig;
  sections: SectionState[];
  onReviseSection: (
    sectionIndex: number,
    notes: string
  ) => Promise<void>;
}) {
  const [revisingIndex, setRevisingIndex] = useState<number | null>(null);
  const [revisionNotes, setRevisionNotes] = useState("");
  const [isRevising, setIsRevising] = useState(false);

  const handleRevise = async (i: number) => {
    if (!revisionNotes.trim()) return;
    setIsRevising(true);
    await onReviseSection(i, revisionNotes);
    setIsRevising(false);
    setRevisingIndex(null);
    setRevisionNotes("");
  };

  const completedSections = PLAN_SECTIONS.filter(
    (_, i) => sections[i]?.content
  );

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <Badge variant="default" className="mb-3">
          {config.docType === "prospectus" ? "Public Prospectus" : "Business Plan"}
        </Badge>
        <h1 className="text-4xl font-bold">{config.companyName}</h1>
        <p className="text-lg text-muted-foreground mt-2">
          {config.industry} ·{" "}
          {new Date().toLocaleDateString("en-GB", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>

        <div className="flex flex-wrap gap-4 mt-4">
          <div className="bg-muted rounded-md px-4 py-3">
            <p className="text-2xl font-bold">{completedSections.length}</p>
            <p className="text-sm text-muted-foreground">Sections written</p>
          </div>
          {config.fundingTarget && (
            <div className="bg-muted rounded-md px-4 py-3">
              <p className="text-2xl font-bold">{config.fundingTarget}</p>
              <p className="text-sm text-muted-foreground">Funding target</p>
            </div>
          )}
        </div>
      </div>

      {PLAN_SECTIONS.map((section, i) => {
        const state = sections[i];
        if (!state?.content) return null;
        const Icon = section.icon;
        const isRevising_ = revisingIndex === i;

        return (
          <div key={section.id} className="space-y-0">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-md bg-muted">
                      <Icon className="h-5 w-5 text-foreground" />
                    </div>
                    <CardTitle className="text-2xl">{section.title}</CardTitle>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setRevisingIndex(isRevising_ ? null : i);
                      setRevisionNotes("");
                    }}
                    data-testid={`button-revise-${section.id}`}
                  >
                    <Edit3 className="h-3.5 w-3.5 mr-1.5" />
                    {isRevising_ ? "Cancel" : "Revise"}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-base leading-relaxed whitespace-pre-line text-muted-foreground">
                  {state.content}
                </p>
              </CardContent>
            </Card>

            {/* Revision panel */}
            {isRevising_ && (
              <Card className="border-t-0 rounded-t-none">
                <CardContent className="pt-5 space-y-4">
                  <div>
                    <p className="text-base font-semibold mb-1">
                      Revision Instructions
                    </p>
                    <p className="text-sm text-muted-foreground mb-3">
                      Describe specifically what you want changed in this
                      section. Only the requested area will be revised — the
                      rest of the section stays the same.
                    </p>
                    <Textarea
                      placeholder={`e.g. Make the financial projections more conservative. Add a mention of our 3 signed LOIs. Replace the reference to Series B with Series A.`}
                      value={revisionNotes}
                      onChange={(e) => setRevisionNotes(e.target.value)}
                      className="min-h-24 text-base"
                      data-testid={`textarea-revision-${section.id}`}
                    />
                  </div>
                  <Button
                    onClick={() => handleRevise(i)}
                    disabled={isRevising || !revisionNotes.trim()}
                    data-testid={`button-apply-revision-${section.id}`}
                  >
                    {isRevising ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <Check className="h-4 w-4 mr-2" />
                    )}
                    Apply Revision
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ── Main Page ────────────────────────────────────────────────────────────────

export default function BusinessPlanBuilderPage() {
  const [phase, setPhase] = useState<Phase>("planning");
  const [config, setConfig] = useState<PlanConfig>({
    docType: "business_plan",
    companyName: "",
    industry: "",
    keyIdeas: "",
    fundingTarget: "",
  });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sections, setSections] = useState<SectionState[]>(
    PLAN_SECTIONS.map(() => ({ answers: {}, content: "", status: "pending" }))
  );

  const updateSection = (i: number, patch: Partial<SectionState>) =>
    setSections((prev) =>
      prev.map((s, idx) => (idx === i ? { ...s, ...patch } : s))
    );

  const handleStart = (cfg: PlanConfig) => {
    setConfig(cfg);
    setCurrentIndex(0);
    setPhase("building");
  };

  const handleUpdateAnswers = (i: number, answers: Record<string, string>) =>
    updateSection(i, { answers });

  const handleGenerate = async (i: number) => {
    updateSection(i, { status: "generating" });
    try {
      const section = PLAN_SECTIONS[i];
      const state = sections[i];
      const res = await apiRequest("POST", "/api/business-plan/generate-section", {
        sectionId: section.id,
        sectionTitle: section.title,
        sectionDescription: section.description,
        config,
        answers: state.answers,
      });
      const data = await res.json();
      updateSection(i, { content: data.content, status: "pending" });
    } catch (err) {
      updateSection(i, { status: "pending" });
      console.error("Generate error:", err);
    }
  };

  const handleRegenerate = (i: number) => {
    updateSection(i, { content: "", status: "pending" });
    setTimeout(() => handleGenerate(i), 100);
  };

  const handleAccept = (i: number) => {
    updateSection(i, { status: "done" });
    if (i < PLAN_SECTIONS.length - 1) {
      setCurrentIndex(i + 1);
    } else {
      setPhase("complete");
    }
  };

  const handleBack = (i: number) => {
    if (i > 0) setCurrentIndex(i - 1);
  };

  const handleReviseSection = async (i: number, notes: string) => {
    const section = PLAN_SECTIONS[i];
    const state = sections[i];
    try {
      const res = await apiRequest("POST", "/api/business-plan/revise-section", {
        sectionTitle: section.title,
        currentContent: state.content,
        revisionNotes: notes,
        config,
      });
      const data = await res.json();
      updateSection(i, { content: data.content });
    } catch (err) {
      console.error("Revise error:", err);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {phase === "planning" && <PlanningPhase onStart={handleStart} />}

        {phase === "building" && (
          <BuildingPhase
            config={config}
            sections={sections}
            currentIndex={currentIndex}
            onUpdateAnswers={handleUpdateAnswers}
            onGenerate={handleGenerate}
            onAccept={handleAccept}
            onRegenerate={handleRegenerate}
            onBack={handleBack}
          />
        )}

        {phase === "complete" && (
          <CompletePlan
            config={config}
            sections={sections}
            onReviseSection={handleReviseSection}
          />
        )}
      </main>
    </div>
  );
}
