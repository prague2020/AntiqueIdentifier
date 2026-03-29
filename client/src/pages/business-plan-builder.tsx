import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  FileText, Building2, TrendingUp, Users, Target, BarChart3,
  Briefcase, Megaphone, Settings, DollarSign, PieChart,
  AlertTriangle, Loader2, ArrowRight, Edit3, Check, RefreshCw,
  MessageSquare, ChevronDown, ChevronUp,
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

// ── Section metadata ─────────────────────────────────────────────────────────

const SECTIONS = [
  {
    id: "executive_summary",
    title: "Executive Summary",
    icon: FileText,
    focus: "Summarize the entire business: who you are, what you do, the market opportunity, why you will win, and what you are asking for.",
    research: "Synthesizing company overview…",
  },
  {
    id: "business_overview",
    title: "Business Overview",
    icon: Building2,
    focus: "Describe the company in full: founding story, mission, legal structure, stage, and core value proposition.",
    research: "Describing the business model…",
  },
  {
    id: "market_analysis",
    title: "Industry & Market Analysis",
    icon: TrendingUp,
    focus: "Size the total addressable market, describe industry trends, growth drivers, and the regulatory environment.",
    research: "Analyzing industry trends and market size…",
  },
  {
    id: "target_market",
    title: "Target Market",
    icon: Target,
    focus: "Define the ideal customer segments, their demographics, pain points, buying behaviour, and why they need this product now.",
    research: "Profiling target customer segments…",
  },
  {
    id: "competitive_analysis",
    title: "Competitive Analysis",
    icon: BarChart3,
    focus: "Map the competitive landscape: key competitors, their weaknesses, and the company's defensible differentiation.",
    research: "Mapping the competitive landscape…",
  },
  {
    id: "products_services",
    title: "Products & Services",
    icon: Briefcase,
    focus: "Detail the product or service offering, its features, technology, IP, and the roadmap for future development.",
    research: "Articulating the product offering…",
  },
  {
    id: "marketing_strategy",
    title: "Marketing & Sales Strategy",
    icon: Megaphone,
    focus: "Describe go-to-market approach, sales channels, customer acquisition tactics, partnerships, and pricing strategy.",
    research: "Structuring go-to-market strategy…",
  },
  {
    id: "operations",
    title: "Operations Plan",
    icon: Settings,
    focus: "Explain how the business operates day-to-day: supply chain, technology infrastructure, key processes, and scalability.",
    research: "Modeling operational infrastructure…",
  },
  {
    id: "management_team",
    title: "Management & Team",
    icon: Users,
    focus: "Introduce key executives and advisors, their relevant experience, and how the team is uniquely positioned to execute.",
    research: "Assessing leadership and team credentials…",
  },
  {
    id: "financial_projections",
    title: "Financial Projections",
    icon: DollarSign,
    focus: "Present 3-5 year revenue forecasts, key assumptions, unit economics, path to profitability, and key financial metrics.",
    research: "Modelling financial projections…",
  },
  {
    id: "funding",
    title: "Funding Requirements",
    icon: PieChart,
    focus: "State the total raise, the use of proceeds broken down by category, expected runway, and key milestones it will achieve.",
    research: "Structuring funding requirements…",
  },
  {
    id: "risk_analysis",
    title: "Risk Analysis & Mitigation",
    icon: AlertTriangle,
    focus: "Identify the top operational, market, regulatory, and financial risks, and explain mitigation strategies for each.",
    research: "Identifying and mitigating key risks…",
  },
];

type DocType = "business_plan" | "prospectus";
type Phase = "input" | "generating" | "plan";
type SectionStatus = "pending" | "building" | "done" | "error";

interface Config {
  docType: DocType;
  companyName: string;
  industry: string;
  keyIdeas: string;
  fundingTarget: string;
}

interface SectionState {
  status: SectionStatus;
  content: string;
}

interface FollowupQuestion {
  id: string;
  sectionId: string;
  sectionTitle: string;
  question: string;
  why: string;
}

// ── Input Phase ──────────────────────────────────────────────────────────────

