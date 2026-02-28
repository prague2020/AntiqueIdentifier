import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Wine,
  Users,
  Gavel,
  TrendingUp,
  ChevronRight,
  Sparkles,
  Award,
  Building2,
  Percent,
  PieChart,
  Globe,
  Megaphone,
  Star,
  DollarSign,
  RefreshCw,
  ShieldCheck,
  Ticket,
} from "lucide-react";

const events = [
  {
    id: 1,
    city: "Los Angeles, CA",
    date: "Saturday, April 18, 2026",
    venue: "Arts District Gallery / Loft Space",
    flag: "🇺🇸",
    border: "border-rose-500/30",
    dot: "bg-rose-400",
  },
  {
    id: 2,
    city: "San Francisco, CA",
    date: "Saturday, May 16, 2026",
    venue: "SoMa Gallery / Nob Hill Venue",
    flag: "🇺🇸",
    border: "border-amber-500/30",
    dot: "bg-amber-400",
  },
  {
    id: 3,
    city: "Ho Chi Minh City, Vietnam",
    date: "Saturday, June 13, 2026",
    venue: "District 1 Art Space / Rooftop Venue",
    flag: "🇻🇳",
    border: "border-emerald-500/30",
    dot: "bg-emerald-400",
  },
  {
    id: 4,
    city: "Hanoi, Vietnam",
    date: "Saturday, July 11, 2026",
    venue: "Old Quarter / French Quarter Gallery",
    flag: "🇻🇳",
    border: "border-violet-500/30",
    dot: "bg-violet-400",
  },
];

const fractionalSteps = [
  {
    number: "01",
    title: "Your Work is Authenticated",
    desc: "Metti AI produces a verifiable certificate of authenticity for each piece, displayed at auction on screen. This alone adds credibility that drives prices up.",
    icon: ShieldCheck,
  },
  {
    number: "02",
    title: "Shares Are Offered In-Room & Online",
    desc: "A single painting can be sold in fractions — 100 shares at $170 each is more accessible than one buyer paying $17,000. More buyers competing means higher final prices.",
    icon: PieChart,
  },
  {
    number: "03",
    title: "Online Bidders Join Live",
    desc: "Pre-bidding opens one week before each event. In-person and online bidders compete simultaneously on the Metti platform. The result: a global auction room, not just a local one.",
    icon: Globe,
  },
  {
    number: "04",
    title: "Your Work Goes to a Museum Partner",
    desc: "After purchase, the work is placed in a partner museum or curated exhibition space. Physical placement builds provenance, generates press, and accelerates the artist's market value.",
    icon: Building2,
  },
  {
    number: "05",
    title: "The Asset Matures & Is Resold",
    desc: "When the work appreciates — guided by Metti's artist promotion program — it is resold at a premium. Proceeds are distributed to fractional holders. Metti shares museum exhibition profits with holders quarterly.",
    icon: TrendingUp,
  },
  {
    number: "06",
    title: "You Are Promoted. Your Value Grows.",
    desc: "Metti actively promotes every artist in the collection through media partnerships, social campaigns, and collector outreach. We only succeed when your work increases in value — so we make sure it does.",
    icon: Megaphone,
  },
];

const priceComparison = [
  {
    scenario: "Traditional Gallery Sale",
    price: "$10,000",
    note: "One buyer. One price. Take it or leave it.",
    highlight: false,
  },
  {
    scenario: "Traditional Auction House",
    price: "$11,500",
    note: "Competitive but high fees (20–25%). Net to artist: ~$9,000.",
    highlight: false,
  },
  {
    scenario: "Metti Fractional Auction",
    price: "$12,000+",
    note: "More buyers, global reach, AI-authenticated credibility. Metti keeps 13%. Net to artist: ~$10,400.",
    highlight: true,
  },
];

