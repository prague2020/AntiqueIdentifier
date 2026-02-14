import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft, CheckCircle, AlertTriangle, Bug, Shield, Database,
  Users, Camera, Sparkles, Target, TrendingUp, Lightbulb, BarChart3,
  Smartphone, Menu, LogIn, CreditCard, Eye, FileText, Layers,
  ShieldCheck, ShieldAlert, ShieldX, Zap, Globe, Search, Brain,
  Image, Package, Clock, ArrowRight, Activity, Lock
} from "lucide-react";

export default function WeeklyProgressPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto p-4 space-y-6 pb-16">
        <div className="flex items-center gap-3">
          <Link href="/">
            <Button variant="ghost" size="icon" data-testid="button-back-home">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold" data-testid="text-progress-title">Weekly Progress Report</h1>
            <p className="text-muted-foreground text-sm">Week of February 10-14, 2026</p>
            <p className="text-muted-foreground text-xs">Metti Group Holdings Inc. -- Metti Art Platform</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-blue-600" />
              <CardTitle className="text-lg">1. Luxury Brand AI Authentication System</CardTitle>
            </div>
            <CardDescription>Core feature: Real vs. Fake classification for luxury goods</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">What Was Built</h3>
              <p className="text-sm text-muted-foreground mb-3">A two-option authentication dialog that appears after a user successfully identifies an item using the AI Identifier. When the user taps "Authenticate," they choose between:</p>
              <div className="space-y-2">
                <div className="flex items-start gap-3 p-3 rounded-md border">
                  <ShieldCheck className="h-5 w-5 text-green-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium">AI Authentication (Free)</p>
                    <p className="text-sm text-muted-foreground">Uses per-brand Nyckel AI classification functions to analyze the submitted photo against trained Real/Fake image sets. Returns a confidence score and verdict (Authentic, Likely Authentic, Uncertain, Likely Fake, or Fake). Only available if the identified brand has a Nyckel function with training data -- greyed out otherwise.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-md border">
                  <Users className="h-5 w-5 text-purple-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium">Human Authentication ($50 via Stripe)</p>
                    <p className="text-sm text-muted-foreground">Sends the item to a certified human expert for manual inspection. Initiates a Stripe checkout session at $50. Requires user to be logged in. Creates a checkout session via the /api/human-auth-checkout endpoint and redirects the user to Stripe's hosted payment page.</p>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold mb-2">AI Authentication Flow (Technical Detail)</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p><span className="font-medium text-foreground">Step 1:</span> User takes a photo or uploads an image of a luxury item.</p>
                <p><span className="font-medium text-foreground">Step 2:</span> The three-tier AI Identifier runs: Nyckel image search first, then Google Lens via SerpApi if confidence is below 70%, then GPT-4 Vision analyzes the Google Lens results for detailed identification.</p>
                <p><span className="font-medium text-foreground">Step 3:</span> Once the item is identified (brand name, product name, estimated value, description), an "Authenticate" button appears below the results.</p>
                <p><span className="font-medium text-foreground">Step 4:</span> User taps "Authenticate" and chooses AI or Human authentication.</p>
                <p><span className="font-medium text-foreground">Step 5:</span> For AI Authentication, the image is sent to the /api/authenticate-image endpoint, which looks up the brand's dedicated Nyckel classification function (separate from the identification function) and runs the Real/Fake classification.</p>
                <p><span className="font-medium text-foreground">Step 6:</span> Results display with a percentage score, color-coded verdict icon (green shield for authentic, amber for uncertain, red for fake), and classification label.</p>
                <p><span className="font-medium text-foreground">Step 7:</span> If unsatisfied with AI result, user can still opt for Human Authentication from the results screen.</p>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold mb-2">Backend Endpoints Created</h3>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p><code className="bg-muted px-1 py-0.5 rounded text-xs">/api/brand-auth-availability</code> -- Checks if a brand has a Nyckel classification function available for AI authentication. Returns whether the brand exists in the brandCategories table with a nyckelFunctionId.</p>
                <p><code className="bg-muted px-1 py-0.5 rounded text-xs">/api/authenticate-image</code> -- Accepts a brand name and image data, looks up the brand's Nyckel function, runs Real/Fake classification, and returns score + verdict.</p>
                <p><code className="bg-muted px-1 py-0.5 rounded text-xs">/api/human-auth-checkout</code> -- Creates a Stripe checkout session for $50 Human Authentication. Includes brand name, product name, and image URL in the session metadata.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Database className="h-5 w-5 text-blue-600" />
              <CardTitle className="text-lg">2. Nyckel AI Brand Sync: 41 Brands, 688 Labels</CardTitle>
            </div>
            <CardDescription>Per-brand classification functions with Real/Fake labels across 6 categories</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Sync Results</h3>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div className="p-3 rounded-md border text-center">
                  <p className="text-2xl font-bold">41</p>
                  <p className="text-xs text-muted-foreground">Brands Synced</p>
                </div>
                <div className="p-3 rounded-md border text-center">
                  <p className="text-2xl font-bold">688</p>
                  <p className="text-xs text-muted-foreground">Labels Created (of 690)</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">Each brand gets its own Nyckel classification function. Each product within a brand gets two labels: "[Product] - Real" and "[Product] - Fake". For example, Louis Vuitton's function has labels like "Neverfull MM - Real", "Neverfull MM - Fake", "Speedy 25 - Real", "Speedy 25 - Fake", etc.</p>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold mb-2">All 41 Brands by Category</h3>
              <div className="space-y-3">
                <div>
                  <p className="font-medium text-sm flex items-center gap-1 mb-1"><Package className="h-3.5 w-3.5" /> Handbags (12 brands)</p>
                  <p className="text-xs text-muted-foreground">Louis Vuitton (20 products), Gucci (15), Chanel (14), Hermes (18), Prada (12), Dior (14), Fendi (10), Balenciaga (10), Bottega Veneta (10), Celine (11), Saint Laurent (10), Loewe (10)</p>
                </div>
                <div>
                  <p className="font-medium text-sm flex items-center gap-1 mb-1"><Clock className="h-3.5 w-3.5" /> Watches (9 brands)</p>
                  <p className="text-xs text-muted-foreground">Rolex (19 products), Patek Philippe (10), Audemars Piguet (8), Omega (9), Cartier (11), IWC (6), Breitling (6), TAG Heuer (5), Tudor (5)</p>
                </div>
                <div>
                  <p className="font-medium text-sm flex items-center gap-1 mb-1"><Sparkles className="h-3.5 w-3.5" /> Jewelry (5 brands)</p>
                  <p className="text-xs text-muted-foreground">Cartier Jewelry (8 products), Tiffany & Co (8), Van Cleef & Arpels (8), Bulgari (7), Chopard (4)</p>
                </div>
                <div>
                  <p className="font-medium text-sm flex items-center gap-1 mb-1"><Package className="h-3.5 w-3.5" /> Shoes (4 brands)</p>
                  <p className="text-xs text-muted-foreground">Christian Louboutin (10 products), Jimmy Choo (6), Manolo Blahnik (5), Gucci Shoes (5)</p>
                </div>
                <div>
                  <p className="font-medium text-sm flex items-center gap-1 mb-1"><Eye className="h-3.5 w-3.5" /> Eyewear (4 brands)</p>
                  <p className="text-xs text-muted-foreground">Ray-Ban (8 products), Prada Eyewear (5), Gucci Eyewear (5), Tom Ford Eyewear (5)</p>
                </div>
                <div>
                  <p className="font-medium text-sm flex items-center gap-1 mb-1"><Layers className="h-3.5 w-3.5" /> Accessories (3 brands)</p>
                  <p className="text-xs text-muted-foreground">Louis Vuitton Accessories (12 products), Hermes Accessories (8), Gucci Accessories (5)</p>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold mb-2">How the Sync Works</h3>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>1. The brand-builder.ts contains a LUXURY_BRAND_MASTER_LIST with all 41 brands and their products.</p>
                <p>2. The buildBrandDatabase function iterates through every brand and product.</p>
                <p>3. For each brand, it creates or finds the brand entry in the brandCategories database table.</p>
                <p>4. For each product, it creates two Nyckel labels via the Nyckel API: "[Product] - Real" and "[Product] - Fake".</p>
                <p>5. The nyckel-sync.ts handles syncing individual brands to their Nyckel functions, including creating the function if it doesn't exist.</p>
                <p>6. Label IDs from Nyckel are stored in the brandLabels table for reference during authentication.</p>
                <p>7. The admin panel at /admin/brands shows sync status and allows triggering syncs.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Search className="h-5 w-5 text-blue-600" />
              <CardTitle className="text-lg">3. Three-Tier AI Identification Pipeline</CardTitle>
            </div>
            <CardDescription>Nyckel Image Search, Google Lens via SerpApi, GPT-4 Vision Analysis</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">How Identification Works (EnhancedSearchService)</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 rounded-md border">
                  <Badge className="shrink-0 mt-0.5">Tier 1</Badge>
                  <div>
                    <p className="font-medium">Nyckel Image Search</p>
                    <p className="text-sm text-muted-foreground">The uploaded photo is sent to Nyckel's image search API (function ID: 966ipc2u57dqbcv0). Nyckel compares the image against all trained samples and returns the closest matches with distance scores. Distance 0 = perfect match, so confidence = 1 - distance. If confidence is 70% or higher, the Nyckel result is used directly.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-md border">
                  <Badge variant="secondary" className="shrink-0 mt-0.5">Tier 2</Badge>
                  <div>
                    <p className="font-medium">Google Lens Fallback (SerpApi)</p>
                    <p className="text-sm text-muted-foreground">If Nyckel confidence is below 70%, the system falls back to Google Lens via SerpApi. The image is first uploaded to Nyckel to get a public URL, then that URL is passed to SerpApi's Google Lens endpoint. Google Lens returns visual matches, knowledge graph data, and related products from across the web.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-md border">
                  <Badge variant="outline" className="shrink-0 mt-0.5">Tier 3</Badge>
                  <div>
                    <p className="font-medium">GPT-4 Vision Analysis (OpenAI)</p>
                    <p className="text-sm text-muted-foreground">The Google Lens results (visual matches, titles, links, prices, sources) are passed to GPT-4, which analyzes them to produce a structured identification: item name, brand, category, estimated value, condition assessment, historical significance, and a detailed description. GPT-4 also provides its own confidence score.</p>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold mb-2">Identification vs. Authentication</h3>
              <p className="text-sm text-muted-foreground"><span className="font-medium text-foreground">Identification</span> answers "What is this item?" -- it tells you the brand, model, estimated value, and description using the three-tier pipeline above.</p>
              <p className="text-sm text-muted-foreground mt-1"><span className="font-medium text-foreground">Authentication</span> answers "Is this item real or fake?" -- it uses a separate, brand-specific Nyckel classification function that was trained specifically on Real vs. Fake images for that brand. This is a completely different Nyckel function from the one used for identification.</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Smartphone className="h-5 w-5 text-blue-600" />
              <CardTitle className="text-lg">4. iPhone App vs. Website: Separate Experiences</CardTitle>
            </div>
            <CardDescription>Capacitor native app with dedicated mobile-first interface</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Architecture</h3>
              <p className="text-sm text-muted-foreground mb-3">The iPhone app and website share the same codebase but have completely separate entry points and navigation patterns:</p>
              <div className="space-y-2">
                <div className="flex items-start gap-3 p-3 rounded-md border">
                  <Globe className="h-5 w-5 text-blue-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium">Website (mettiart.live/)</p>
                    <p className="text-sm text-muted-foreground">Loads the Landing page component. Traditional website with a full navigation bar, hero section, feature showcase, and standard web layout. Users can browse the marketplace, auctions, catalog, and all other features through the normal navigation.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-md border">
                  <Smartphone className="h-5 w-5 text-green-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium">iPhone App (mettiart.live/identify)</p>
                    <p className="text-sm text-muted-foreground">Capacitor config (mobile/capacitor.config.ts) sets the entry URL to https://mettiart.live/identify. The app opens directly to the AI Identifier -- the primary tool. A hamburger menu icon in the top corner provides access to all other features.</p>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold mb-2">Hamburger Menu Contents (iPhone App)</h3>
              <p className="text-sm text-muted-foreground mb-2">The hamburger menu on /identify gives mobile users full access to every feature:</p>
              <div className="grid grid-cols-2 gap-1 text-sm text-muted-foreground">
                <p>Catalog (/catalog)</p>
                <p>Auctions (/auctions)</p>
                <p>Invest (/invest)</p>
                <p>Inventory (/inventory)</p>
                <p>Watchlist (/watchlist)</p>
                <p>Messages (/messages)</p>
                <p>Notifications (/notifications)</p>
                <p>POS System (/pos)</p>
                <p>Seller Dashboard (/seller/dashboard)</p>
                <p>Admin Panel (/admin)</p>
                <p>Roadmap (/roadmap)</p>
                <p>Log In / Create Account</p>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold mb-2">Login Redirect Fix</h3>
              <p className="text-sm text-muted-foreground">Fixed a critical issue where login/signup links on the /identify page were redirecting users to / (the website homepage) after authentication. All login and registration links on the identifier page now use redirect=/identify, ensuring users return to the AI Identifier after signing in. The auth page defaults to redirecting to /identify when no redirect parameter is specified.</p>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold mb-2">Capacitor Configuration</h3>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>App ID: com.mettigroup.mettiart</p>
                <p>App Name: Antique Identifier Store</p>
                <p>Server URL: https://mettiart.live/identify</p>
                <p>Splash screen: 2 second display, dark navy background (#1a365d)</p>
                <p>iOS: Automatic content inset, link preview disabled</p>
                <p>Camera plugin configured for photo capture</p>
                <p>Status bar: Dark style</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bug className="h-5 w-5 text-blue-600" />
              <CardTitle className="text-lg">5. Bug Tracking System</CardTitle>
            </div>
            <CardDescription>Built at <Link href="/bugs" className="text-primary underline">/bugs</Link> for ongoing QA</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Features</h3>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>Input box to report new bugs with a title/description</p>
                <p>Checkbox next to each bug to mark it as completed (adds strikethrough)</p>
                <p>Delete button to remove resolved or duplicate bugs</p>
                <p>Open/completed count displayed at the top</p>
                <p>Data persists in PostgreSQL (bugs table) -- not lost between sessions</p>
                <p>API endpoints: GET/POST/PATCH/DELETE at /api/bugs</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
              <CardTitle className="text-lg">6. Known Bugs Identified</CardTitle>
            </div>
            <CardDescription>The app overall has a manageable number of bugs -- not a great deal. These are the main areas we've identified for improvement:</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3 p-3 rounded-md border">
              <Badge variant="outline" className="shrink-0 mt-0.5">1</Badge>
              <div>
                <p className="font-medium">Test luxury brand identification better</p>
                <p className="text-sm text-muted-foreground">The identification pipeline works, but needs real-world testing with actual luxury goods across all 41 brands. We need to verify accuracy scores with genuine products and known counterfeits. Some brands may perform better than others depending on how many training samples their Nyckel functions have. Priority is testing the most commonly counterfeited brands first: Louis Vuitton, Gucci, Rolex, Chanel, Hermes.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-md border">
              <Badge variant="outline" className="shrink-0 mt-0.5">2</Badge>
              <div>
                <p className="font-medium">Proper error dialogs throughout</p>
                <p className="text-sm text-muted-foreground">Some error states throughout the application show raw technical error messages or fail silently without informing the user. Need to implement consistent, user-friendly error dialogs across all features -- identification failures, network errors, Stripe checkout issues, authentication failures, image upload problems, and API timeouts should all show clear, helpful messages.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-md border">
              <Badge variant="outline" className="shrink-0 mt-0.5">3</Badge>
              <div>
                <p className="font-medium">Increase the size of the take photo button</p>
                <p className="text-sm text-muted-foreground">The camera/photo capture button on the AI Identifier (/identify) needs to be significantly larger and more prominent. On mobile devices (especially the iPhone app), the button should be easy to find and tap with one hand. This is the primary action users take in the app and should be the most visually dominant element on the screen.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-purple-600" />
              <CardTitle className="text-lg">7. Luxury Brand Authentication: Strategy and Roadmap</CardTitle>
            </div>
            <CardDescription>How we detect fraud and how we'll make the system better</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold flex items-center gap-2 mb-2">
                <Sparkles className="h-4 w-4" />
                The Premise
              </h3>
              <p className="text-sm text-muted-foreground">We detect potential counterfeits based on accuracy scores from the AI classification. The core idea: <span className="font-medium text-foreground">a low accuracy score when comparing an item against known authentic samples indicates it's likely not genuine.</span> Authentic items of a specific model share visual characteristics (stitching patterns, hardware finishes, logo placement, material texture, proportions) that the AI learns from training images. Counterfeits deviate from these patterns in ways that reduce the confidence score.</p>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold flex items-center gap-2 mb-2">
                <BarChart3 className="h-4 w-4" />
                Confidence Score Interpretation
              </h3>
              <div className="space-y-3 pl-2">
                <div className="flex items-start gap-3 p-3 rounded-md border border-green-200 dark:border-green-900">
                  <ShieldCheck className="h-5 w-5 text-green-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium">92% and above -- Authentic / Likely Authentic</p>
                    <p className="text-sm text-muted-foreground">The item closely matches known authentic samples for that specific brand and product. Visual characteristics align with genuine items in the training set. The system returns a green shield with "Authentic" or "Likely Authentic" verdict.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-md border border-amber-200 dark:border-amber-900">
                  <ShieldAlert className="h-5 w-5 text-amber-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium">70-92% -- Uncertain (Second Photo Requested)</p>
                    <p className="text-sm text-muted-foreground">The item has some similarities to authentic samples but doesn't match strongly enough for a confident verdict. This could mean: a bad photo angle, poor lighting, a product variant the AI hasn't been trained on, or a potential counterfeit. The system prompts the user to take a second photo from a different angle to improve accuracy. Returns an amber shield with "Uncertain" verdict.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-md border border-red-200 dark:border-red-900">
                  <ShieldX className="h-5 w-5 text-red-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium">Below 70% -- Likely Fake / Fake</p>
                    <p className="text-sm text-muted-foreground">The item doesn't match known authentic samples well at all. Visual patterns deviate significantly from genuine items. High likelihood of counterfeit, wrong brand attribution, or a heavily modified/damaged item. Returns a red shield with "Likely Fake" or "Fake" verdict. The system recommends Human Authentication for verification.</p>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold flex items-center gap-2 mb-2">
                <TrendingUp className="h-4 w-4" />
                What We Need to Make It Better
              </h3>
              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="p-3 rounded-md border">
                  <p className="font-medium text-foreground mb-1">1. More Training Images Per Brand</p>
                  <p>Each brand's Nyckel classification function needs hundreds (ideally thousands) of labeled training images to classify reliably. Currently, many brands have the label structure set up but limited actual training samples uploaded. The accuracy of the Real/Fake classification is directly proportional to the quantity and quality of training images. We need high-resolution photos of authentic items from multiple angles, and we need photos of known counterfeits.</p>
                </div>
                <div className="p-3 rounded-md border">
                  <p className="font-medium text-foreground mb-1">2. Real Counterfeit Samples for Training</p>
                  <p>The "Fake" labels need actual counterfeit images to learn what fakes look like for each brand. Without these, the AI can only measure how closely something matches authentic items -- it can't recognize specific counterfeit tells. Sources for counterfeit training data: seized goods photos from customs agencies, known replica comparison sites, expert-verified fakes, and field reports from our own users.</p>
                </div>
                <div className="p-3 rounded-md border">
                  <p className="font-medium text-foreground mb-1">3. Field User Feedback Loop (Data Collection)</p>
                  <p>This is critical. When real users in the field authenticate items, they see the AI's verdict and can report whether they agree or disagree. Every disagreement is a data point that tells us where the AI is wrong. Over time, these field reports identify which brands and products need more training data, which score thresholds need adjustment, and which visual characteristics the AI is missing.</p>
                </div>
                <div className="p-3 rounded-md border">
                  <p className="font-medium text-foreground mb-1">4. Multi-Angle Photo Analysis</p>
                  <p>Items scoring below 92% (the CONFIDENCE_THRESHOLD constant in the code) trigger a prompt for a second photo from a different angle. Combining multiple angles gives the AI more visual data per authentication attempt -- front, back, hardware closeup, stitching detail, logo, serial number. This improves accuracy without needing more training data.</p>
                </div>
                <div className="p-3 rounded-md border">
                  <p className="font-medium text-foreground mb-1">5. Expert Review Pipeline (Human Authentication)</p>
                  <p>The $50 Human Authentication creates a verified ground truth. When a human expert confirms an item is authentic or fake, that result can be fed back into the Nyckel training data as a verified sample. This creates a paid feedback loop: borderline AI results get human verification, which strengthens the AI for future similar items. Eventually, the AI handles more cases accurately and fewer items need human review.</p>
                </div>
                <div className="p-3 rounded-md border">
                  <p className="font-medium text-foreground mb-1">6. Brand-Specific Threshold Tuning</p>
                  <p>The 92%/70% thresholds may not be optimal for every brand. Watches may need different thresholds than handbags. Brands with more distinctive visual signatures (like Louis Vuitton's monogram) may have higher natural confidence scores than brands with subtler designs. As we collect field data, we can tune thresholds per brand for better accuracy.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-green-600" />
              <CardTitle className="text-lg">8. Field User Data Collection System</CardTitle>
            </div>
            <CardDescription>Collecting real-world authentication data to improve the AI</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">What Gets Collected</h3>
              <p className="text-sm text-muted-foreground mb-2">Every authentication attempt generates a field report stored in the field_reports database table:</p>
              <div className="space-y-1 text-sm text-muted-foreground pl-4">
                <p><span className="font-medium text-foreground">User ID</span> -- who ran the authentication (linked to users table)</p>
                <p><span className="font-medium text-foreground">Brand Name</span> -- the brand identified (e.g., "Louis Vuitton")</p>
                <p><span className="font-medium text-foreground">Image URL</span> -- the photo that was submitted for authentication</p>
                <p><span className="font-medium text-foreground">AI Result</span> -- what the AI said (Authentic, Likely Authentic, Uncertain, Likely Fake, Fake)</p>
                <p><span className="font-medium text-foreground">AI Confidence</span> -- the numerical confidence score (0-100%)</p>
                <p><span className="font-medium text-foreground">User Verdict</span> -- whether the user agrees or disagrees with the AI</p>
                <p><span className="font-medium text-foreground">Notes</span> -- optional free-text notes from the user (e.g., "I know this is genuine, bought from authorized dealer")</p>
                <p><span className="font-medium text-foreground">Timestamp</span> -- when the authentication was performed</p>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold mb-2">How This Improves the System</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p><span className="font-medium text-foreground">Disagreement Analysis:</span> When users frequently disagree with the AI on a specific brand or product, it flags that the training data for that brand needs improvement. For example, if Louis Vuitton Speedy 30 authentications consistently get "Uncertain" verdicts but users mark them as genuine, the Speedy 30 Real training images need to be expanded.</p>
                <p><span className="font-medium text-foreground">Threshold Calibration:</span> By analyzing the confidence scores where users agree vs. disagree, we can find the optimal threshold for each brand. Maybe 92% is too strict for some brands and too lenient for others.</p>
                <p><span className="font-medium text-foreground">Training Data Sourcing:</span> Photos from field reports where users confirm the AI was correct (agree with verdict) are candidates for adding to the training set. A confirmed authentic item photo from the field is high-quality training data.</p>
                <p><span className="font-medium text-foreground">Pattern Detection:</span> Over time, field data may reveal patterns like "certain photo angles always score lower" or "items with specific backgrounds confuse the AI" -- insights that inform user guidance on how to take better photos for more accurate results.</p>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold mb-2">API Endpoints</h3>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p><code className="bg-muted px-1 py-0.5 rounded text-xs">GET /api/field-reports</code> -- Retrieve all field reports, ordered by creation date</p>
                <p><code className="bg-muted px-1 py-0.5 rounded text-xs">POST /api/field-reports</code> -- Submit a new field report with authentication results and user feedback</p>
                <p><code className="bg-muted px-1 py-0.5 rounded text-xs">GET /api/field-reports/stats</code> -- Get aggregate statistics: total reports, breakdown by user verdict</p>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold mb-2">Search History (Existing)</h3>
              <p className="text-sm text-muted-foreground">In addition to field reports, every identification search is tracked in the search_history table. This records: user ID, image URL, full Nyckel response data, matched antique ID, and timestamp. Combined with field reports, this gives us complete visibility into how the system is being used and where it needs improvement.</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              <CardTitle className="text-lg">9. Next Steps</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p className="font-medium text-foreground">Immediate (This Week / Next Week):</p>
              <p>1. Field test the AI Identifier and Authenticator with real luxury items across the top-priority brands (Louis Vuitton, Gucci, Rolex, Chanel, Hermes)</p>
              <p>2. Increase the take photo button size on /identify for better mobile usability</p>
              <p>3. Implement proper error dialogs throughout the application</p>
              <p>4. Begin collecting counterfeit training images for the highest-volume brands</p>

              <p className="font-medium text-foreground mt-4">Short-Term (2-4 Weeks):</p>
              <p>5. Upload first batch of authentic + counterfeit training images to Nyckel for top 10 brands</p>
              <p>6. Build admin dashboard view for field report analytics (which brands are getting low scores, user agreement rates)</p>
              <p>7. Implement the second-pass photo flow when accuracy is below 92%</p>
              <p>8. Set up the expert review pipeline for Human Authentication submissions</p>
              <p>9. Begin TestFlight beta testing with field users to collect initial data</p>

              <p className="font-medium text-foreground mt-4">Medium-Term (1-3 Months):</p>
              <p>10. Analyze field report data to tune per-brand confidence thresholds</p>
              <p>11. Feed verified Human Authentication results back into Nyckel training data</p>
              <p>12. Add multi-angle photo submission (front, back, hardware, stitching, serial number)</p>
              <p>13. Expand training data across all 41 brands based on field usage patterns</p>
              <p>14. Publish app to App Store for wider beta testing</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}