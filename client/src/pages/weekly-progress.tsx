import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft, CheckCircle, AlertTriangle, Bug, Shield, Database,
  Users, Camera, Sparkles, Target, TrendingUp, Lightbulb, BarChart3
} from "lucide-react";

export default function WeeklyProgressPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto p-4 space-y-6">
        <div className="flex items-center gap-3">
          <Link href="/">
            <Button variant="ghost" size="icon" data-testid="button-back-home">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold" data-testid="text-progress-title">Weekly Progress Report</h1>
            <p className="text-muted-foreground text-sm">Week of February 10-14, 2026</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <CardTitle className="text-lg">Accomplishments This Week</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3 p-3 rounded-md border">
              <Shield className="h-5 w-5 text-blue-600 mt-0.5 shrink-0" />
              <div>
                <p className="font-medium">Luxury Brand AI Authentication System</p>
                <p className="text-sm text-muted-foreground">Implemented authentication dialog with AI Authentication (free, available when brand is synced) and Human Authentication ($50 via Stripe). Authentication button appears after successful item identification.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-md border">
              <Database className="h-5 w-5 text-blue-600 mt-0.5 shrink-0" />
              <div>
                <p className="font-medium">Synced 41 Luxury Brands to Nyckel AI</p>
                <p className="text-sm text-muted-foreground">Successfully synced 688/690 labels across 41 brands to Nyckel AI classification functions with Real/Fake labels for authentication.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-md border">
              <Camera className="h-5 w-5 text-blue-600 mt-0.5 shrink-0" />
              <div>
                <p className="font-medium">iPhone App Experience (Capacitor)</p>
                <p className="text-sm text-muted-foreground">Configured separate entry points: website starts at homepage (/), iPhone app starts at AI Identifier (/identify). Hamburger menu gives mobile users access to all marketplace features. Fixed login redirects to keep users on /identify.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-md border">
              <Bug className="h-5 w-5 text-blue-600 mt-0.5 shrink-0" />
              <div>
                <p className="font-medium">Bug Tracking System Created</p>
                <p className="text-sm text-muted-foreground">Built a bug tracking page at <Link href="/bugs" className="text-primary underline">/bugs</Link> with input box, completion checkmarks, and delete functionality for ongoing QA.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-md border">
              <Users className="h-5 w-5 text-blue-600 mt-0.5 shrink-0" />
              <div>
                <p className="font-medium">Field User Data Collection System</p>
                <p className="text-sm text-muted-foreground">Implemented field report data collection so users can report whether the AI's authentication result was correct. This data feeds back into improving the system's accuracy over time.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
              <CardTitle className="text-lg">Known Bugs Identified</CardTitle>
            </div>
            <CardDescription>The app overall has a manageable number of bugs. These are the main areas to address:</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3 p-3 rounded-md border">
              <Badge variant="outline" className="shrink-0 mt-0.5">1</Badge>
              <div>
                <p className="font-medium">Test luxury brand identification better</p>
                <p className="text-sm text-muted-foreground">Need more real-world testing across all 41 brands with actual product photos vs. known counterfeits to validate accuracy scores.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-md border">
              <Badge variant="outline" className="shrink-0 mt-0.5">2</Badge>
              <div>
                <p className="font-medium">Proper error dialogs throughout</p>
                <p className="text-sm text-muted-foreground">Some error states show raw messages or fail silently. Need consistent, user-friendly error dialogs across all features.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-md border">
              <Badge variant="outline" className="shrink-0 mt-0.5">3</Badge>
              <div>
                <p className="font-medium">Increase the size of the take photo button</p>
                <p className="text-sm text-muted-foreground">The camera/photo capture button needs to be larger and more prominent for easier use, especially on mobile devices.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-purple-600" />
              <CardTitle className="text-lg">Luxury Brand Authentication: How It Works and What We Need</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold flex items-center gap-2 mb-2">
                <Sparkles className="h-4 w-4" />
                Current Approach
              </h3>
              <p className="text-sm text-muted-foreground">Our authentication system uses per-brand Nyckel AI classification functions trained with Real/Fake labels. When a user submits a photo, the AI compares it against known authentic and counterfeit images for that brand and returns a confidence score.</p>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold flex items-center gap-2 mb-2">
                <BarChart3 className="h-4 w-4" />
                How Fraud Detection Works
              </h3>
              <p className="text-sm text-muted-foreground mb-2">We operate on the premise that <span className="font-medium text-foreground">low accuracy scores indicate potential fraud</span>. Here's the logic:</p>
              <div className="space-y-2 pl-4">
                <div className="flex items-start gap-2">
                  <Badge className="shrink-0 mt-0.5">92%+</Badge>
                  <p className="text-sm text-muted-foreground">High confidence -- the item closely matches known authentic samples for that brand. Likely genuine.</p>
                </div>
                <div className="flex items-start gap-2">
                  <Badge variant="secondary" className="shrink-0 mt-0.5">70-92%</Badge>
                  <p className="text-sm text-muted-foreground">Medium confidence -- the item has some similarities but doesn't strongly match. Could be a variant, poor photo, or potential counterfeit. System prompts for a second photo from a different angle.</p>
                </div>
                <div className="flex items-start gap-2">
                  <Badge variant="destructive" className="shrink-0 mt-0.5">Below 70%</Badge>
                  <p className="text-sm text-muted-foreground">Low confidence -- the item doesn't match known authentic samples well. High likelihood of counterfeit or wrong brand. Flagged for review.</p>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold flex items-center gap-2 mb-2">
                <TrendingUp className="h-4 w-4" />
                What We Need to Improve
              </h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p><span className="font-medium text-foreground">1. More training data per brand.</span> Each Nyckel function needs hundreds of labeled images (both real and fake) to classify reliably. Currently many brands have limited samples. The more real-world photos we collect, the better the system gets.</p>
                <p><span className="font-medium text-foreground">2. Real counterfeit samples.</span> The AI needs examples of actual fakes to learn what "fake" looks like for each brand. We need to source known counterfeit images for training.</p>
                <p><span className="font-medium text-foreground">3. Field user feedback loop.</span> When users authenticate items, they can report whether they agree or disagree with the AI's verdict. This creates a continuous feedback loop that improves accuracy over time.</p>
                <p><span className="font-medium text-foreground">4. Multi-angle photo analysis.</span> Items scoring below 92% are prompted for a second photo. Combining multiple angles gives the AI more data points per authentication attempt.</p>
                <p><span className="font-medium text-foreground">5. Expert review pipeline.</span> The $50 Human Authentication option sends borderline cases to human experts. Their verified results get fed back into the training data, strengthening the AI for future checks.</p>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold flex items-center gap-2 mb-2">
                <Lightbulb className="h-4 w-4" />
                Field User Data Collection
              </h3>
              <p className="text-sm text-muted-foreground mb-2">Every authentication attempt is tracked with:</p>
              <ul className="space-y-1 text-sm text-muted-foreground pl-4 list-disc">
                <li>The photo submitted</li>
                <li>Brand identified</li>
                <li>AI confidence score</li>
                <li>AI result (Real/Fake)</li>
                <li>User's own verdict (agree/disagree)</li>
                <li>Optional notes from the user</li>
              </ul>
              <p className="text-sm text-muted-foreground mt-2">This data is stored in our field reports database. As users in the field authenticate items and provide feedback, the system learns from real-world usage patterns. Over time, this makes the authentication more accurate for each brand and product type.</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              <CardTitle className="text-lg">Next Steps</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>1. Continue field testing with real luxury items across all 41 synced brands</p>
              <p>2. Collect and upload known counterfeit images for training data</p>
              <p>3. Improve error dialogs across the app for a polished user experience</p>
              <p>4. Increase the take photo button size for better mobile usability</p>
              <p>5. Build out the expert review pipeline for Human Authentication</p>
              <p>6. Analyze field report data to identify brands that need more training samples</p>
              <p>7. Prepare for TestFlight beta testing with field users</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}