import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Calendar, Mail, Users, ArrowRight, Target, CheckCircle2,
  MapPin, Phone, MessageSquare, Star, ChevronRight, Megaphone,
  ClipboardList, TrendingUp, DollarSign, Clock, AlertCircle,
  Wine, Gavel, Globe, ExternalLink, ArrowLeft, FileDown, Link2,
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

type ArtistEntry = {
  name: string;
  type: string;
  via: string;
  phone?: string;
  email?: string;
  website?: string;
  approach: string;
};

const ARTIST_TARGETS: { city: string; note?: string; artists: ArtistEntry[] }[] = [
  {
    city: "Orange County",
    note: "Primary event. Start here. These are real artists, galleries, and contacts — all publicly listed.",
    artists: [
      {
        name: "Wyland",
        type: "Marine / Ocean Life Painting",
        via: "Wyland Galleries — Gallery Director: Damon Clark",
        phone: "(949) 376-8000",
        email: "gallerydirector@wyland.com",
        website: "https://www.wyland.com",
        approach: "Wyland is one of the most recognised ocean artists in the world — 100+ Whaling Walls globally. Contact Damon Clark directly. Lead with the museum placement angle and global collector reach.",
      },
      {
        name: "Diane Romanello",
        type: "Romantic Landscape / Figurative Painting",
        via: "Direct — artist website",
        website: "https://www.dianeromanello.com",
        approach: "Romantic, European-style landscapes with strong collector following. Contact through her website. Angle: fractional model gets her work in front of international buyers at a higher net than gallery.",
      },
      {
        name: "Giorgio Dimichina",
        type: "Figurative / Italian Contemporary",
        via: "Artist Eye Gallery, Laguna Beach",
        phone: "(949) 497-5898",
        email: "ArtistEyeGalleryLaguna@gmail.com",
        website: "https://www.artisteyegallerylaguna.com",
        approach: "Italian-born figurative painter represented at Artist Eye Gallery. Contact the gallery first — they handle artist introductions. Ask to speak with whoever manages artist consignments.",
      },
      {
        name: "Yari Dejbakhsh",
        type: "Architectural / Landscape Painting",
        via: "Artist Eye Gallery, Laguna Beach",
        phone: "(949) 497-5898",
        email: "ArtistEyeGalleryLaguna@gmail.com",
        website: "https://www.artisteyegallerylaguna.com",
        approach: "Strong architectural detail work, gallery-priced mid-range. Same approach as Dimichina — go through Artist Eye Gallery.",
      },
      {
        name: "Carolyn Johnson",
        type: "Coastal Aerial Painting",
        via: "Artist Eye Gallery, Laguna Beach",
        phone: "(949) 497-5898",
        email: "ArtistEyeGalleryLaguna@gmail.com",
        website: "https://www.artisteyegallerylaguna.com",
        approach: "Distinctive coastal aerial perspective work — strong OC collector fit. Contact through Artist Eye Gallery.",
      },
      {
        name: "Ernie Jones",
        type: "Figurative / Narrative Painting",
        via: "Artist Eye Gallery, Laguna Beach",
        phone: "(949) 497-5898",
        email: "ArtistEyeGalleryLaguna@gmail.com",
        website: "https://www.artisteyegallerylaguna.com",
        approach: "Gallery-represented figurative painter. Approach through Artist Eye Gallery. Ask about their availability for events.",
      },
      {
        name: "Jill Maytorena",
        type: "Figurative / Portrait",
        via: "Artist Eye Gallery, Laguna Beach",
        phone: "(949) 497-5898",
        email: "ArtistEyeGalleryLaguna@gmail.com",
        website: "https://www.artisteyegallerylaguna.com",
        approach: "Portrait-focused figurative work. Gallery represented. Contact Artist Eye Gallery for introduction.",
      },
      {
        name: "Detra Francis",
        type: "Figurative / Sports Art",
        via: "Artist Eye Gallery, Laguna Beach",
        phone: "(949) 497-5898",
        email: "ArtistEyeGalleryLaguna@gmail.com",
        website: "https://www.artisteyegallerylaguna.com",
        approach: "Unique niche — sports-themed figurative work with OC collector audience. Contact through Artist Eye Gallery.",
      },
      {
        name: "Mark Kostabi",
        type: "Contemporary / Pop / Figurative",
        via: "Martin Lawrence Galleries — Costa Mesa (OC)",
        website: "https://martinlawrence.com/collections/mark-kostabi",
        approach: "California-born (Whittier, CA), internationally collected. Often compared to Warhol in terms of market positioning. Contact Martin Lawrence Gallery in Costa Mesa. Known to be approachable for events.",
      },
      {
        name: "Robert Deyber",
        type: "Surrealist Narrative Painting",
        via: "Martin Lawrence Galleries — Costa Mesa (OC)",
        website: "https://martinlawrence.com/pages/robert-deyber",
        approach: "Highly distinctive surrealist work with strong collector base. Contact through Martin Lawrence Gallery Costa Mesa.",
      },
      {
        name: "Geoff Allen",
        type: "Plein Air Watercolour",
        via: "LPAPA (Laguna Plein Air Painters Association)",
        phone: "(949) 376-3635",
        email: "gallery@lpapa.org",
        website: "https://www.geoffallenart.com",
        approach: "2025 LPAPA Invitational artist based in Encinitas, CA. Contact directly through his website or through LPAPA. Plein air work is highly collectible — strong museum placement angle.",
      },
      {
        name: "LPAPA Gallery Artists (multiple)",
        type: "Plein Air / Landscape / Watercolour",
        via: "LPAPA Gallery, 414 N. Coast Hwy, Laguna Beach",
        phone: "(949) 376-3635",
        email: "gallery@lpapa.org",
        website: "https://lpapa.org",
        approach: "LPAPA represents 30+ invited plein air painters from California and beyond. Call the gallery directly — they can introduce you to multiple artists at once. Best single call you can make for volume.",
      },
      {
        name: "Marie Lavallee",
        type: "Figurative / Contemporary",
        via: "Artist Eye Gallery, Laguna Beach",
        phone: "(949) 497-5898",
        email: "ArtistEyeGalleryLaguna@gmail.com",
        website: "https://www.artisteyegallerylaguna.com",
        approach: "Canadian-born figurative painter with strong OC gallery presence. Contact through Artist Eye Gallery.",
      },
      {
        name: "Kara Young A Lee",
        type: "Landscape / Botanical Painting",
        via: "Artist Eye Gallery, Laguna Beach",
        phone: "(949) 497-5898",
        email: "ArtistEyeGalleryLaguna@gmail.com",
        website: "https://www.artisteyegallerylaguna.com",
        approach: "Landscape and botanical work — growing collector following. Contact through Artist Eye Gallery.",
      },
      {
        name: "Audrey Kawasaki",
        type: "Manga-Influenced Fine Art / Painting on Wood",
        via: "Direct — artist website",
        website: "https://www.audreykawasaki.com",
        approach: "Los Angeles-based Japanese-American painter known for ethereal, manga-influenced figures painted directly on wood panels. Extremely collectible — pieces sell out in hours. Reach out through her website contact form. Angle: the fractional model is perfect for her work given the price range and collector demand.",
      },
      {
        name: "James Jean",
        type: "Fine Art / Illustration / Painting",
        via: "Direct — artist website",
        website: "https://www.jamesjean.com",
        approach: "Taiwanese-American painter and illustrator based in Los Angeles. Former Fables cover artist turned fine art painter — museum-level work with a massive following across art and pop culture collectors. High-end but worth the ask. Contact through his website. Lead with museum placement and the international reach of the auction.",
      },
      {
        name: "Camilla d'Errico",
        type: "Manga-Pop Fine Art / Lowbrow",
        via: "Direct — artist website",
        website: "https://www.camilladerrico.com",
        approach: "Canada-based manga-influenced fine art painter with a strong US collector base. Known for whimsical surrealist figures with anime aesthetics. Very approachable — active on social media and open to collaborations. Contact through her website or DM on Instagram.",
      },
      {
        name: "Copro Gallery Artists (multiple)",
        type: "Lowbrow / Pop Surrealism / Niche",
        via: "Copro Gallery, Bergamot Station, Santa Monica",
        phone: "(310) 829-2156",
        email: "coprogallery@gmail.com",
        website: "https://www.coprogallery.com",
        approach: "Copro Gallery in Santa Monica is one of the top lowbrow and pop surrealism galleries on the West Coast. One call can introduce you to 10–20 niche artists — fantasy, sci-fi, anime-adjacent, dark surrealism. Strong overlap with the collector base you want to attract at the OC event.",
      },
      {
        name: "Aaron Jasinski",
        type: "Pop Surrealism / Video Game / Retro",
        via: "Direct — artist website",
        website: "https://www.aaronjasinski.com",
        approach: "Seattle-based pop surrealist known for video game-themed and retro pop culture paintings. Strong crossover appeal between art collectors and gaming/anime culture. Contact through his website. The OC market has a large tech/gaming community that would respond well to his work.",
      },
      {
        name: "Gallery 1988 Artists (multiple)",
        type: "Pop Culture Fine Art / Niche",
        via: "Gallery 1988, Los Angeles",
        website: "https://www.gallery1988.com",
        approach: "LA gallery specialising in pop culture-inspired fine art — film, gaming, anime, and nostalgia-driven work. Represents dozens of niche artists who would be a strong fit for OC. Contact the gallery directly about featuring their artists in the auction. One conversation opens a large roster.",
      },

      // ── Comic Book / Illustration Fine Art ──────────────────────────────────
      {
        name: "J. Scott Campbell",
        type: "Comic Book Art / Fine Art Editions",
        via: "Direct — artist website",
        website: "https://www.jscottcampbell.com",
        approach: "San Diego-based comic artist behind Danger Girl and hundreds of collector covers for Marvel and DC. Regularly does gallery shows and signed fine art editions — has an existing collector base that treats his work exactly like gallery art. Very approachable. DM through his website or Instagram. Lead with the prestige angle: an authenticated print in a curated auction carries more cachet than a con table signing.",
      },
      {
        name: "Marc Silvestri",
        type: "Comic Book Fine Art / Illustration",
        via: "Top Cow Productions, Agoura Hills, CA",
        website: "https://www.topcow.com",
        approach: "Image Comics co-founder and creator of Witchblade, based in Agoura Hills (30 mins from OC). Co-founded Top Cow Productions. His original artwork and fine art prints are sold at auction and through galleries. Contact through Top Cow — ask to speak to someone about artist representation for an event. The SoCal angle is strong: he's local.",
      },
      {
        name: "Greg 'Craola' Simkins",
        type: "Pop Surrealism / Lowbrow Painting",
        via: "Direct — artist website",
        website: "https://www.gregsimkins.com",
        approach: "Based in Torrance, CA — right in the heart of SoCal. One of the most beloved pop surrealists working today, known for lush fantasy narratives in oil paint. Extremely approachable and community-oriented. Sells out shows regularly. Contact through his website or Instagram. Strong overlap with anime, fantasy, and lowbrow collector markets.",
      },
      {
        name: "Robert Williams",
        type: "Lowbrow / Hot Rod Art / Figurative",
        via: "Direct — artist website",
        website: "https://www.robertwilliamsart.com",
        approach: "Based in Woodland Hills, CA. The founding father of lowbrow art — Juxtapoz magazine founder, Zap Comix contributor, and a 40-year career that created the entire genre now selling at major auction houses. Legendary status. Contact through his website. Lead with the legitimisation angle: Metti bridges the gap between lowbrow's street credibility and the fine art auction world.",
      },
      {
        name: "Mark Ryden",
        type: "Pop Surrealism / Figurative / Collector Art",
        via: "Kohn Gallery, West Hollywood",
        phone: "(323) 461-3311",
        website: "https://www.kohngallery.com",
        approach: "Pasadena-based painter and the undisputed king of pop surrealism. His work sells at Sotheby's. Represented by Kohn Gallery in West Hollywood — call them directly and describe the event. High-end, but his collector base is exactly the demographic that attends curated auction evenings. Museum placement angle is very strong here.",
      },
      {
        name: "Gary Baseman",
        type: "Character Art / Lowbrow / Illustration Fine Art",
        via: "Direct — artist website",
        website: "https://www.garybaseman.com",
        approach: "Hollywood-based character artist known for Disney's Teacher's Pet, Cranium, and his instantly-recognisable solo fine art work. Active in gallery exhibitions and collector events worldwide. Very communicative on social media. Contact through his website. The OC audience — heavily entertainment industry — knows and loves his work.",
      },
      {
        name: "Shepard Fairey (OBEY Giant)",
        type: "Street Art Fine Art / Screen Print / Mixed Media",
        via: "Subliminal Projects Gallery, Los Angeles",
        phone: "(323) 957-2340",
        website: "https://obeygiant.com",
        approach: "LA-based. Creator of the HOPE poster and the OBEY brand — one of the most recognised artists in the world with a legitimate fine art market. Subliminal Projects in LA is his gallery and studio space. Call them directly. His authenticated fine art editions have strong auction precedent. Lead with authenticity and museum provenance.",
      },

      // ── Sculptors & 3D Artists ───────────────────────────────────────────────
      {
        name: "John Frame",
        type: "Narrative Sculpture / Wood / Tableau",
        via: "Luis De Jesus Los Angeles Gallery",
        phone: "(310) 838-6000",
        website: "https://www.luisdejesus.com",
        approach: "OC-connected sculptor who creates intricate, haunting narrative tableaux using carved wood, found objects, and painted figures. Represented by Luis De Jesus Gallery in LA. Call the gallery — they handle introductions. His work photographs beautifully and is highly collectible. The fractional model is ideal for sculpture given the price points.",
      },
      {
        name: "Peter Alexander",
        type: "Cast Resin Sculpture / California Color",
        via: "Various Small Fires Gallery, Los Angeles",
        phone: "(213) 265-7166",
        website: "https://www.varioussmall.com",
        approach: "LA-based sculptor known for cast resin works that capture California light — luminous, translucent, and instantly distinctive. A Ferus Gallery-era figure still actively showing. Contact through Various Small Fires gallery. Collector demand is high and growing. Museum placement is a natural fit for his light-based work.",
      },
      {
        name: "Charles Ray",
        type: "Contemporary Sculpture / Figurative",
        via: "Regen Projects Gallery, Los Angeles",
        phone: "(310) 276-5424",
        website: "https://regenprojects.com",
        approach: "UCLA-based sculptor represented by Regen Projects — one of the most prestigious galleries in the US. His figurative sculptures are in major museum collections worldwide. High-end and requires a warm introduction, but if you can get a meeting it's transformative for the event's prestige. Ask Regen Projects about event partnerships first.",
      },
      {
        name: "Billy Al Bengston",
        type: "Ceramics / Painting / Mixed Media",
        via: "LA Louver Gallery, Venice, CA",
        phone: "(310) 822-4955",
        website: "https://lalouver.com",
        approach: "Venice, CA-based artist and a founding figure of the LA art scene — part of the original Ferus Gallery group alongside Ed Ruscha and Ed Moses. Known for ceramics, paintings, and mixed media with a distinctly Californian sensibility. Contact through LA Louver. His work is both historically significant and still very saleable.",
      },

      // ── Southern California — Painters (Famous & Semi-Famous) ────────────────
      {
        name: "Laddie John Dill",
        type: "Light / Cement / Mixed Media / Sculpture",
        via: "LA Louver Gallery, Venice, CA",
        phone: "(310) 822-4955",
        website: "https://lalouver.com",
        approach: "Venice, CA-based artist known for large-scale works combining light, cement, and glass. A respected figure in the LA art world with decades of exhibition history. Contact through LA Louver. His work is strong for museum placement — visually commanding and technically distinctive.",
      },
      {
        name: "Joe Goode",
        type: "Pop Art / Painting / Works on Paper",
        via: "L.A. Louver Gallery, Venice, CA",
        phone: "(310) 822-4955",
        website: "https://lalouver.com",
        approach: "Long Beach-born painter and a key figure in the California Pop Art and Light & Space movements. Still actively showing with LA Louver. Historically significant — his 'Teardrop' paintings and staircase works are in major collections. Contact through LA Louver alongside Bengston inquiry — they share the gallery.",
      },
      {
        name: "Lita Albuquerque",
        type: "Land Art / Installation / Painting",
        via: "Kohn Gallery, West Hollywood",
        phone: "(323) 461-3311",
        website: "https://litaalbuquerque.com",
        approach: "Santa Monica-based artist known for large-scale installations using pigment, gold leaf, and earth — most famously her Stellar Axis installation in Antarctica. Represented by Kohn Gallery. Her smaller paintings and works on paper are more accessible and auction well. Lead with the international exhibition angle.",
      },
      {
        name: "Betye Saar",
        type: "Assemblage / Mixed Media / Collage",
        via: "Roberts Projects, Los Angeles",
        website: "https://www.robertsprojectla.com",
        approach: "LA-based assemblage artist and a pivotal figure in American art — her work is in the MoMA, the Smithsonian, and the Met. Major retrospectives globally. High-end, but Roberts Projects handles collector and event inquiries. Lead with the museum placement and provenance story — it's directly aligned with how her work already circulates.",
      },
    ],
  },
  {
    city: "San Francisco",
    note: "Event: June 13, 2026. Begin outreach after OC pipeline is confirmed.",
    artists: [
      {
        name: "Japantown Fine Art / Anime-Influenced Painters",
        type: "Manga / Anime Fine Art / Japanese-Inspired",
        via: "Japantown galleries and Japan Center, SF",
        website: "https://www.japantownsf.com",
        approach: "SF's Japantown is one of the largest Japanese-American cultural hubs in the US. Walk or call the galleries inside Japan Center — they represent artists doing fine art with anime, woodblock, and manga aesthetics. This is a completely untapped angle for auction events.",
      },
      {
        name: "Adobe Books / Mission District Artists",
        type: "Lowbrow / Underground / Zine-Adjacent Fine Art",
        via: "Adobe Books & Arts Cooperative, Mission District",
        website: "https://www.adobebooks.com",
        approach: "The Mission District has a deep underground art scene — artists doing everything from screen printing to oil paintings with a pop culture edge. Adobe Books runs regular artist showcases. Contact them about curating a small group for the June event.",
      },
      {
        name: "CCA (California College of the Arts) Alumni",
        type: "Contemporary / Varied / Digital",
        via: "CCA Alumni Network, Oakland/SF",
        website: "https://www.cca.edu",
        approach: "CCA produces strong mid-career artists across illustration, painting, and digital work. Contact their alumni affairs office for a warm intro to members who are actively showing and selling.",
      },
      {
        name: "Tech-adjacent digital artists moving into physical work",
        type: "Digital / Mixed Media / Generative",
        via: "Direct artist websites + Instagram",
        approach: "SF has a large population of artists who come from tech and are now making physical paintings, prints, and mixed media. Lead with AI authentication — it resonates strongly in the SF tech crowd. Find them on Instagram with tags like #sfartist #digitaltoanalog.",
      },
      {
        name: "Hashimoto Contemporary Artists (multiple)",
        type: "Pop Surrealism / Illustration / Lowbrow",
        via: "Hashimoto Contemporary, 804 Sutter St, SF",
        website: "https://www.hashimotocontemporary.com",
        approach: "One of the premier pop surrealism and new contemporary galleries in SF. Represents artists across anime-adjacent, lowbrow, and illustration-based fine art. One call can introduce you to their entire roster — very relevant for the 'Honoring America's Best Artists' angle applied to niche genres.",
      },
    ],
  },
  {
    city: "Ho Chi Minh City",
    note: "Event: July 11, 2026. Use OC + SF results as proof of concept.",
    artists: [
      { name: "Contemporary Vietnamese painters — international collector base", type: "Painting / Lacquer", via: "Local galleries in District 1", approach: "Museum placement is the strongest angle here. They want international provenance and an exhibition record." },
      { name: "HCMC Fine Arts University — faculty and senior graduates", type: "Varied", via: "University gallery / department head", approach: "Partner with the university gallery for a group outreach session. One call reaches many." },
      { name: "Artists already selling internationally — auction-experienced", type: "Oil / Acrylic", via: "Direct studio + online presence", approach: "Use LA / SF as proof. Show them the model works before asking for commitment." },
    ],
  },
  {
    city: "Hanoi",
    note: "Event: August 8, 2026. Relationship-first approach — no hard selling.",
    artists: [
      { name: "Old Quarter studio artists — established local names", type: "Oil / Watercolour", via: "In-person studio visits", approach: "No cold calls in Hanoi. Visit studios in person. Relationship comes before business." },
      { name: "Silk painting artists with international collector following", type: "Silk / Traditional", via: "Gallery introductions", approach: "Target ones who already sell to Western collectors. The fractional model is intuitive for them." },
      { name: "Hanoi Academy of Fine Arts — represented artists", type: "Varied", via: "Academy institutional contact", approach: "Get an introduction through the academy. Do not approach faculty cold." },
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
          <p className="text-xl md:text-2xl font-light text-white/60 mb-1">
            Honoring America's Best Artists
          </p>
          <p className="text-sm text-white/35 uppercase tracking-wide mb-5">
            Event Project Management · 2026 Series
          </p>
          <p className="max-w-2xl text-white/55 text-base leading-relaxed">
            Four-city fractional art auction series celebrating America's finest artists.
            This page is your operations hub — event schedule, process guide, artist call list, and links to every tool you need.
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
              Real artists and real contacts — all publicly listed. Orange County is fully researched.
              Other cities are partially structured — add names as you confirm them.
            </p>
          </div>

          {ARTIST_TARGETS.map(cityGroup => (
            <div key={cityGroup.city} className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <h3 className="text-xl font-bold">{cityGroup.city}</h3>
                </div>
                {cityGroup.note && (
                  <span className="text-sm text-muted-foreground">{cityGroup.note}</span>
                )}
              </div>
              <div className="space-y-2">
                {cityGroup.artists.map((artist, idx) => (
                  <Card key={idx}>
                    <CardContent className="pt-4 pb-4 space-y-3">
                      {/* Name + type */}
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-bold text-base">{artist.name}</p>
                        <Badge variant="outline" className="text-xs">{artist.type}</Badge>
                      </div>

                      {/* Contact via */}
                      <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                        Contact via: <span className="normal-case font-normal text-foreground">{artist.via}</span>
                      </p>

                      {/* Contact details row */}
                      <div className="flex flex-wrap gap-3">
                        {artist.phone && (
                          <a href={`tel:${artist.phone.replace(/[^0-9]/g, '')}`} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
                            <Phone className="h-3.5 w-3.5 shrink-0" />
                            {artist.phone}
                          </a>
                        )}
                        {artist.email && (
                          <a href={`mailto:${artist.email}`} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
                            <Mail className="h-3.5 w-3.5 shrink-0" />
                            {artist.email}
                          </a>
                        )}
                        {artist.website && (
                          <a href={artist.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
                            <Link2 className="h-3.5 w-3.5 shrink-0" />
                            {artist.website.replace("https://", "").replace("www.", "")}
                          </a>
                        )}
                      </div>

                      {/* Approach */}
                      <div className="rounded-md bg-muted px-3 py-2">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          <span className="font-medium text-foreground">Approach: </span>
                          {artist.approach}
                        </p>
                      </div>

                      {/* Action buttons */}
                      <div className="flex gap-2 flex-wrap">
                        {artist.website && (
                          <a href={artist.website} target="_blank" rel="noopener noreferrer">
                            <Button variant="outline" size="sm" data-testid={`button-website-artist-${idx}-${cityGroup.city}`}>
                              <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                              Website
                            </Button>
                          </a>
                        )}
                        <Link href="/email-outreach">
                          <Button variant="outline" size="sm" data-testid={`button-email-artist-${idx}-${cityGroup.city}`}>
                            <Mail className="h-3.5 w-3.5 mr-1.5" />
                            Compose Email
                          </Button>
                        </Link>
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