const museumBenefits = [
  {
    icon: Award,
    title: "Provenance & Exhibition Record",
    desc: "A museum display credit on your work's official record adds long-term auction value that persists for decades.",
  },
  {
    icon: Globe,
    title: "International Visibility",
    desc: "Our partner venues in LA, SF, HCMC, and Hanoi attract collectors, press, and curators from across the world.",
  },
  {
    icon: DollarSign,
    title: "Profit Sharing for Holders",
    desc: "Museum exhibition income — from admission, licensing, and events — is distributed quarterly to fractional share holders.",
  },
  {
    icon: RefreshCw,
    title: "Future Resale at a Premium",
    desc: "When the work is resold, holders receive a share of the appreciation. The longer it matures, the greater the gain.",
  },
];

const promotionActivities = [
  "Social media campaign to artist's existing following + Metti's collector network",
  "Press outreach to art publications, lifestyle media, and auction market trackers",
  "Featured placement on Metti Art marketplace with 'Museum Collection' badge",
  "Inclusion in Metti investor and white paper materials as a case study",
  "Artist profile page on Metti with authentication history and exhibition record",
  "Targeted ads to luxury buyers and art collectors in each event city",
];

const ticketTiers = [
  {
    name: "General Admission",
    price: "$75",
    icon: Ticket,
    perks: ["Wine reception", "Bidding paddle", "Full auction access", "Artist meet & greet"],
    highlight: false,
  },
  {
    name: "VIP",
    price: "$150",
    icon: Award,
    perks: ["Premium wine selection", "Reserved seating", "Early lot preview", "Priority bidding", "Private artist introduction"],
    highlight: true,
  },
  {
    name: "Artist / Consignor",
    price: "Free",
    icon: Star,
    perks: ["Complimentary entry", "Catalog placement", "Platform profile setup", "Dedicated promotion kit"],
    highlight: false,
  },
];