function InputPhase({ onBuild }: { onBuild: (config: Config) => void }) {
  const [config, setConfig] = useState<Config>({
    docType: "business_plan",
    companyName: "",
    industry: "",
    keyIdeas: "",
    fundingTarget: "",
  });
  const canBuild = config.companyName.trim() && config.industry.trim() && config.keyIdeas.trim();
  const set = (patch: Partial<Config>) => setConfig(c => ({ ...c, ...patch }));

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-3">Business Plan Builder</h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          Enter your key ideas. The AI researches and writes all 12 sections
          systematically — you watch it happen in real time. Afterwards, answer
          targeted follow-up questions or revise any section individually.
        </p>
      </div>

      <Card>
        <CardContent className="pt-6 space-y-6">
          <div className="grid grid-cols-2 gap-3">
            {([
              { value: "business_plan", label: "Business Plan",     desc: "For investors, lenders & internal use" },
              { value: "prospectus",    label: "Public Prospectus", desc: "For public offerings & token sales"    },
            ] as const).map(opt => (
              <button
                key={opt.value}
                onClick={() => set({ docType: opt.value })}
                className={`text-left border rounded-md p-4 transition-colors ${
                  config.docType === opt.value
                    ? "border-foreground bg-muted"
                    : "border-border hover-elevate"
                }`}
                data-testid={`button-doctype-${opt.value}`}
              >
                <p className="font-semibold text-base">{opt.label}</p>
                <p className="text-sm text-muted-foreground mt-1">{opt.desc}</p>
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-base font-semibold">Company Name *</Label>
              <Input
                placeholder="e.g. Metti Art Ltd"
                value={config.companyName}
                onChange={e => set({ companyName: e.target.value })}
                data-testid="input-company-name"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-base font-semibold">Industry *</Label>
              <Input
                placeholder="e.g. AI / Anti-Counterfeiting"
                value={config.industry}
                onChange={e => set({ industry: e.target.value })}
                data-testid="input-industry"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-base font-semibold">
              Funding Target{" "}
              <span className="font-normal text-muted-foreground">(optional)</span>
            </Label>
            <Input
              placeholder="e.g. $2M Seed Round"
              value={config.fundingTarget}
              onChange={e => set({ fundingTarget: e.target.value })}
              data-testid="input-funding-target"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-base font-semibold">Key Ideas *</Label>
            <p className="text-sm text-muted-foreground">
              Describe your business: the problem, the solution, any traction,
              competitors, financials, and team. More detail means stronger sections.
            </p>
            <Textarea
              placeholder={`Example:\n\nWe are building an AI-powered authentication platform for luxury goods — handbags, watches, and fine art. Our three-tier AI system achieves 94% accuracy identifying counterfeits. We have 500 beta users and 2 signed enterprise pilots with insurers. Competitors like Entrupy only cover 1-2 categories; we cover 50+. We are targeting customs agencies ($500K–$2M contracts), art insurers, and auction houses. Our proprietary dataset of 2M+ authenticated items is our moat. The founding team has 30 years combined in AI and luxury retail. We are raising $2M to hire 3 enterprise sales reps and expand brand coverage.`}
              value={config.keyIdeas}
              onChange={e => set({ keyIdeas: e.target.value })}
              className="min-h-48 text-base"
              data-testid="textarea-key-ideas"
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between flex-wrap gap-3">
        <p className="text-base text-muted-foreground">
          Builds 12 sections sequentially · watch each one complete
        </p>
        <Button
          size="lg"
          disabled={!canBuild}
          onClick={() => onBuild(config)}
          data-testid="button-build-plan"
        >
          Build Plan
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}

// ── Generating Phase ─────────────────────────────────────────────────────────

function GeneratingPhase({
  config,
  sectionStates,
  currentIndex,
}: {
  config: Config;
  sectionStates: Record<string, SectionState>;
  currentIndex: number;
}) {
  const doneCount = Object.values(sectionStates).filter(s => s.status === "done").length;
  const pct = Math.round((doneCount / SECTIONS.length) * 100);

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold mb-1">Building your plan…</h2>
        <p className="text-lg text-muted-foreground">
          Researching and writing each section for{" "}
          <span className="font-semibold text-foreground">{config.companyName}</span>
        </p>
      </div>

      {/* Progress bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            {doneCount} of {SECTIONS.length} sections complete
          </span>
          <span className="font-semibold tabular-nums">{pct}%</span>
        </div>
        <div className="h-2.5 w-full bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-foreground rounded-full transition-all duration-700 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Section list */}
      <div className="space-y-2">
        {SECTIONS.map((section, idx) => {
          const state = sectionStates[section.id];
          const status = state?.status ?? "pending";
          const Icon = section.icon;

          return (
            <div
              key={section.id}
              className={`flex items-start gap-4 rounded-md p-3 transition-colors ${
                status === "building" ? "bg-muted" : ""
              }`}
              data-testid={`section-status-${section.id}`}
            >
              {/* Status icon */}
              <div className="mt-0.5 shrink-0">
                {status === "done" && (
                  <div className="h-5 w-5 rounded-full bg-foreground flex items-center justify-center">
                    <Check className="h-3 w-3 text-background" />
                  </div>
                )}
                {status === "building" && (
                  <Loader2 className="h-5 w-5 animate-spin text-foreground" />
                )}
                {status === "pending" && (
                  <div className="h-5 w-5 rounded-full border-2 border-muted-foreground/30" />
                )}
                {status === "error" && (
                  <div className="h-5 w-5 rounded-full bg-destructive flex items-center justify-center">
                    <span className="text-destructive-foreground text-xs font-bold">!</span>
                  </div>
                )}
              </div>

              {/* Section info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <Icon className="h-4 w-4 text-muted-foreground shrink-0" />
                  <span className={`font-semibold text-base ${status === "pending" ? "text-muted-foreground" : "text-foreground"}`}>
                    {section.title}
                  </span>
                  {status === "building" && (
                    <span className="text-sm text-muted-foreground italic">{section.research}</span>
                  )}
                </div>
                {/* Preview snippet when done */}
                {status === "done" && state?.content && (
                  <p className="text-sm text-muted-foreground mt-0.5 line-clamp-1">
                    {state.content}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Plan Phase ───────────────────────────────────────────────────────────────

function PlanPhase({
  config,
  plan,
  questions,
  onAnswerQuestions,
  onRevise,
}: {
  config: Config;
  plan: Record<string, string>;
  questions: FollowupQuestion[];
  onAnswerQuestions: (answers: Record<string, string>) => Promise<void>;
  onRevise: (sectionId: string, sectionTitle: string, notes: string) => Promise<void>;
}) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isImproving, setIsImproving] = useState(false);
  const [improved, setImproved] = useState(false);
  const [questionsOpen, setQuestionsOpen] = useState(true);
  const [revisingId, setRevisingId] = useState<string | null>(null);
  const [revisionTexts, setRevisionTexts] = useState<Record<string, string>>({});
  const [revisingSectionId, setRevisingSectionId] = useState<string | null>(null);

  const handleImprove = async () => {
    setIsImproving(true);
    await onAnswerQuestions(answers);
    setIsImproving(false);
    setImproved(true);
    setQuestionsOpen(false);
  };

  const handleRevise = async (sectionId: string, sectionTitle: string) => {
    const text = revisionTexts[sectionId] || "";
    if (!text.trim()) return;
    setRevisingSectionId(sectionId);
    await onRevise(sectionId, sectionTitle, text);
    setRevisingSectionId(null);
    setRevisingId(null);
    setRevisionTexts(prev => ({ ...prev, [sectionId]: "" }));
  };

  const answeredCount = questions.filter(q => answers[q.id]?.trim()).length;

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Document header */}
      <div>
        <Badge variant="outline" className="mb-3">
          {config.docType === "prospectus" ? "Public Prospectus" : "Business Plan"}
        </Badge>
        <h1 className="text-4xl font-bold">{config.companyName}</h1>
        <p className="text-lg text-muted-foreground mt-1">
          {config.industry}
          {config.fundingTarget && ` · ${config.fundingTarget}`}
          {" · "}{new Date().toLocaleDateString("en-GB", { year: "numeric", month: "long" })}
        </p>
      </div>

      {/* Follow-up questions */}
      {questions.length > 0 && (
        <Card>
          <CardHeader>
            <button
              className="flex items-center justify-between w-full text-left"
              onClick={() => setQuestionsOpen(o => !o)}
              data-testid="button-toggle-questions"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-md bg-muted">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="text-xl">
                    {improved ? "Plan strengthened" : "Help us sharpen this plan"}
                  </CardTitle>
                  <p className="text-base text-muted-foreground mt-0.5 font-normal">
                    {improved
                      ? "Your answers have been woven into the relevant sections."
                      : `${questions.length} questions — answer any to fill the gaps the AI identified`}
                  </p>
                </div>
              </div>
              {questionsOpen
                ? <ChevronUp className="h-5 w-5 text-muted-foreground shrink-0" />
                : <ChevronDown className="h-5 w-5 text-muted-foreground shrink-0" />}
            </button>
          </CardHeader>

          {questionsOpen && !improved && (
            <CardContent className="space-y-6">
              {questions.map(q => (
                <div key={q.id} className="space-y-2">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <Label className="text-base font-semibold leading-snug">{q.question}</Label>
                    <Badge variant="outline">{q.sectionTitle}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{q.why}</p>
                  <Textarea
                    placeholder="Your answer (optional)…"
                    value={answers[q.id] || ""}
                    onChange={e => setAnswers(a => ({ ...a, [q.id]: e.target.value }))}
                    className="min-h-20 text-base"
                    data-testid={`textarea-answer-${q.id}`}
                  />
                </div>
              ))}
              <Button
                onClick={handleImprove}
                disabled={isImproving || answeredCount === 0}
                data-testid="button-improve-plan"
              >
                {isImproving
                  ? <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  : <RefreshCw className="h-4 w-4 mr-2" />}
                Strengthen Plan
                {answeredCount > 0 && ` (${answeredCount} answer${answeredCount > 1 ? "s" : ""})`}
              </Button>
            </CardContent>
          )}
        </Card>
      )}

      {/* Full plan sections */}
      {SECTIONS.map(section => {
        const content = plan[section.id];
        if (!content) return null;
        const Icon = section.icon;
        const isOpen = revisingId === section.id;
        const thisRevisionText = revisionTexts[section.id] || "";
        const isThisRevising = revisingSectionId === section.id;

        return (
          <div key={section.id}>
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-md bg-muted">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-2xl">{section.title}</CardTitle>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setRevisingId(isOpen ? null : section.id)}
                    data-testid={`button-revise-${section.id}`}
                  >
                    <Edit3 className="h-3.5 w-3.5 mr-1.5" />
                    {isOpen ? "Cancel" : "Revise"}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-base leading-relaxed text-muted-foreground whitespace-pre-line">
                  {content}
                </p>
              </CardContent>
            </Card>

            {isOpen && (
              <Card className="border-t-0 rounded-t-none">
                <CardContent className="pt-5 space-y-4">
                  <div>
                    <p className="text-base font-semibold mb-1">Revision Instructions</p>
                    <p className="text-sm text-muted-foreground mb-3">
                      Describe specifically what to change. Only the requested areas will update.
                    </p>
                    <Textarea
                      placeholder="e.g. Make the financial figures more conservative. Add a mention of our 3 signed LOIs."
                      value={thisRevisionText}
                      onChange={e =>
                        setRevisionTexts(prev => ({ ...prev, [section.id]: e.target.value }))
                      }
                      className="min-h-24 text-base"
                      data-testid={`textarea-revision-${section.id}`}
                    />
                  </div>
                  <Button
                    onClick={() => handleRevise(section.id, section.title)}
                    disabled={isThisRevising || !thisRevisionText.trim()}
                    data-testid={`button-apply-revision-${section.id}`}
                  >
                    {isThisRevising
                      ? <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      : <Check className="h-4 w-4 mr-2" />}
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

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function BusinessPlanBuilderPage() {
  const [phase, setPhase] = useState<Phase>("input");
  const [config, setConfig] = useState<Config>({
    docType: "business_plan",
    companyName: "",
    industry: "",
    keyIdeas: "",
    fundingTarget: "",
  });
  const [sectionStates, setSectionStates] = useState<Record<string, SectionState>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [plan, setPlan] = useState<Record<string, string>>({});
  const [questions, setQuestions] = useState<FollowupQuestion[]>([]);

  const updateSection = (id: string, patch: Partial<SectionState>) =>
    setSectionStates(prev => ({
      ...prev,
      [id]: { ...prev[id], ...patch },
    }));

  const handleBuild = async (cfg: Config) => {
    setConfig(cfg);
    // Initialize all sections as pending
    const initial: Record<string, SectionState> = {};
    SECTIONS.forEach(s => { initial[s.id] = { status: "pending", content: "" }; });
    setSectionStates(initial);
    setCurrentIndex(0);
    setPhase("generating");

    const builtPlan: Record<string, string> = {};

    // Generate each section sequentially
    for (let i = 0; i < SECTIONS.length; i++) {
      const section = SECTIONS[i];
      setCurrentIndex(i);
      updateSection(section.id, { status: "building" });

      try {
        const res = await apiRequest("POST", "/api/business-plan/generate-section-single", {
          sectionId: section.id,
          sectionTitle: section.title,
          sectionFocus: section.focus,
          config: {
            companyName: cfg.companyName,
            industry: cfg.industry,
            docType: cfg.docType,
            keyIdeas: cfg.keyIdeas,
            fundingTarget: cfg.fundingTarget,
          },
        });
        const data = await res.json();
        const content = data.content || "";
        builtPlan[section.id] = content;
        updateSection(section.id, { status: "done", content });
      } catch {
        updateSection(section.id, { status: "error", content: "" });
      }
    }

    setPlan(builtPlan);

    // Fetch follow-up questions
    try {
      const qRes = await apiRequest("POST", "/api/business-plan/followup-questions", {
        companyName: cfg.companyName,
        industry: cfg.industry,
        docType: cfg.docType,
        keyIdeas: cfg.keyIdeas,
        plan: builtPlan,
      });
      const qData = await qRes.json();
      setQuestions(qData.questions || []);
    } catch {
      // questions optional
    }

    setPhase("plan");
  };

  const handleAnswerQuestions = async (answers: Record<string, string>) => {
    const updates: Record<string, string> = { ...plan };
    await Promise.all(
      questions
        .filter(q => answers[q.id]?.trim())
        .map(async q => {
          try {
            const res = await apiRequest("POST", "/api/business-plan/revise-section", {
              sectionTitle: q.sectionTitle,
              currentContent: plan[q.sectionId] || "",
              revisionNotes: `Additional founder input: ${answers[q.id]}`,
              config,
            });
            const data = await res.json();
            updates[q.sectionId] = data.content;
          } catch {}
        })
    );
    setPlan(updates);
  };

  const handleRevise = async (sectionId: string, sectionTitle: string, notes: string) => {
    try {
      const res = await apiRequest("POST", "/api/business-plan/revise-section", {
        sectionTitle,
        currentContent: plan[sectionId] || "",
        revisionNotes: notes,
        config,
      });
      const data = await res.json();
      setPlan(prev => ({ ...prev, [sectionId]: data.content }));
    } catch (err) {
      console.error("Revise error:", err);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {phase === "input" && <InputPhase onBuild={handleBuild} />}
        {phase === "generating" && (
          <GeneratingPhase
            config={config}
            sectionStates={sectionStates}
            currentIndex={currentIndex}
          />
        )}
        {phase === "plan" && (
          <PlanPhase
            config={config}
            plan={plan}
            questions={questions}
            onAnswerQuestions={handleAnswerQuestions}
            onRevise={handleRevise}
          />
        )}
      </main>
    </div>
  );
}
