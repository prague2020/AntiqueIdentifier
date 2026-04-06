import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Calendar, Mail, Users, ArrowRight, Target, CheckCircle2,
  MapPin, Phone, MessageSquare, Star, ChevronRight, Megaphone,
  ClipboardList, TrendingUp, DollarSign, Clock, AlertCircle,
  Wine, Gavel, Globe, ExternalLink, ArrowLeft, FileDown,
} from "lucide-react";

// ── Event schedule ────────────────────────────────────────────────────────────

const EVENTS = [
  {
    city: "Orange County, CA",
    date: "Saturday, May 16, 2026",
    venue: "TBD — venue to be confirmed",
    flag: "🇺🇸",
    weeksOut: 6,
    status: "active",
    eventbrite: "https://www.eventbrite.com",
  },
  {
    city: "San Francisco, CA",
    date: "Saturday, June 13, 2026",
    venue: "SoMa Gallery / Nob Hill Venue",
    flag: "🇺🇸",
    weeksOut: 10,
    status: "planning",
  },
  {
    city: "Ho Chi Minh City, Vietnam",
    date: "Saturday, July 11, 2026",
    venue: "District 1 Art Space / Rooftop Venue",
    flag: "🇻🇳",
    weeksOut: 14,
    status: "planning",
  },
  {
    city: "Hanoi, Vietnam",
    date: "Saturday, August 8, 2026",
    venue: "Old Quarter / French Quarter Gallery",
    flag: "🇻🇳",
    weeksOut: 18,
    status: "planning",
  },
];

// ── Artist call list ──────────────────────────────────────────────────────────

const ARTIST_TARGETS = [
  {
    city: "Orange County",
    artists: [
      { name: "Independent Fine Artists — Instagram following 5K–100K", type: "Visual Art", approach: "DM + follow-up email. Lead with museum placement angle." },
      { name: "Emerging Gallery Artists — Mid-career, priced $5K–$30K", type: "Painting / Sculpture", approach: "Call the artist directly or through their gallery contact." },
      { name: "Vietnamese-American Artists — DTLA / Chinatown scene", type: "Mixed Media", approach: "Community outreach. Angle: HCMC / Hanoi events = homecoming opportunity." },
      { name: "Street / Urban Artists — gallery crossover works", type: "Urban Art", approach: "Direct DM on Instagram. They respond well to fractional model pitch." },
      { name: "Photography artists with limited-edition prints", type: "Photography", approach: "Cold email with price comparison chart attached." },
    ],
  },
  {
    city: "San Francisco",
    artists: [
      { name: "Tech-adjacent digital / NFT artists moving into physical", type: "Digital / Mixed", approach: "Lead with AI authentication angle — resonates with tech crowd." },
      { name: "Bay Area figurative painters — established but undersold", type: "Painting", approach: "Call their studio. Be direct about the GMV target and promotion plan." },
      { name: "Ceramicists and sculptors — SF Craft scene", type: "Sculpture / Craft", approach: "Email first, phone follow-up within 3 days." },
      { name: "Mid-career artists from local colleges (SFAI alumni network)", type: "Varied", approach: "Contact alumni directors for warm intro to their network." },
    ],
  },
  {
    city: "Ho Chi Minh City",
    artists: [
      { name: "Contemporary Vietnamese painters — international collectors", type: "Painting", approach: "Use the LA / SF events as proof of concept. Show them the model works." },
      { name: "Lacquer / traditional technique artists transitioning to market", type: "Traditional / Contemporary", approach: "Museum placement angle is strong. They want international provenance." },
      { name: "Young artists from HCMC Fine Arts University", type: "Emerging", approach: "Partner with university galleries for group outreach event." },
    ],
  },
  {
    city: "Hanoi",
    artists: [
      { name: "Old Quarter studio artists — established local names", type: "Oil / Watercolour", approach: "In-person visit to studios. Relationship-first approach." },
      { name: "Silk painting artists with collector following", type: "Silk / Traditional", approach: "Target ones who already sell internationally. Easy yes." },
      { name: "Hanoi Academy of Fine Arts connections", type: "Varied", approach: "Academy introduction through institutional partner contact." },
    ],
  },
];

