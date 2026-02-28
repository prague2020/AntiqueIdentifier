import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Clock,
  Wine,
  Users,
  Gavel,
  Star,
  TrendingUp,
  Globe,
  Target,
  ChevronRight,
  Sparkles,
  Award,
  BarChart3,
  Mail,
  Ticket,
} from "lucide-react";

const events = [
  {
    id: 1,
    city: "Los Angeles, CA",
    country: "United States",
    date: "Saturday, April 18, 2026",
    venue: "Arts District Gallery / Loft Space",
    neighborhood: "Arts District",
    flag: "🇺🇸",
    gradient: "from-rose-900/80 to-slate-900/90",
    accent: "border-rose-400/30",
    badgeColor: "bg-rose-500/20 text-rose-300 border-rose-400/30",
    status: "Upcoming",
  },
  {
    id: 2,
    city: "San Francisco, CA",
    country: "United States",
    date: "Saturday, May 16, 2026",
    venue: "SoMa Gallery / Nob Hill Venue",
    neighborhood: "SoMa / Nob Hill",
    flag: "🇺🇸",
    gradient: "from-amber-900/80 to-slate-900/90",
    accent: "border-amber-400/30",
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-400/30",
    status: "Upcoming",
  },
  {
    id: 3,
    city: "Ho Chi Minh City, Vietnam",
    country: "Vietnam",
    date: "Saturday, June 13, 2026",
    venue: "District 1 Art Space / Rooftop Venue",
    neighborhood: "District 1",
    flag: "🇻🇳",
    gradient: "from-emerald-900/80 to-slate-900/90",
    accent: "border-emerald-400/30",
    badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-400/30",
    status: "Upcoming",
  },
  {
    id: 4,
    city: "Hanoi, Vietnam",
    country: "Vietnam",
    date: "Saturday, July 11, 2026",
    venue: "Old Quarter Gallery / French Quarter Venue",
    neighborhood: "Old Quarter",
    flag: "🇻🇳",
    gradient: "from-violet-900/80 to-slate-900/90",
    accent: "border-violet-400/30",
    badgeColor: "bg-violet-500/20 text-violet-300 border-violet-400/30",
    status: "Upcoming",
  },
];

const phases = [
  {
    weeks: "10 weeks before",
    title: "Artist Identification & Outreach",
    desc: "Metti AI scans and scores 500+ artists, collectors, and galleries in each city. Auto-generated personalized outreach introduces the fractional ownership model.",
    icon: Mail,
    target: "Target: 20–30 participating consignors per city",
  },
  {
    weeks: "6–8 weeks before",
    title: "Artist Activation",
    desc: "Each participating artist becomes a promotional partner with a unique referral link and promo kit. Artists promote to their followers for premium catalog placement.",
    icon: Users,
    target: "Target: Each artist drives 50–100 ticket sales",
  },
  {
    weeks: "4–6 weeks before",
    title: "Digital Marketing Launch",
    desc: "Featured auction lots listed on the Metti platform with 'Coming to Auction' badges, social media campaigns, PR outreach, and email blasts to members and waitlist.",
    icon: Globe,
    target: "Target: 2,000+ unique page views per event",
  },
  {
    weeks: "1 week before",
    title: "Online Bidding Opens",
    desc: "All lots listed on the Metti Art platform with fractional share options. Pre-event online bidding opens for remote participants worldwide.",
    icon: Gavel,
    target: "Target: 30% of final sales from online bidders",
  },
];

const revenueItems = [
  { label: "Auction Commission", calc: "$1,000,000 GMV × 13%", value: "$130,000" },
  { label: "General Admission Tickets", calc: "200 × $75", value: "$15,000" },
  { label: "VIP Tickets", calc: "75 × $150", value: "$11,250" },
];

const seriesMetrics = [
  { label: "Total GMV", value: "$4,000,000" },
  { label: "Commission Revenue", value: "$520,000" },
  { label: "Ticket Revenue", value: "$105,000" },
  { label: "Total Gross Revenue", value: "$625,000" },
  { label: "Net Revenue (Series)", value: "$445K–$505K" },
];

const attendanceGoals = [
  { metric: "AI Outreach Emails Sent", target: "500 per city" },
  { metric: "Artists / Consignors Confirmed", target: "20–25" },
  { metric: "Combined Artist Follower Reach", target: "200,000–500,000" },
  { metric: "In-Person Tickets Sold", target: "200–300" },
  { metric: "Online Registered Bidders", target: "500–1,000" },
  { metric: "Auction Lots per Event", target: "40–60" },
  { metric: "Average Lot Value", target: "$17,000–$25,000" },
];

