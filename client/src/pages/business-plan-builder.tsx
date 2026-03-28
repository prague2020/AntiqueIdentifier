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
  { id: "executive_summary",    title: "Executive Summary",               icon: FileText      },
  { id: "business_overview",    title: "Business Overview",               icon: Building2     },
  { id: "market_analysis",      title: "Industry & Market Analysis",      icon: TrendingUp    },
  { id: "target_market",        title: "Target Market",                   icon: Target        },
  { id: "competitive_analysis", title: "Competitive Analysis",            icon: BarChart3     },
  { id: "products_services",    title: "Products & Services",             icon: Briefcase     },
  { id: "marketing_strategy",   title: "Marketing & Sales Strategy",      icon: Megaphone     },
  { id: "operations",           title: "Operations Plan",                 icon: Settings      },
  { id: "management_team",      title: "Management & Team",               icon: Users         },
  { id: "financial_projections",title: "Financial Projections",           icon: DollarSign    },
  { id: "funding",              title: "Funding Requirements",            icon: PieChart      },
  { id: "risk_analysis",        title: "Risk Analysis & Mitigation",      icon: AlertTriangle },
];

type DocType = "business_plan" | "prospectus";
type Phase = "input" | "generating" | "plan";

interface Config {
  docType: DocType;
  companyName: string;
  industry: string;
  keyIdeas: string;
  fundingTarget: string;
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

  const canBuild =
    config.companyName.trim() && config.industry.trim() && config.keyIdeas.trim();

  const set = (patch: Partial<Config>) => setConfig(c => ({ ...c, ...patch }));

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-3">Business Plan Builder</h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          Enter your key ideas and the AI will build a complete, professional document
          across all 12 sections instantly. You can then answer follow-up questions
          or revise any section individually.
        </p>
      </div>