// ── Process steps ─────────────────────────────────────────────────────────────

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Intro Phone Call",
    icon: Phone,
    timing: "First contact",
    detail: "Call the artist directly. Introduce yourself and Metti Art in under 2 minutes — you're reaching out because you've seen their work and think they'd be a strong fit for an upcoming auction event in their city. The goal of this call is not to close them — it's to get them interested enough to review the event page and brochure you'll send right after.",
    tip: "Say: 'I'm not going to take up much of your time — I just wanted to introduce myself before I send you something. We're putting together a curated auction event in [city] and your work caught our attention.'",
  },
  {
    num: "02",
    title: "Send Event Page & Brochure",
    icon: Globe,
    timing: "Immediately after the call",
    detail: "Right after the call, send the artist the /events link and attach the Artist Event Brochure (PDF at the top of this page). Reference what you discussed — the city, the date, and why their work is a good fit. Keep the message short. The page and brochure do the heavy lifting.",
    tip: "Say: 'As promised — here's the event page and our brochure. It explains everything about how the fractional model works and what we do for artists. Happy to answer any questions when you've had a look.'",
  },
  {
    num: "03",
    title: "Email Fallback & Follow-Up",
    icon: Mail,
    timing: "If unreachable by phone — or 48 hrs after call",
    detail: "If you can't reach the artist by phone after two attempts, switch to email. Use the Email Outreach tool to send a short intro email with the event page link and brochure attached. Also use email as a follow-up 48 hours after a call if you haven't heard back. Keep it to 3–4 short paragraphs — one clear ask at the end.",
    tip: "Keep it to 4 short paragraphs. End with one clear CTA: 'Happy to jump on a quick call this week if you'd like to learn more.'",
  },
  {
    num: "04",
    title: "Work Selection & Authentication",
    icon: Star,
    timing: "6 weeks before event",
    detail: "Artist submits 3–5 images of available work. Run them through Metti AI for authentication and valuation. Share the authentication certificate with the artist — it's a major selling point. Lock in the consignment agreement.",
    tip: "The certificate closes hesitant artists. Show them: 'This is what goes on screen at auction — it builds credibility and drives bids up.'",
  },
  {
    num: "05",
    title: "Fractional Setup & Promotion Launch",
    icon: TrendingUp,
    timing: "4 weeks before event",
    detail: "Set up fractional lots on the platform. Launch the artist's promotion kit: social posts, collector newsletter feature, marketplace profile. Pre-bidding opens one week before the event. More pre-bid activity = higher floor in the room.",
    tip: "Ask the artist to share the pre-bidding link to their own audience. Their followers are your warm bidders.",
  },
  {
    num: "06",
    title: "Event Night",
    icon: Gavel,
    timing: "Event day",
    detail: "Artist arrives free (Artist / Consignor ticket). Tickets sold: GA $75, VIP $150. Online + in-room bids run simultaneously. Auctioneer manages the room. Metti team manages the platform. Target: $1M GMV per event.",
    tip: "Have the artist at the meet & greet early — buyers who meet the artist pay more. This is consistent across every art auction.",
  },
];

// ── Goals ────────────────────────────────────────────────────────────────────

const GOALS = [
  { label: "GMV Target", value: "$1M", sub: "per event", icon: DollarSign },
  { label: "Metti Commission", value: "13%", sub: "of final sale", icon: TrendingUp },
  { label: "Artists per Event", value: "8–15", sub: "curated lots", icon: Users },
  { label: "Ticket Revenue", value: "$75–150", sub: "GA / VIP", icon: Wine },
];

// ── Status badge helper ───────────────────────────────────────────────────────

