import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { AppHeader } from "@/components/app-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Shield, ShieldCheck, Clock, CheckCircle, AlertCircle, Loader2, ArrowLeft, BookOpen } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { format } from "date-fns";
import { Link } from "wouter";
import type { HumanAuthRequest, AuthSession } from "@shared/schema";

type BrandLabel = {
  id: number;
  name: string;
  brandId: number | null;
  nyckelLabelId: string | null;
  isAuthentic: boolean | null;
  category: string | null;
  sampleCount: number;
};

function verdictBadge(verdict: string | null | undefined) {
  if (!verdict) return <Badge variant="secondary" data-testid="badge-verdict-none">Pending</Badge>;
  if (verdict === "authentic") return <Badge className="bg-green-600 text-white" data-testid="badge-verdict-authentic">Authentic</Badge>;
  if (verdict === "fake") return <Badge className="bg-red-600 text-white" data-testid="badge-verdict-fake">Fake</Badge>;
  return <Badge variant="secondary" data-testid="badge-verdict-other">{verdict}</Badge>;
}

function statusBadge(status: string | null | undefined) {
  if (status === "completed") return <Badge className="bg-green-600 text-white" data-testid="badge-status-completed">Completed</Badge>;
  if (status === "in_review") return <Badge className="bg-yellow-600 text-white" data-testid="badge-status-review">In Review</Badge>;
  return <Badge variant="secondary" data-testid="badge-status-pending">Pending</Badge>;
}