      <Card>
        <CardContent className="pt-6 space-y-6">
          {/* Doc type */}
          <div className="grid grid-cols-2 gap-3">
            {([
              { value: "business_plan", label: "Business Plan",      desc: "For investors, lenders & internal use" },
              { value: "prospectus",    label: "Public Prospectus",  desc: "For public offerings & token sales"    },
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
              Describe your business, the problem you solve, your solution, any
              traction, competitors, financials, and team. The more detail you
              provide here, the stronger every section of the plan will be.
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

      <div className="flex items-center justify-between">
        <p className="text-base text-muted-foreground">
          Builds all 12 sections at once · 30–60 seconds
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

function GeneratingPhase({ config }: { config: Config }) {
  return (
    <div className="max-w-xl mx-auto text-center space-y-8 py-24">
      <div className="flex justify-center">
        <div className="p-6 rounded-full bg-muted">
          <Loader2 className="h-10 w-10 animate-spin text-foreground" />
        </div>
      </div>
      <div>
        <h2 className="text-2xl font-bold mb-2">Building your plan…</h2>
        <p className="text-lg text-muted-foreground">
          Writing all 12 sections for <strong>{config.companyName}</strong>.
          This takes about 30–60 seconds.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {SECTIONS.map(s => (
          <Badge key={s.id} variant="outline" className="text-sm">
            {s.title}
          </Badge>
        ))}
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
  const [revisionText, setRevisionText] = useState("");
  const [isRevising, setIsRevising] = useState(false);

  const handleImprove = async () => {
    setIsImproving(true);
    await onAnswerQuestions(answers);
    setIsImproving(false);
    setImproved(true);
    setQuestionsOpen(false);
  };

  const handleRevise = async (sectionId: string, sectionTitle: string) => {
    if (!revisionText.trim()) return;
    setIsRevising(true);
    await onRevise(sectionId, sectionTitle, revisionText);
    setIsRevising(false);
    setRevisingId(null);
    setRevisionText("");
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
                  <MessageSquare className="h-5 w-5 text-foreground" />
                </div>
                <div>
                  <CardTitle className="text-xl">
                    {improved ? "Plan Improved" : "Help us improve this plan"}
                  </CardTitle>
                  <p className="text-base text-muted-foreground mt-0.5 font-normal">
                    {improved
                      ? "Your answers have been incorporated into the relevant sections."
                      : `${questions.length} targeted questions — answer any or all to strengthen the weakest sections`}
                  </p>
                </div>
              </div>
              {questionsOpen ? (
                <ChevronUp className="h-5 w-5 text-muted-foreground shrink-0" />
              ) : (
                <ChevronDown className="h-5 w-5 text-muted-foreground shrink-0" />
              )}
            </button>
          </CardHeader>

          {questionsOpen && !improved && (
            <CardContent className="space-y-6">
              {questions.map(q => (
                <div key={q.id} className="space-y-2">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <Label className="text-base font-semibold leading-snug">
                      {q.question}
                    </Label>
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
                {isImproving ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <RefreshCw className="h-4 w-4 mr-2" />
                )}
                Improve Plan
                {answeredCount > 0 && ` (${answeredCount} answer${answeredCount > 1 ? "s" : ""})`}
              </Button>
            </CardContent>
          )}
        </Card>
      )}

      {/* Full plan */}
      {SECTIONS.map(section => {
        const content = plan[section.id];
        if (!content) return null;
        const Icon = section.icon;
        const isOpen = revisingId === section.id;

        return (
          <div key={section.id}>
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
                      setRevisingId(isOpen ? null : section.id);
                      setRevisionText("");
                    }}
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

            {/* Inline revision panel */}
            {isOpen && (
              <Card className="border-t-0 rounded-t-none mt-0">
                <CardContent className="pt-5 space-y-4">
                  <div>
                    <p className="text-base font-semibold mb-1">Revision Instructions</p>
                    <p className="text-sm text-muted-foreground mb-3">
                      Describe specifically what to change. Only the requested areas will
                      be updated — the rest of the section stays intact.
                    </p>
                    <Textarea
                      placeholder="e.g. Make the financial numbers more conservative. Add a reference to our 3 signed LOIs. Remove the mention of Series B and replace with Series A."
                      value={revisionText}
                      onChange={e => setRevisionText(e.target.value)}
                      className="min-h-24 text-base"
                      data-testid={`textarea-revision-${section.id}`}
                    />
                  </div>
                  <Button
                    onClick={() => handleRevise(section.id, section.title)}
                    disabled={isRevising || !revisionText.trim()}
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
  const [plan, setPlan] = useState<Record<string, string>>({});
  const [questions, setQuestions] = useState<FollowupQuestion[]>([]);

  const handleBuild = async (cfg: Config) => {
    setConfig(cfg);
    setPhase("generating");
    try {
      const res = await apiRequest("POST", "/api/business-plan/generate-full", {
        companyName: cfg.companyName,
        industry: cfg.industry,
        docType: cfg.docType,
        keyIdeas: cfg.keyIdeas,
        fundingTarget: cfg.fundingTarget,
      });
      const data = await res.json();
      setPlan(data.plan || {});

      // Fetch follow-up questions in parallel
      try {
        const qRes = await apiRequest("POST", "/api/business-plan/followup-questions", {
          companyName: cfg.companyName,
          industry: cfg.industry,
          docType: cfg.docType,
          keyIdeas: cfg.keyIdeas,
          plan: data.plan || {},
        });
        const qData = await qRes.json();
        setQuestions(qData.questions || []);
      } catch {
        // questions are optional, don't block
      }

      setPhase("plan");
    } catch (err) {
      console.error("Build error:", err);
      setPhase("input");
    }
  };

  const handleAnswerQuestions = async (answers: Record<string, string>) => {
    // For each answered question, revise the relevant section
    const updates: Record<string, string> = { ...plan };

    await Promise.all(
      questions
        .filter(q => answers[q.id]?.trim())
        .map(async q => {
          try {
            const res = await apiRequest("POST", "/api/business-plan/revise-section", {
              sectionTitle: q.sectionTitle,
              currentContent: plan[q.sectionId] || "",
              revisionNotes: `Additional information from the founder: ${answers[q.id]}`,
              config,
            });
            const data = await res.json();
            updates[q.sectionId] = data.content;
          } catch {
            // keep existing if it fails
          }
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
        {phase === "generating" && <GeneratingPhase config={config} />}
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