function StatusBadge({ status }: { status: string }) {
  if (status === "urgent") return <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Urgent — 2 weeks out</Badge>;
  if (status === "active") return <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">Active — 6 weeks out</Badge>;
  return <Badge variant="outline" className="text-muted-foreground">Planning</Badge>;
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function EventManagementPage() {
  return (
    <div className="min-h-screen bg-background">

      {/* Branded Metti Art header */}
      <div className="relative overflow-hidden" style={{ backgroundColor: "#020617" }}>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 10% 50%, rgba(124,58,237,0.2) 0%, transparent 55%), radial-gradient(ellipse at 90% 30%, rgba(190,24,93,0.15) 0%, transparent 55%)",
          }}
        />
        {/* Top nav */}
        <div className="relative border-b border-white/10 backdrop-blur-sm">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-white/60 hover:text-white" data-testid="button-back-home">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <Separator orientation="vertical" className="h-5 bg-white/20" />
            <span className="text-sm text-white/40">Metti Art — Internal Operations</span>
          </div>
        </div>
        {/* Hero content */}
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <Badge className="mb-4 bg-white/10 text-white/70 border-white/20 text-xs px-3 py-1">
            Internal · Rep Use Only
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight mb-3">
            METTI ART
          </h1>
          <p className="text-xl md:text-2xl font-light text-white/50 mb-4">
            Event Project Management — 2026 Series
          </p>
          <p className="max-w-2xl text-white/60 text-base leading-relaxed">
            Four-city fractional art auction series. This page is your operations hub — 
            event schedule, process guide, artist call list, and links to every tool you need.
          </p>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">

        {/* Goals strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {GOALS.map(g => {
            const Icon = g.icon;
            return (
              <Card key={g.label}>
                <CardContent className="pt-5 pb-4 text-center space-y-1">
                  <Icon className="h-5 w-5 text-muted-foreground mx-auto" />
                  <p className="text-3xl font-bold">{g.value}</p>
                  <p className="text-sm font-medium">{g.label}</p>
                  <p className="text-xs text-muted-foreground">{g.sub}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Artist Brochure */}
        <div className="rounded-md border bg-muted/40 px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-4 justify-between flex-wrap">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-md bg-background border">
              <FileDown className="h-6 w-6 text-foreground" />
            </div>
            <div>
              <p className="font-bold text-lg">Artist Event Brochure</p>
              <p className="text-sm text-muted-foreground max-w-lg">
                The official brochure to send to artists. Covers the event format, fractional model,
                museum placement, and what artists can expect. Share this alongside the event page link
                in your outreach.
              </p>
            </div>
          </div>
          <div className="flex gap-3 shrink-0 flex-wrap">
            <a href="/Event.pdf" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" data-testid="button-view-brochure">
                <ExternalLink className="h-4 w-4 mr-2" />
                View Brochure
              </Button>
            </a>
            <a href="/Event.pdf" download="Metti-Art-Event-Brochure.pdf">
              <Button data-testid="button-download-brochure">
                <FileDown className="h-4 w-4 mr-2" />
                Download PDF
              </Button>
            </a>
          </div>
        </div>

        {/* Event schedule */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Calendar className="h-6 w-6" /> Event Schedule
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {EVENTS.map(e => (
              <Card key={e.city}>
                <CardContent className="pt-5 pb-4 space-y-3">
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <div>
                      <p className="font-bold text-lg">{e.flag} {e.city}</p>
                      <p className="text-sm text-muted-foreground">{e.date}</p>
                      <p className="text-sm text-muted-foreground">{e.venue}</p>
                    </div>
                    <StatusBadge status={e.status} />
                  </div>
                  {"eventbrite" in e && e.eventbrite && (
                    <a href={e.eventbrite} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="sm" className="w-full" data-testid={`button-eventbrite-${e.city.replace(/\s+/g, '-')}`}>
                        <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                        View on Eventbrite
                      </Button>
                    </a>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Three tools */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <ClipboardList className="h-6 w-6" /> Your Three Tools
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              {
                icon: Globe,
                title: "Artist-Facing Event Page",
                desc: "The pitch page. Send this link to every artist you contact. Explains the model, pricing, museum placement, and promotion — in their language.",
                href: "/events",
                label: "Open Event Page",
                color: "text-violet-500",
              },
              {
                icon: Mail,
                title: "Email Outreach Tool",
                desc: "Create email campaigns to artists. Draft, schedule, and track outreach for each city. Use templates that convert — keep them short.",
                href: "/email-outreach",
                label: "Open Email Tool",
                color: "text-blue-500",
              },
              {
                icon: Users,
                title: "Artist Call List",
                desc: "City-by-city list of artist targets with outreach approach notes. Scroll down on this page to access it.",
                href: "#artist-call-list",
                label: "Jump to Call List",
                color: "text-emerald-500",
              },
            ].map(tool => {
              const Icon = tool.icon;
              return (
                <Card key={tool.title} className="flex flex-col">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-md bg-muted">
                        <Icon className={`h-5 w-5 ${tool.color}`} />
                      </div>
                      <CardTitle className="text-lg">{tool.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col gap-4">
                    <p className="text-sm text-muted-foreground leading-relaxed">{tool.desc}</p>
                    {tool.href.startsWith("#") ? (
                      <a href={tool.href}>
                        <Button variant="outline" size="sm" className="w-full">
                          {tool.label} <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                        </Button>
                      </a>
                    ) : (
                      <Link href={tool.href}>
                        <Button variant="outline" size="sm" className="w-full" data-testid={`button-tool-${tool.title.toLowerCase().replace(/\s+/g, '-')}`}>
                          {tool.label} <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                        </Button>
                      </Link>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Process */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <CheckCircle2 className="h-6 w-6" /> The Process — Step by Step
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl">
            Follow this sequence for every artist. Don't skip steps — especially steps 01 and 04.
            Artists who see the event page first convert at a much higher rate.
          </p>
          <div className="space-y-4">
            {PROCESS_STEPS.map(step => {
              const Icon = step.icon;
              return (
                <Card key={step.num}>
                  <CardContent className="pt-5 pb-5">
                    <div className="flex gap-5">
                      <div className="shrink-0">
                        <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                          <Icon className="h-5 w-5 text-foreground" />
                        </div>
                      </div>
                      <div className="space-y-2 flex-1">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="text-xs font-mono text-muted-foreground">{step.num}</span>
                          <p className="font-bold text-lg">{step.title}</p>
                          <Badge variant="outline" className="text-xs">
                            <Clock className="h-3 w-3 mr-1" />{step.timing}
                          </Badge>
                        </div>
                        <p className="text-base text-muted-foreground leading-relaxed">{step.detail}</p>
                        <div className="rounded-md bg-muted px-4 py-3 mt-2">
                          <p className="text-sm font-medium flex items-start gap-2">
                            <MessageSquare className="h-4 w-4 shrink-0 mt-0.5 text-muted-foreground" />
                            <span className="text-muted-foreground italic">{step.tip}</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Rep Pointers */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Megaphone className="h-6 w-6" /> Rep Pointers
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                icon: Phone,
                title: "Call first — don't waste time on cold emails",
                body: "A 90-second phone call is worth ten emails. Call first, introduce yourself, and get permission to send the info. Artists who take a call are far more likely to actually read the brochure. Email is your fallback — not your opening move.",
              },
              {
                icon: DollarSign,
                title: "The price comparison closes artists",
                body: "Gallery: $10K net ~$10K. Traditional auction: $11.5K net ~$9K (fees eat it). Metti: $12K+ net ~$10,400. That extra $400 with global reach and museum placement is the easy sell.",
              },
              {
                icon: Target,
                title: "Target the right price range",
                body: "You're looking for work priced $5K–$30K. Under $5K doesn't justify the fractional model. Over $30K needs a different conversation (institutional buyers, not event night).",
              },
              {
                icon: Star,
                title: "Museum placement is your ace card",
                body: "No gallery is offering museum placement alongside a sale. Mention it early. For any artist who cares about their long-term market value, this is a bigger deal than the sale price.",
              },
              {
                icon: Users,
                title: "Get artists to share pre-bidding",
                body: "Every artist has followers who are warm buyers. When they share the pre-bidding link a week before the event, they bring their own audience into the auction room. This is free marketing that moves the floor price up.",
              },
              {
                icon: TrendingUp,
                title: "Track your pipeline",
                body: "Use the Email Outreach tool to track who you've contacted and what stage they're at. For each event, you need 15–20 artists approached to close 8–12 consignors. Start pipeline early — Orange County should already be fully closed.",
              },
            ].map(p => {
              const Icon = p.icon;
              return (
                <Card key={p.title}>
                  <CardContent className="pt-5 pb-5">
                    <div className="flex gap-4">
                      <div className="p-2 rounded-md bg-muted h-fit">
                        <Icon className="h-4 w-4 text-foreground" />
                      </div>
                      <div>
                        <p className="font-semibold text-base mb-1">{p.title}</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{p.body}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Artist call list */}
        <div className="space-y-6" id="artist-call-list">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2 mb-1">
              <Phone className="h-6 w-6" /> Artist Call List
            </h2>
            <p className="text-base text-muted-foreground max-w-2xl">
              City-by-city targets. These are categories and types — your job is to find specific names
              within each using Instagram, local gallery sites, and university alumni networks.
              Approach notes are included for each type.
            </p>
          </div>

          {ARTIST_TARGETS.map(cityGroup => (
            <div key={cityGroup.city} className="space-y-3">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <h3 className="text-xl font-bold">{cityGroup.city}</h3>
              </div>
              <div className="space-y-2">
                {cityGroup.artists.map((artist, idx) => (
                  <Card key={idx}>
                    <CardContent className="pt-4 pb-4">
                      <div className="flex flex-col sm:flex-row sm:items-start gap-3">
                        <div className="flex-1 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-semibold text-base">{artist.name}</p>
                            <Badge variant="outline" className="text-xs">{artist.type}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            <span className="font-medium text-foreground">Approach: </span>
                            {artist.approach}
                          </p>
                        </div>
                        <div className="flex gap-2 shrink-0">
                          <Link href="/email-outreach">
                            <Button variant="outline" size="sm" data-testid={`button-email-artist-${idx}-${cityGroup.city}`}>
                              <Mail className="h-3.5 w-3.5 mr-1.5" />
                              Email
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

      </main>
    </div>
  );
}