const kpis = [
  { label: "GMV per Event", target: "$1,000,000", icon: TrendingUp },
  { label: "Sell-Through Rate", target: "75%+", icon: Target },
  { label: "New Platform Registrations", target: "300+ per event", icon: Users },
  { label: "Fractional Ownership Adoption", target: "30%+ of lots", icon: Sparkles },
  { label: "Repeat Bidders (Event 2+)", target: "20%+ returning", icon: Award },
  { label: "Artist Satisfaction Score", target: "4.5 / 5", icon: Star },
];

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <div className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="sm" data-testid="button-back-home">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          <Separator orientation="vertical" className="h-5" />
          <span className="text-sm text-muted-foreground">Metti Art Events</span>
        </div>
      </div>

      {/* Hero */}
      <div className="relative overflow-hidden bg-slate-950 text-white">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 20% 50%, #7c3aed 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, #be185d 0%, transparent 60%)",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-6 py-20 text-center">
          <Badge className="mb-6 bg-white/10 text-white border-white/20 text-sm px-4 py-1" data-testid="badge-event-series">
            2026 Event Series
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight" data-testid="text-event-title">
            METTI ART
          </h1>
          <h2 className="text-2xl md:text-3xl font-light text-white/80 mb-3">
            Fractional Art Auction Event Series
          </h2>
          <p className="text-lg md:text-xl text-white/60 italic mb-8">
            "The Metti Collection" — Live Auction &amp; Wine Experience
          </p>
          <p className="max-w-2xl mx-auto text-white/70 text-base leading-relaxed mb-10">
            Four exclusive live auction events across the United States and Vietnam, combining curated wine experiences with live and online auctions of authenticated luxury art and collectibles — powered by Metti Art's AI platform and fractional ownership model.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-center">
            <div data-testid="stat-gvm">
              <p className="text-3xl font-bold text-white">$1M</p>
              <p className="text-sm text-white/50 mt-1">GMV Target / Event</p>
            </div>
            <Separator orientation="vertical" className="h-12 bg-white/20 hidden sm:block" />
            <div data-testid="stat-commission">
              <p className="text-3xl font-bold text-white">13%</p>
              <p className="text-sm text-white/50 mt-1">Platform Commission</p>
            </div>
            <Separator orientation="vertical" className="h-12 bg-white/20 hidden sm:block" />
            <div data-testid="stat-events">
              <p className="text-3xl font-bold text-white">4</p>
              <p className="text-sm text-white/50 mt-1">Events in 2026</p>
            </div>
            <Separator orientation="vertical" className="h-12 bg-white/20 hidden sm:block" />
            <div data-testid="stat-total-gvm">
              <p className="text-3xl font-bold text-white">$4M</p>
              <p className="text-sm text-white/50 mt-1">Total GMV Target</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-14 space-y-20">

        {/* Event Schedule */}
        <section>
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold mb-2" data-testid="text-schedule-title">Event Schedule</h2>
            <p className="text-muted-foreground">Four cities. Four unforgettable evenings. One collection.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {events.map((event) => (
              <Card
                key={event.id}
                className={`relative overflow-hidden border ${event.accent} hover-elevate`}
                data-testid={`card-event-${event.id}`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${event.gradient} opacity-40`} />
                <CardContent className="relative p-6">
                  <div className="flex items-start justify-between gap-3 flex-wrap mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl" aria-hidden="true">{event.flag}</span>
                      <div>
                        <p className="font-bold text-lg leading-tight">{event.city}</p>
                        <p className="text-sm text-muted-foreground">{event.country}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="outline" className={`text-xs ${event.badgeColor}`}>
                        Event {event.id}
                      </Badge>
                      <Badge variant="outline" className="text-xs border-foreground/20 text-muted-foreground">
                        {event.status}
                      </Badge>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-4 h-4 flex-shrink-0" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4 flex-shrink-0" />
                      <span>{event.venue}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-4 h-4 flex-shrink-0" />
                      <span>Doors open for 90-min wine reception, then live auction</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Event Format */}
        <section>
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold mb-2">The Experience</h2>
            <p className="text-muted-foreground">An evening of art, wine, and live bidding</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="space-y-5">
              {[
                { icon: Wine, title: "Wine Reception", desc: "90-minute curated wine reception with a local sommelier partnership upon arrival." },
                { icon: Gavel, title: "Live Auction", desc: "Professional auctioneer presents 40–60 authenticated lots. Bid in-person, on the Metti Art app, or via the website simultaneously." },
                { icon: Sparkles, title: "AI Authentication", desc: "Each lot is presented with its Metti AI authentication certificate displayed on screen for full transparency." },
                { icon: Users, title: "Fractional Shares", desc: "High-value pieces offer fractional ownership — buyers can acquire a percentage share rather than purchasing outright." },
                { icon: Star, title: "Artist Meet & Greet", desc: "Post-auction networking and exclusive meet-and-greet with the participating artists and consignors." },
              ].map((item, i) => (
                <div key={i} className="flex gap-4" data-testid={`feature-${i}`}>
                  <div className="mt-0.5 p-2 rounded-md bg-muted flex-shrink-0 h-9 w-9 flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm mb-1">{item.title}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Ticket Pricing */}
            <div className="space-y-4">
              <h3 className="font-semibold text-base">Ticket Pricing</h3>
              <Card data-testid="card-ticket-general">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
                    <div className="flex items-center gap-2">
                      <Ticket className="w-5 h-5 text-muted-foreground" />
                      <span className="font-semibold">General Admission</span>
                    </div>
                    <span className="text-2xl font-bold">$75</span>
                  </div>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li className="flex items-center gap-2"><ChevronRight className="w-3 h-3 flex-shrink-0" /> Wine reception included</li>
                    <li className="flex items-center gap-2"><ChevronRight className="w-3 h-3 flex-shrink-0" /> Bidding paddle included</li>
                    <li className="flex items-center gap-2"><ChevronRight className="w-3 h-3 flex-shrink-0" /> Access to all auction lots</li>
                  </ul>
                </CardContent>
              </Card>
              <Card className="border-primary/30 bg-primary/5" data-testid="card-ticket-vip">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
                    <div className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-muted-foreground" />
                      <span className="font-semibold">VIP</span>
                      <Badge variant="outline" className="text-xs border-primary/30">Premium</Badge>
                    </div>
                    <span className="text-2xl font-bold">$150</span>
                  </div>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li className="flex items-center gap-2"><ChevronRight className="w-3 h-3 flex-shrink-0" /> Premium wine selection</li>
                    <li className="flex items-center gap-2"><ChevronRight className="w-3 h-3 flex-shrink-0" /> Reserved seating</li>
                    <li className="flex items-center gap-2"><ChevronRight className="w-3 h-3 flex-shrink-0" /> Early preview of all lots</li>
                    <li className="flex items-center gap-2"><ChevronRight className="w-3 h-3 flex-shrink-0" /> Priority bidding access</li>
                  </ul>
                </CardContent>
              </Card>
              <Card data-testid="card-ticket-consignor">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-2">
                      <Star className="w-5 h-5 text-muted-foreground" />
                      <span className="font-semibold">Artist / Consignor</span>
                    </div>
                    <span className="text-2xl font-bold text-muted-foreground">Free</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* How We Populate Each Event */}
        <section>
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold mb-2">How We Build Each Event</h2>
            <p className="text-muted-foreground">A four-phase system driven by AI outreach and artist networks</p>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {phases.map((phase, i) => (
              <Card key={i} className="hover-elevate" data-testid={`card-phase-${i + 1}`}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-md bg-muted flex-shrink-0 h-10 w-10 flex items-center justify-center">
                      <phase.icon className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted-foreground mb-1">{phase.weeks}</p>
                      <p className="font-semibold mb-2">Phase {i + 1}: {phase.title}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-3">{phase.desc}</p>
                      <Badge variant="outline" className="text-xs border-foreground/20 text-muted-foreground">
                        <Target className="w-3 h-3 mr-1" />
                        {phase.target}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <Card className="mt-5 bg-muted/30">
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Rolling Schedule:</span>{" "}
                Since events are one month apart, Phase 1 outreach for the next city begins the same week the current event happens. By Event 2, the team is managing three cities simultaneously at different phases.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Attendance Goals */}
        <section>
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold mb-2">Attendance Goals Per Event</h2>
            <p className="text-muted-foreground">Targets for bidder participation and platform growth</p>
          </div>
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/30">
                      <th className="text-left px-5 py-3 font-semibold text-foreground">Metric</th>
                      <th className="text-right px-5 py-3 font-semibold text-foreground">Target</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendanceGoals.map((row, i) => (
                      <tr key={i} className="border-b border-border/50 last:border-0" data-testid={`row-attendance-${i}`}>
                        <td className="px-5 py-3 text-muted-foreground">{row.metric}</td>
                        <td className="px-5 py-3 text-right font-medium">{row.target}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Revenue Projections */}
        <section>
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold mb-2">Revenue Projections</h2>
            <p className="text-muted-foreground">Per-event financials and full-series totals</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Per Event */}
            <div>
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-muted-foreground" />
                Per Event Revenue
              </h3>
              <Card>
                <CardContent className="p-0">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border bg-muted/30">
                        <th className="text-left px-5 py-3 font-semibold">Revenue Stream</th>
                        <th className="text-left px-5 py-3 font-semibold text-muted-foreground">Calculation</th>
                        <th className="text-right px-5 py-3 font-semibold">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {revenueItems.map((row, i) => (
                        <tr key={i} className="border-b border-border/50" data-testid={`row-revenue-${i}`}>
                          <td className="px-5 py-3">{row.label}</td>
                          <td className="px-5 py-3 text-muted-foreground text-xs">{row.calc}</td>
                          <td className="px-5 py-3 text-right font-medium">{row.value}</td>
                        </tr>
                      ))}
                      <tr className="bg-muted/30">
                        <td className="px-5 py-3 font-semibold" colSpan={2}>Total Revenue per Event</td>
                        <td className="px-5 py-3 text-right font-bold text-lg">$156,250</td>
                      </tr>
                    </tbody>
                  </table>
                </CardContent>
              </Card>
              <Card className="mt-3 bg-muted/20">
                <CardContent className="p-4">
                  <p className="text-xs text-muted-foreground mb-1 font-medium">Estimated Costs per Event</p>
                  <p className="text-sm text-muted-foreground">Venue $8–15K · Wine &amp; Catering $5–8K · Auctioneer &amp; Staff $3–5K · Marketing $3–5K · Travel (Vietnam) $5–10K · Insurance &amp; Permits $2–3K</p>
                  <Separator className="my-3" />
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold">Net Revenue per Event</span>
                    <span className="font-bold">$110,000–$130,000</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Full Series */}
            <div>
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-muted-foreground" />
                Full Series (4 Events)
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {seriesMetrics.map((m, i) => (
                  <Card key={i} className={i === seriesMetrics.length - 1 ? "col-span-2" : ""} data-testid={`card-series-metric-${i}`}>
                    <CardContent className="p-4">
                      <p className="text-xs text-muted-foreground mb-1">{m.label}</p>
                      <p className="text-xl font-bold">{m.value}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Success KPIs */}
        <section>
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold mb-2">Success Metrics</h2>
            <p className="text-muted-foreground">How we measure a successful event</p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {kpis.map((kpi, i) => (
              <Card key={i} className="hover-elevate" data-testid={`card-kpi-${i}`}>
                <CardContent className="p-5 flex gap-4 items-start">
                  <div className="p-2 rounded-md bg-muted flex-shrink-0 h-9 w-9 flex items-center justify-center">
                    <kpi.icon className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">{kpi.label}</p>
                    <p className="font-bold text-base">{kpi.target}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Strategic Value */}
        <section>
          <Card className="bg-muted/20">
            <CardContent className="p-8">
              <h2 className="text-xl font-bold mb-4">Strategic Value Beyond Revenue</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  "Builds the Metti Art member base with 1,200–2,000+ new registered users across all four events.",
                  "Creates 160–240 AI-authenticated lots of inventory on the platform with provenance records.",
                  "Establishes Metti Art's presence in both US and Southeast Asian luxury markets ahead of Series B expansion.",
                  "Generates real-world content and case studies for the white paper and investor presentations.",
                  "The Vietnam events directly position us for the Series B geographic expansion outlined in our roadmap.",
                  "Demonstrates the auction-first revenue model to token holders with real results before Year 1 projections begin.",
                ].map((point, i) => (
                  <div key={i} className="flex gap-3" data-testid={`strategic-point-${i}`}>
                    <ChevronRight className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-muted-foreground leading-relaxed">{point}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* CTA */}
        <section className="text-center py-6">
          <h2 className="text-2xl font-bold mb-3">Join the Metti Art Community</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Register on the Metti Art platform to receive early access to auction lots, pre-bidding opportunities, and event ticket announcements.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/auth">
              <Button size="lg" data-testid="button-register-now">
                Register Now
              </Button>
            </Link>
            <Link href="/auctions">
              <Button variant="outline" size="lg" data-testid="button-view-auctions">
                View Upcoming Auctions
              </Button>
            </Link>
            <Link href="/white-paper">
              <Button variant="ghost" size="lg" data-testid="button-read-whitepaper">
                Read White Paper
              </Button>
            </Link>
          </div>
        </section>

      </div>

      {/* Footer */}
      <div className="border-t border-border/50 mt-8">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 Metti Art. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Revenue projections are estimates. Actual results may vary. See White Paper for full risk disclosures.
          </p>
        </div>
      </div>
    </div>
  );
}