export default function EventsPage() {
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
          <span className="text-sm text-white/40">Metti Art — Artist Events 2026</span>
        </div>
      </div>

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 15% 40%, rgba(124,58,237,0.25) 0%, transparent 55%), radial-gradient(ellipse at 85% 20%, rgba(190,24,93,0.2) 0%, transparent 55%), radial-gradient(ellipse at 50% 90%, rgba(5,150,105,0.15) 0%, transparent 60%)",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-6 pt-20 pb-24 text-center">
          <Badge className="mb-6 bg-white/10 text-white/80 border-white/20 text-sm px-4 py-1" data-testid="badge-series">
            2026 Event Series — Open to Artists Now
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight" data-testid="text-hero-title">
            METTI ART
          </h1>
          <h2 className="text-2xl md:text-3xl font-light text-white/60 mb-5">
            Fractional Art Auction Event Series
          </h2>
          <p className="text-lg text-white/50 italic mb-10">
            "The Metti Collection" — Live Auction &amp; Wine Experience across four cities
          </p>
          <p className="max-w-2xl mx-auto text-white/70 text-base leading-relaxed mb-12">
            Metti Art is redefining how artists sell. We combine live event auctions with fractional online bidding, AI authentication, museum placement, and active artist promotion — so your work sells for more, reaches more buyers, and continues to generate income long after the hammer falls.
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            {[
              { value: "$1M", label: "GMV Target / Event" },
              { value: "13%", label: "Metti Commission" },
              { value: "20%+", label: "Price Premium vs. Traditional" },
              { value: "4", label: "Cities in 2026" },
            ].map((stat, i) => (
              <div key={i} data-testid={`stat-${i}`}>
                <p className="text-3xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-white/40 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-20 space-y-24">

        {/* Event Schedule */}
        <section>
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold mb-2" data-testid="text-schedule-heading">2026 Event Schedule</h2>
            <p className="text-white/50">Four cities. Four live auction evenings. One growing collection.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {events.map((event) => (
              <div
                key={event.id}
                className={`rounded-md border ${event.border} bg-white/5 p-5 hover-elevate`}
                data-testid={`card-event-${event.id}`}
              >
                <div className="flex items-start justify-between gap-3 flex-wrap mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xl" aria-hidden="true">{event.flag}</span>
                    <div>
                      <p className="font-semibold text-white">{event.city}</p>
                    </div>
                  </div>
                  <Badge className="bg-white/10 text-white/60 border-white/20 text-xs">
                    Event {event.id}
                  </Badge>
                </div>
                <div className="space-y-1.5 text-sm text-white/50">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>{event.venue}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Why Fractional */}
        <section>
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-white/10 text-white/60 border-white/20">The Metti Model</Badge>
            <h2 className="text-3xl font-bold mb-4" data-testid="text-fractional-heading">
              Why Fractional Sells Your Work for More
            </h2>
            <p className="text-white/50 max-w-2xl mx-auto leading-relaxed">
              Traditional art sales rely on finding a single buyer willing to pay a single price. Fractional ownership opens your work to hundreds of buyers competing simultaneously — in the room and online worldwide. More competition means higher final prices.
            </p>
          </div>

          {/* Price comparison */}
          <div className="grid md:grid-cols-3 gap-4 mb-16">
            {priceComparison.map((item, i) => (
              <div
                key={i}
                className={`rounded-md border p-6 ${item.highlight ? "border-white/30 bg-white/10" : "border-white/10 bg-white/5"}`}
                data-testid={`card-price-${i}`}
              >
                {item.highlight && (
                  <Badge className="mb-3 bg-white/20 text-white border-white/30 text-xs">Best Outcome</Badge>
                )}
                <p className={`text-sm mb-2 ${item.highlight ? "text-white/70" : "text-white/40"}`}>{item.scenario}</p>
                <p className={`text-4xl font-bold mb-3 ${item.highlight ? "text-white" : "text-white/50"}`}>{item.price}</p>
                <p className={`text-xs leading-relaxed ${item.highlight ? "text-white/60" : "text-white/30"}`}>{item.note}</p>
              </div>
            ))}
          </div>

          <div className="rounded-md border border-white/10 bg-white/5 p-6 mb-16">
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <div className="p-2 rounded-md bg-white/10">
                <Percent className="w-5 h-5 text-white/60" />
              </div>
              <div>
                <p className="font-semibold text-white">The Math That Matters</p>
                <p className="text-sm text-white/50">Metti charges 13%. Your work sells for 20%+ more. You net more than in any traditional channel.</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-3 gap-4 text-center mt-6">
              {[
                { label: "Traditional Gallery", net: "~90%", note: "of a lower sale price" },
                { label: "Auction House", net: "~75–80%", note: "of a moderate price (20–25% house fees)" },
                { label: "Metti Fractional", net: "87% of a higher price", note: "13% commission, 20%+ better price = more money in your pocket" },
              ].map((col, i) => (
                <div key={i} className={`p-4 rounded-md ${i === 2 ? "border border-white/20 bg-white/10" : "border border-white/10"}`} data-testid={`col-math-${i}`}>
                  <p className="text-xs text-white/40 mb-1">{col.label}</p>
                  <p className={`text-xl font-bold mb-1 ${i === 2 ? "text-white" : "text-white/40"}`}>{col.net}</p>
                  <p className="text-xs text-white/30">{col.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* How fractional works step by step */}
          <div className="space-y-5">
            {fractionalSteps.map((step, i) => (
              <div
                key={i}
                className="flex gap-5 rounded-md border border-white/10 bg-white/5 p-6"
                data-testid={`step-fractional-${i}`}
              >
                <div className="flex-shrink-0">
                  <span className="text-3xl font-bold text-white/10 leading-none">{step.number}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-1.5 rounded-md bg-white/10 flex-shrink-0">
                      <step.icon className="w-4 h-4 text-white/60" />
                    </div>
                    <p className="font-semibold text-white">{step.title}</p>
                  </div>
                  <p className="text-sm text-white/50 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Museum Strategy */}
        <section>
          <div className="text-center mb-10">
            <Badge className="mb-4 bg-white/10 text-white/60 border-white/20">After the Auction</Badge>
            <h2 className="text-3xl font-bold mb-4" data-testid="text-museum-heading">
              Museum Placement & Long-Term Value
            </h2>
            <p className="text-white/50 max-w-2xl mx-auto leading-relaxed">
              Sold works don't disappear into a private home. Metti places each piece in a partner museum or curated exhibition space. This builds your reputation, generates income for holders, and sets up a future resale at a significantly higher price.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-10">
            {museumBenefits.map((item, i) => (
              <div
                key={i}
                className="flex gap-4 rounded-md border border-white/10 bg-white/5 p-5"
                data-testid={`card-museum-${i}`}
              >
                <div className="p-2 rounded-md bg-white/10 flex-shrink-0 h-9 w-9 flex items-center justify-center">
                  <item.icon className="w-4 h-4 text-white/60" />
                </div>
                <div>
                  <p className="font-semibold text-white text-sm mb-1">{item.title}</p>
                  <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Revenue flow */}
          <div className="rounded-md border border-white/20 bg-white/5 p-8">
            <h3 className="font-semibold text-white mb-6 text-center">How the Money Flows After Purchase</h3>
            <div className="flex flex-wrap items-center justify-center gap-3 text-center">
              {[
                { label: "Auction Sale", sub: "Fractional shares sold" },
                { label: "Museum Placement", sub: "Work displayed, provenance built" },
                { label: "Exhibition Income", sub: "Shared with holders quarterly" },
                { label: "Future Resale", sub: "Appreciation shared with holders" },
              ].map((step, i, arr) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="rounded-md border border-white/20 bg-white/10 px-4 py-3 min-w-[130px]" data-testid={`flow-step-${i}`}>
                    <p className="text-sm font-semibold text-white mb-1">{step.label}</p>
                    <p className="text-xs text-white/40">{step.sub}</p>
                  </div>
                  {i < arr.length - 1 && (
                    <ChevronRight className="w-4 h-4 text-white/30 flex-shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Artist Promotion */}
        <section>
          <div className="text-center mb-10">
            <Badge className="mb-4 bg-white/10 text-white/60 border-white/20">Artist Promotion</Badge>
            <h2 className="text-3xl font-bold mb-4" data-testid="text-promotion-heading">
              We Pick You. We Promote You. We Make Sure You Grow.
            </h2>
            <p className="text-white/50 max-w-2xl mx-auto leading-relaxed">
              Metti doesn't list any work that comes through the door. We select artists whose work we believe will appreciate in value — and then we actively make that happen. Our business model only works if your value grows, so we have every incentive to promote you aggressively.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 mb-8">
            {promotionActivities.map((activity, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-md border border-white/10 bg-white/5 p-4"
                data-testid={`promo-activity-${i}`}
              >
                <ChevronRight className="w-4 h-4 text-white/40 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-white/60 leading-relaxed">{activity}</p>
              </div>
            ))}
          </div>

          <div className="rounded-md border border-white/20 bg-white/5 p-6">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <div className="p-2 rounded-md bg-white/10">
                <Sparkles className="w-4 h-4 text-white/60" />
              </div>
              <p className="font-semibold text-white">Artist Selection Criteria</p>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { label: "Audience Reach", desc: "Strong social following or gallery presence that can drive event ticket sales and bidder participation." },
                { label: "Growth Trajectory", desc: "Emerging or mid-career artists in categories where collector demand is rising — not saturated." },
                { label: "Authentication Clarity", desc: "Works that can be cleanly authenticated by our AI system for maximum buyer confidence and price reliability." },
              ].map((crit, i) => (
                <div key={i} className="rounded-md border border-white/10 p-4" data-testid={`criteria-${i}`}>
                  <p className="text-sm font-semibold text-white mb-2">{crit.label}</p>
                  <p className="text-xs text-white/40 leading-relaxed">{crit.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ticket Tiers */}
        <section>
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold mb-2">Attend an Event</h2>
            <p className="text-white/50">Each evening includes a curated wine reception, professional live auctioneer, and artist meet & greet</p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {ticketTiers.map((tier, i) => (
              <div
                key={i}
                className={`rounded-md border p-6 ${tier.highlight ? "border-white/30 bg-white/10" : "border-white/10 bg-white/5"}`}
                data-testid={`card-ticket-${i}`}
              >
                {tier.highlight && (
                  <Badge className="mb-3 bg-white/20 text-white border-white/30 text-xs">Most Popular</Badge>
                )}
                <div className="flex items-center gap-3 mb-1">
                  <div className="p-1.5 rounded-md bg-white/10">
                    <tier.icon className="w-4 h-4 text-white/60" />
                  </div>
                  <p className="font-semibold text-white">{tier.name}</p>
                </div>
                <p className="text-3xl font-bold text-white mb-4">{tier.price}</p>
                <ul className="space-y-2">
                  {tier.perks.map((perk, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-white/50">
                      <ChevronRight className="w-3 h-3 text-white/30 flex-shrink-0" />
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Summary table */}
        <section>
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold mb-2">Revenue Per Event</h2>
            <p className="text-white/50">Base case projections — $1,000,000 GMV target per event</p>
          </div>
          <div className="rounded-md border border-white/10 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  <th className="text-left px-5 py-3 text-white/60 font-medium">Revenue Stream</th>
                  <th className="text-left px-5 py-3 text-white/60 font-medium hidden sm:table-cell">Calculation</th>
                  <th className="text-right px-5 py-3 text-white/60 font-medium">Amount</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { label: "Auction Commission", calc: "$1,000,000 GMV × 13%", value: "$130,000" },
                  { label: "General Admission Tickets", calc: "200 × $75", value: "$15,000" },
                  { label: "VIP Tickets", calc: "75 × $150", value: "$11,250" },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-white/10" data-testid={`row-revenue-${i}`}>
                    <td className="px-5 py-3 text-white/70">{row.label}</td>
                    <td className="px-5 py-3 text-white/30 text-xs hidden sm:table-cell">{row.calc}</td>
                    <td className="px-5 py-3 text-right font-medium text-white">{row.value}</td>
                  </tr>
                ))}
                <tr className="bg-white/5">
                  <td className="px-5 py-3 font-semibold text-white" colSpan={2}>Total Revenue per Event</td>
                  <td className="px-5 py-3 text-right font-bold text-xl text-white">$156,250</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-4 rounded-md border border-white/10 bg-white/5 p-4 text-sm text-white/40">
            <span className="text-white/60 font-medium">Net per event:</span> $110,000–$130,000 after venue, wine, auctioneer, marketing, and logistics costs. Full series net: <span className="text-white/60 font-medium">$445,000–$505,000</span>.
          </div>
        </section>

        {/* CTA */}
        <section className="text-center">
          <div className="rounded-md border border-white/10 bg-white/5 p-12">
            <h2 className="text-3xl font-bold mb-4">Apply to Join the Collection</h2>
            <p className="text-white/50 mb-8 max-w-xl mx-auto leading-relaxed">
              We are actively recruiting artists for all four 2026 events. Consignors attend free, receive full promotion support, and have their work placed in partner venues after the auction.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/auth">
                <Button size="lg" data-testid="button-apply-now">
                  Apply as an Artist
                </Button>
              </Link>
              <Link href="/auctions">
                <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10" data-testid="button-view-auctions">
                  View Upcoming Auctions
                </Button>
              </Link>
              <Link href="/white-paper">
                <Button variant="ghost" size="lg" className="text-white/50 hover:text-white" data-testid="button-whitepaper">
                  Read the White Paper
                </Button>
              </Link>
            </div>
          </div>
        </section>

      </div>

      {/* Footer */}
      <div className="border-t border-white/10 mt-8">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-white/30">© 2026 Metti Art. All rights reserved.</p>
          <p className="text-xs text-white/20">Projections are estimates. Results may vary. See White Paper for full risk disclosures.</p>
        </div>
      </div>

    </div>
  );
}