function HumanAuthCard({ request, onSave }: { request: HumanAuthRequest; onSave: () => void }) {
  const { toast } = useToast();
  const [verdict, setVerdict] = useState(request.adminVerdict || "");
  const [notes, setNotes] = useState(request.adminNotes || "");

  const mutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("PATCH", `/api/admin/auth-reviews/${request.id}`, {
        adminVerdict: verdict,
        adminNotes: notes,
        status: verdict ? "completed" : "in_review",
      });
    },
    onSuccess: () => {
      toast({ title: "Verdict saved" });
      onSave();
    },
    onError: () => {
      toast({ title: "Failed to save verdict", variant: "destructive" });
    },
  });

  return (
    <Card data-testid={`card-human-auth-${request.id}`}>
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <CardTitle className="text-base" data-testid={`text-brand-${request.id}`}>
              {request.brandName} — {request.productName}
            </CardTitle>
            <CardDescription data-testid={`text-date-${request.id}`}>
              {request.createdAt ? format(new Date(request.createdAt), "MMM d, yyyy h:mm a") : "—"}
              {" · "}User: {request.userId ?? "unknown"}
            </CardDescription>
          </div>
          <div className="flex gap-2">
            {statusBadge(request.status)}
            {verdictBadge(request.adminVerdict)}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {request.imageUrl && (
          <img
            src={request.imageUrl}
            alt="Item"
            className="rounded-md max-h-48 object-contain border border-border"
            data-testid={`img-item-${request.id}`}
          />
        )}
        <div className="space-y-2">
          <Select value={verdict} onValueChange={setVerdict}>
            <SelectTrigger data-testid={`trigger-verdict-${request.id}`}>
              <SelectValue placeholder="Select verdict..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="authentic">Authentic</SelectItem>
              <SelectItem value="fake">Fake</SelectItem>
              <SelectItem value="inconclusive">Inconclusive</SelectItem>
            </SelectContent>
          </Select>
          <Textarea
            placeholder="Notes for the record (optional)..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            data-testid={`textarea-notes-${request.id}`}
          />
          <Button
            onClick={() => mutation.mutate()}
            disabled={mutation.isPending || !verdict}
            data-testid={`button-save-verdict-${request.id}`}
          >
            {mutation.isPending ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <CheckCircle className="h-4 w-4 mr-2" />}
            Save Verdict
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function AISessionCard({ session, allLabels }: { session: AuthSession; allLabels: BrandLabel[] }) {
  const { toast } = useToast();
  const [expanded, setExpanded] = useState(false);
  const [selectedLabelId, setSelectedLabelId] = useState("");
  const [trained, setTrained] = useState(false);

  const aiVerdict = session.overallVerdict || session.mainVerdict;
  const score = session.overallScore || session.mainScore;
  const imageUrl = session.mainPhotoUrl;

  // Try to match labels by brand name
  const brandName = (session.identifiedBrand || "").toLowerCase();
  const matchedLabels = allLabels.filter(
    (l) => l.name.toLowerCase().includes(brandName) || brandName.includes(l.name.toLowerCase().split(" ")[0])
  );
  const displayLabels = matchedLabels.length > 0 ? matchedLabels : allLabels;

  const realLabels = displayLabels.filter((l) => l.isAuthentic !== false);
  const fakeLabels = displayLabels.filter((l) => l.isAuthentic === false);

  const mutation = useMutation({
    mutationFn: async (labelId: string) => {
      return await apiRequest("POST", "/api/brand-labels/samples", {
        labelId,
        imageUrl,
      });
    },
    onSuccess: () => {
      toast({ title: "Image added to training data" });
      setTrained(true);
      setExpanded(false);
      queryClient.invalidateQueries({ queryKey: ["/api/brand-labels"] });
    },
    onError: () => {
      toast({ title: "Failed to add training sample", variant: "destructive" });
    },
  });

  const handleTrain = (isReal: boolean) => {
    const targetLabels = isReal ? realLabels : fakeLabels;
    // If a specific label is selected use that, otherwise pick the first matching one
    const labelId = selectedLabelId || (targetLabels[0]?.id?.toString() ?? "");
    if (!labelId) {
      toast({ title: "No matching label found for this brand", variant: "destructive" });
      return;
    }
    mutation.mutate(labelId);
  };

  return (
    <Card data-testid={`card-ai-session-${session.id}`}>
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <CardTitle className="text-base" data-testid={`text-ai-brand-${session.id}`}>
              {session.identifiedBrand || "Unknown Brand"} — {session.identifiedProduct || "Unknown Product"}
            </CardTitle>
            <CardDescription data-testid={`text-ai-date-${session.id}`}>
              {session.createdAt ? format(new Date(session.createdAt), "MMM d, yyyy h:mm a") : "—"}
              {" · "}User: {session.userId ?? "unknown"}
              {score ? ` · AI: ${parseFloat(score as string).toFixed(0)}%` : ""}
            </CardDescription>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Badge variant="outline" data-testid={`badge-ai-verdict-${session.id}`}>
              {aiVerdict || "no verdict"}
            </Badge>
            {trained && <Badge className="bg-green-600 text-white">Trained</Badge>}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {imageUrl && (
          <img
            src={imageUrl}
            alt="Item"
            className="rounded-md max-h-40 object-contain border border-border"
            data-testid={`img-ai-item-${session.id}`}
          />
        )}
        {!imageUrl && (
          <p className="text-xs text-muted-foreground" data-testid={`text-no-image-${session.id}`}>No image available</p>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setExpanded(!expanded)}
          disabled={!imageUrl || trained}
          data-testid={`button-expand-train-${session.id}`}
        >
          <BookOpen className="h-4 w-4 mr-2" />
          {trained ? "Added to training" : expanded ? "Cancel" : "Add to training data"}
        </Button>

        {expanded && (
          <div className="space-y-3 pt-1 border-t border-border">
            <p className="text-xs text-muted-foreground">
              Select the correct label for this image. This will train the AI on whether the item is real or fake.
            </p>

            {allLabels.length === 0 ? (
              <p className="text-xs text-muted-foreground">
                No training labels found. Create brand labels first in Brand Management.
              </p>
            ) : (
              <>
                <Select value={selectedLabelId} onValueChange={setSelectedLabelId}>
                  <SelectTrigger data-testid={`trigger-label-${session.id}`}>
                    <SelectValue placeholder={matchedLabels.length > 0 ? `${matchedLabels.length} labels matched` : "Select a label..."} />
                  </SelectTrigger>
                  <SelectContent>
                    {displayLabels.map((label) => (
                      <SelectItem key={label.id} value={label.id.toString()}>
                        {label.name} — {label.isAuthentic === false ? "Fake" : "Real"} ({label.sampleCount} samples)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => handleTrain(true)}
                    disabled={mutation.isPending || realLabels.length === 0}
                    data-testid={`button-train-real-${session.id}`}
                  >
                    {mutation.isPending ? <Loader2 className="h-4 w-4 mr-1 animate-spin" /> : null}
                    This is Real
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleTrain(false)}
                    disabled={mutation.isPending || fakeLabels.length === 0}
                    data-testid={`button-train-fake-${session.id}`}
                  >
                    {mutation.isPending ? <Loader2 className="h-4 w-4 mr-1 animate-spin" /> : null}
                    This is Fake
                  </Button>
                </div>
                {(realLabels.length === 0 || fakeLabels.length === 0) && (
                  <p className="text-xs text-muted-foreground">
                    Missing real or fake label for this brand.{" "}
                    <Link href="/admin/brands" className="underline">Create labels in Brand Management.</Link>
                  </p>
                )}
              </>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function AdminAuthReview() {
  const { isAuthenticated } = useAuth();

  const { data: adminCheck } = useQuery<{ isAdmin: boolean }>({
    queryKey: ["/api/admin/check"],
    enabled: isAuthenticated,
  });

  const {
    data: humanRequests = [],
    isLoading: loadingHuman,
    refetch: refetchHuman,
  } = useQuery<HumanAuthRequest[]>({
    queryKey: ["/api/admin/auth-reviews"],
    enabled: adminCheck?.isAdmin === true,
  });

  const {
    data: aiSessions = [],
    isLoading: loadingAI,
  } = useQuery<AuthSession[]>({
    queryKey: ["/api/admin/ai-auth-sessions"],
    enabled: adminCheck?.isAdmin === true,
  });

  const { data: allLabels = [] } = useQuery<BrandLabel[]>({
    queryKey: ["/api/brand-labels"],
    enabled: adminCheck?.isAdmin === true,
  });

  if (!adminCheck?.isAdmin) {
    return (
      <div className="min-h-screen bg-background">
        <AppHeader />
        <div className="flex items-center justify-center h-64">
          <p className="text-muted-foreground" data-testid="text-not-admin">Admin access required.</p>
        </div>
      </div>
    );
  }

  const pendingHuman = humanRequests.filter((r) => r.status !== "completed");
  const completedHuman = humanRequests.filter((r) => r.status === "completed");

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        <div className="flex items-center gap-3">
          <Link href="/admin">
            <Button variant="ghost" size="icon" data-testid="button-back-admin">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-semibold" data-testid="text-page-title">Authentication Review</h1>
            <p className="text-sm text-muted-foreground">
              Review human auth requests and assign AI session images to training labels
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <Card data-testid="card-stat-pending">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-yellow-500" />
                <div>
                  <p className="text-2xl font-semibold" data-testid="text-stat-pending">{pendingHuman.length}</p>
                  <p className="text-xs text-muted-foreground">Pending human reviews</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card data-testid="card-stat-completed">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <div>
                  <p className="text-2xl font-semibold" data-testid="text-stat-completed">{completedHuman.length}</p>
                  <p className="text-xs text-muted-foreground">Completed reviews</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card data-testid="card-stat-ai">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center gap-3">
                <AlertCircle className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="text-2xl font-semibold" data-testid="text-stat-ai">{aiSessions.length}</p>
                  <p className="text-xs text-muted-foreground">AI sessions total</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="human" data-testid="tabs-review">
          <TabsList data-testid="tablist-review">
            <TabsTrigger value="human" data-testid="tab-human">
              Human Queue
              {pendingHuman.length > 0 && (
                <Badge className="ml-2 bg-yellow-500 text-white" data-testid="badge-pending-count">
                  {pendingHuman.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="ai" data-testid="tab-ai">AI Training</TabsTrigger>
          </TabsList>

          <TabsContent value="human" className="space-y-4 mt-4">
            {loadingHuman ? (
              <div className="flex justify-center py-12" data-testid="loading-human">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            ) : humanRequests.length === 0 ? (
              <Card data-testid="card-empty-human">
                <CardContent className="py-12 text-center text-muted-foreground">
                  <Shield className="h-10 w-10 mx-auto mb-3 opacity-30" />
                  <p>No human authentication requests yet.</p>
                  <p className="text-sm mt-1">Requests appear here after a user pays for expert review.</p>
                </CardContent>
              </Card>
            ) : (
              <>
                {pendingHuman.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                      Pending ({pendingHuman.length})
                    </h3>
                    {pendingHuman.map((r) => (
                      <HumanAuthCard
                        key={r.id}
                        request={r}
                        onSave={() => {
                          queryClient.invalidateQueries({ queryKey: ["/api/admin/auth-reviews"] });
                          refetchHuman();
                        }}
                      />
                    ))}
                  </div>
                )}
                {completedHuman.length > 0 && (
                  <div className="space-y-3">
                    <Separator />
                    <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                      Completed ({completedHuman.length})
                    </h3>
                    {completedHuman.map((r) => (
                      <HumanAuthCard
                        key={r.id}
                        request={r}
                        onSave={() => {
                          queryClient.invalidateQueries({ queryKey: ["/api/admin/auth-reviews"] });
                          refetchHuman();
                        }}
                      />
                    ))}
                  </div>
                )}
              </>
            )}
          </TabsContent>

          <TabsContent value="ai" className="space-y-4 mt-4">
            <p className="text-sm text-muted-foreground">
              Review images from AI authentication sessions. Assign each photo to the correct training label
              to improve the AI's accuracy over time.
            </p>
            {loadingAI ? (
              <div className="flex justify-center py-12" data-testid="loading-ai">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            ) : aiSessions.length === 0 ? (
              <Card data-testid="card-empty-ai">
                <CardContent className="py-12 text-center text-muted-foreground">
                  <ShieldCheck className="h-10 w-10 mx-auto mb-3 opacity-30" />
                  <p>No AI authentication sessions yet.</p>
                  <p className="text-sm mt-1">Sessions appear here after users run AI authentication.</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {aiSessions.map((s) => (
                  <AISessionCard
                    key={s.id}
                    session={s}
                    allLabels={allLabels}
                  />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
