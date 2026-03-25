import logoImage from "@assets/METTI-ART-01.png";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Building2,
  Shield,
  Landmark,
  Mail,
  Globe,
  TrendingUp,
  Users,
  DollarSign,
  Target,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Star,
  Clock,
  Zap,
} from "lucide-react";
import { useState } from "react";

const SECTORS = [
  {
    id: "customs",
    icon: Shield,
    color: "blue",
    label: "Customs & Border Agencies",
    tagline: "Government contracts — slow to close, large in scale",
    contractSize: "$500K – $5M+",
    salesCycle: "12–24 months",
    priority: "Long-Term",
    priorityColor: "secondary",
    pitch: "Port authorities intercept millions of counterfeit shipments annually. AI-powered authentication at point of inspection dramatically reduces manual review time and increases detection accuracy — CBP alone seizes over $2.5B in counterfeit goods yearly.",
    valueProps: [
      "Real-time AI authentication integrated with existing scanning hardware",
      "Reduces reliance on specialist human authenticators at ports",
      "Audit trail and case documentation built in",
      "Scales across all ports nationally with one deployment",
    ],
    approach: "Target brand protection / trade enforcement divisions. Pursue pilot grants through DHS Science & Technology Directorate (US) or Innovate UK (UK). Government procurement requires FedRAMP or equivalent security certification — start the process early.",
    contacts: [
      {
        org: "US Customs & Border Protection (CBP)",
        country: "United States",
        division: "Office of Trade — Enforcement Programs",
        contact: "Trade Enforcement Director",
        email: "cbp_trade_enforcement@cbp.dhs.gov",
        web: "cbp.gov/trade",
        notes: "Procurement via SAM.gov. Look for active solicitations under NAICS 541512 (Computer Systems Design). Connect at annual CBP Trade Symposium.",
      },
      {
        org: "US Homeland Security Investigations (HSI)",
        country: "United States",
        division: "Illicit Trade & Intellectual Property Unit",
        contact: "Section Chief, IP Crimes",
        email: "ice.gov/contact",
        web: "ice.gov/investigate/ipc",
        notes: "HSI leads criminal IP investigations in the US. They seize counterfeit goods at ports and warehouses — an operational partnership for field authentication tools.",
      },
      {
        org: "HMRC / UK Border Force",
        country: "United Kingdom",
        division: "Fraud Investigation Service — Intellectual Property Crime Unit",
        contact: "Head of IPR Enforcement",
        email: "enquiries.eini@hmrc.gsi.gov.uk",
        web: "gov.uk/government/organisations/hm-revenue-customs",
        notes: "Approach via Innovate UK grant programmes. Also connect through the Anti-Counterfeiting Group (ACG) in the UK.",
      },
      {
        org: "EU OLAF (European Anti-Fraud Office)",
        country: "European Union",
        division: "Operations Directorate — Customs & Trade",
        contact: "Director of Operations",
        email: "olaf-info@ec.europa.eu",
        web: "ec.europa.eu/anti-fraud",
        notes: "EU Horizon Europe grants available for AI/anti-fraud tools. Best entry via consortium with a European university or research institution.",
      },
      {
        org: "Europol — IPC³",
        country: "European Union",
        division: "Intellectual Property Crime Coordinated Coalition",
        contact: "Head of IPC³ Unit",
        email: "press@europol.europa.eu",
        web: "europol.europa.eu/crime-areas/intellectual-property-crime",
        notes: "IPC³ coordinates IP crime operations across all EU member states. Annual Operation In Our Sites targets online counterfeit goods — strong fit for AI screening tools.",
      },
      {
        org: "Interpol — Intellectual Property Crime",
        country: "International",
        division: "Financial Crime & Anti-Corruption Centre",
        contact: "Programme Manager, IP Crime",
        email: "ipsg@interpol.int",
        web: "interpol.int/en/Crimes/Illicit-goods",
        notes: "Interpol runs Operation Opson annually targeting counterfeit food and goods across 80+ countries. An AI authentication tool could be embedded into their field inspection kits.",
      },
      {
        org: "World Customs Organization (WCO)",
        country: "International",
        division: "Compliance & Facilitation Directorate — IPR Unit",
        contact: "Director, Compliance & Facilitation",
        email: "information@wcoomd.org",
        web: "wcoomd.org",
        notes: "WCO sets global standards for customs IP enforcement across 185 member countries. A WCO partnership or accreditation would unlock access to every national customs authority simultaneously.",
      },
      {
        org: "Canada Border Services Agency (CBSA)",
        country: "Canada",
        division: "Trade Compliance — Intellectual Property Rights",
        contact: "A/Director, Trade Programs",
        email: "contact@cbsa-asfc.gc.ca",
        web: "cbsa-asfc.gc.ca",
        notes: "Procurement via Buyandsell.gc.ca. Canada has a dedicated IP crime strategy — good fit. Consider approaching via Canadian IP Office partnership.",
      },
      {
        org: "Singapore Customs",
        country: "Singapore",
        division: "Tradenet / Trade Facilitation Branch",
        contact: "Director, Procedures & Systems Branch",
        email: "customs_feedback@customs.gov.sg",
        web: "customs.gov.sg",
        notes: "Singapore actively pilots new tech through its Customs@SG programme. Strong digital-first government culture — fast pilot approvals.",
      },
      {
        org: "Australian Border Force (ABF)",
        country: "Australia",
        division: "Trade Modernisation Branch",
        contact: "National Manager, Trade Modernisation",
        email: "ABFenquiries@homeaffairs.gov.au",
        web: "abf.gov.au",
        notes: "Australia's IP enforcement is coordinated through IP Australia. Good entry point via AusTrade export programme for tech companies.",
      },
      {
        org: "Japan Customs",
        country: "Japan",
        division: "Trade Control Department — IP Division",
        contact: "Director, Intellectual Property Division",
        email: "customs.info@mof.go.jp",
        web: "customs.go.jp/english",
        notes: "Japan is a top-5 source of luxury good sales — very active on counterfeiting. Best entered via a local Japanese partner or trading house.",
      },
      {
        org: "Korea Customs Service (KCS)",
        country: "South Korea",
        division: "Trade Investigation Bureau",
        contact: "Director, Trade Investigation",
        email: "webmaster@customs.go.kr",
        web: "customs.go.kr/english",
        notes: "South Korea is a major hub for luxury goods distribution and counterfeiting. KCS runs an active IP Protection Program and holds annual IP enforcement summits.",
      },
      {
        org: "UAE Federal Customs Authority",
        country: "United Arab Emirates",
        division: "Commercial Fraud Control",
        contact: "Director of Commercial Fraud",
        email: "info@fcauae.gov.ae",
        web: "fcauae.gov.ae",
        notes: "Dubai is a primary global transit hub for counterfeit luxury goods. The UAE has strong incentives to combat this to protect its luxury retail and tourism reputation.",
      },
      {
        org: "India CBIC (Central Board of Indirect Taxes & Customs)",
        country: "India",
        division: "Directorate of Revenue Intelligence — IP Cell",
        contact: "Director General, Revenue Intelligence",
        email: "cbic-mof@nic.in",
        web: "cbic.gov.in",
        notes: "India is both a large market for luxury goods and a major source of counterfeits. CBIC's DRI unit handles IP crime investigations — a strong tech partnership opportunity.",
      },
      {
        org: "Brazil Receita Federal",
        country: "Brazil",
        division: "Directorate of Customs Administration",
        contact: "National Customs Coordinator",
        email: "receita@receita.fazenda.gov.br",
        web: "gov.br/receitafederal",
        notes: "Brazil has South America's largest port volume. Counterfeiting is a major enforcement priority. Best approached via a Brazilian technology partner or trade attorney.",
      },
      {
        org: "Mexico SAT / AGA (Tax & Customs Authority)",
        country: "Mexico",
        division: "Administración General de Aduanas",
        contact: "Head of Customs Intelligence",
        email: "sat.gob.mx/contacto",
        web: "sat.gob.mx",
        notes: "Mexico is a major transit country for counterfeit goods entering the US market. SAT actively cooperates with CBP and HSI — a bilateral pilot with CBP could open this door.",
      },
    ],
  },
  {
    id: "insurance",
    icon: Building2,
    color: "amber",
    label: "Insurance Companies",
    tagline: "Fraud prevention and claims validation",
    contractSize: "$200K – $2M/yr",
    salesCycle: "6–12 months",
    priority: "Medium-Term",
    priorityColor: "secondary",
    pitch: "Art and collectibles insurance is a $10B+ annual market. Insurers face significant exposure from fraudulent claims on fake items insured as authentic. AI authentication at point of claim — and at point of policy issuance — dramatically reduces fraud risk and losses.",
    valueProps: [
      "Authenticate items at policy inception, eliminating coverage of known fakes",
      "Instantly validate claims — is the item presented the insured item?",
      "Reduce reliance on costly in-person appraisers for routine claims",
      "Build a proprietary database of insured items with AI-verified provenance",
    ],
    approach: "Target high-net-worth personal lines and fine art divisions. Lead with loss ratio improvement and fraud detection ROI. Offer a pilot on a subset of incoming claims for 90 days, with before/after fraud detection data. They buy on data.",
    contacts: [
      {
        org: "Lloyd's of London",
        country: "United Kingdom",
        division: "Fine Art & Specie Market",
        contact: "Active Underwriters — Specie & Fine Art syndicates",
        email: "enquiries@lloyds.com",
        web: "lloyds.com",
        notes: "The Art Loss Register is already embedded in Lloyd's — partner or compete with them. Target syndicates 1971 (Tokio Marine), 2987 (Brit), or 4444 (Canopius) directly.",
      },
      {
        org: "AXA XL",
        country: "United States / Global",
        division: "Fine Art & Specie",
        contact: "Head of Fine Art & Specie, Americas",
        email: "axaxl.fineart@axaxl.com",
        web: "axaxl.com/insurance/fine-art-specie",
        notes: "AXA XL is the largest fine art insurer by premium volume. They have an in-house innovation lab — approach via their 'Scale Up' vendor programme.",
      },
      {
        org: "Chubb (ACE Group)",
        country: "United States",
        division: "Personal Risk Services — Valuable Articles",
        contact: "VP, Valuable Articles Product Management",
        email: "chubb_prs@chubb.com",
        web: "chubb.com/us-en/individuals-families/products/valuable-items",
        notes: "Chubb insures more private collections than anyone in the US. They run a technology vendor programme — ask for their Innovation & Strategy team.",
      },
      {
        org: "AIG Private Client Group",
        country: "United States",
        division: "Fine Art & Collections",
        contact: "Director, Fine Art & Collections",
        email: "privateClient@aig.com",
        web: "aig.com/individuals/private-client-group",
        notes: "AIG PCG covers some of the world's most significant private collections. They already use digital tools for appraisal — a natural extension.",
      },
      {
        org: "Hiscox",
        country: "United Kingdom / United States",
        division: "Fine Art & Collectibles",
        contact: "Head of Fine Art Underwriting",
        email: "group.communications@hiscox.com",
        web: "hiscox.com/art-insurance",
        notes: "Hiscox is one of the leading specialist art insurers globally and heavily markets to individual collectors. They run their own art market reports and are innovation-friendly.",
      },
      {
        org: "Beazley",
        country: "United Kingdom / United States",
        division: "Specialty Lines — Fine Art & Specie",
        contact: "Specialty Lines Underwriter, Art",
        email: "info@beazley.com",
        web: "beazley.com",
        notes: "Beazley is a Lloyd's managing agent with an active fine art and specie book. They work with high-net-worth brokers globally and are receptive to insurtech partnerships.",
      },
      {
        org: "Markel Corporation",
        country: "United States",
        division: "Specialty — Valuable Articles",
        contact: "SVP, Specialty Division",
        email: "info@markel.com",
        web: "markelcorp.com",
        notes: "Markel covers jewellery, art, antiques, and collectibles across the US and UK markets. They are known for a flat, entrepreneurial management structure — easier to reach decision-makers.",
      },
      {
        org: "Berkley One",
        country: "United States",
        division: "Valuables & Collectibles",
        contact: "President, Berkley One",
        email: "info@berkleyone.com",
        web: "berkleyone.com",
        notes: "Smaller, more agile insurer that actively innovates. Good pilot partner — faster procurement cycle than larger carriers.",
      },
      {
        org: "Hagerty",
        country: "United States",
        division: "Collectible Auto & Specialty",
        contact: "Head of Product Innovation",
        email: "contact@hagerty.com",
        web: "hagerty.com",
        notes: "Hagerty insures collectible vehicles — a natural extension of the authentication model to VINs, parts provenance, and classic car fraud.",
      },
      {
        org: "Helvetia Art Insurance",
        country: "Switzerland",
        division: "Art & Private Clients",
        contact: "Head of Art Competence Centre",
        email: "info@helvetia.com",
        web: "helvetia.com",
        notes: "Major European art insurer. Switzerland is home to many significant private collections and Geneva Freeport storage — high-value authentication use case.",
      },
      {
        org: "Generali — Art & Private Collections",
        country: "Italy / Global",
        division: "Generali Global Corporate & Commercial",
        contact: "Head of Art & Private Collections",
        email: "group.media@generali.com",
        web: "generali.com",
        notes: "Generali is Europe's largest insurer by assets. Their art and private collection book covers major European institutions and collectors — significant volume.",
      },
      {
        org: "Zurich Insurance — Private Clients",
        country: "Switzerland / Global",
        division: "Zurich Private Clients — Valuables",
        contact: "Head of Private Clients",
        email: "zurich.com/contact",
        web: "zurich.com",
        notes: "Zurich covers high-net-worth individuals across Europe and North America, including art and collectibles. Their claims management team is a primary target for authentication tools.",
      },
      {
        org: "Aon — Art & Private Client Services",
        country: "United States / Global",
        division: "Affinity & Private Client",
        contact: "Managing Director, Art & Private Client",
        email: "aon.com/contact",
        web: "aon.com/private-clients",
        notes: "Aon is the world's largest insurance broker by revenue. Partnering with Aon would give access to their full HNW client base across dozens of carriers they place business with.",
      },
      {
        org: "Marsh McLennan — Private Client Services",
        country: "United States / Global",
        division: "Private Client Services",
        contact: "Director, Private Client Services",
        email: "marsh.com/contact",
        web: "marsh.com",
        notes: "Marsh is the #1 insurance brokerage globally. Their Private Client Services division manages art and valuables coverage for UHNW families. A broker relationship unlocks multiple carriers.",
      },
      {
        org: "DeWitt Stern",
        country: "United States",
        division: "Fine Art & Private Collections",
        contact: "President, Fine Art Division",
        email: "info@dewittstern.com",
        web: "dewittstern.com",
        notes: "Specialist fine art insurance broker — places policies with Lloyd's, AXA XL, and Chubb on behalf of collectors, museums, and galleries. A partnership here influences multiple carriers simultaneously.",
      },
      {
        org: "K&K Insurance Group",
        country: "United States",
        division: "Collectibles & Special Events",
        contact: "VP, Specialty Programs",
        email: "info@kandkinsurance.com",
        web: "kandkinsurance.com",
        notes: "K&K insures collectibles shows, trade events, and dealer inventory. A natural fit for AI-assisted valuation and authentication at the point of policy issuance.",
      },
      {
        org: "Munich Re — Specialty",
        country: "Germany / Global",
        division: "Corporate & Specialty — Art & Valuables",
        contact: "Head of Art & Valuables Reinsurance",
        email: "info@munichre.com",
        web: "munichre.com",
        notes: "Munich Re is the world's largest reinsurer. Partnering at the reinsurance level would mean their authentication requirements cascade down to every primary insurer in their portfolio.",
      },
    ],
  },
  {
    id: "auction",
    icon: Landmark,
    color: "violet",
    label: "Banks & Auction Houses",
    tagline: "Pre-sale authentication and private wealth services",
    contractSize: "$150K – $1.5M/yr",
    salesCycle: "3–9 months",
    priority: "Near-Term",
    priorityColor: "default",
    pitch: "Auction houses authenticate every lot before it goes on the block. A single embarrassing fake at Christie's or Sotheby's generates headlines and lawsuits. Private banks with art advisory desks need authentication when clients buy, sell, or use art as loan collateral — a $30B+ market.",
    valueProps: [
      "Pre-sale AI screening flags questionable lots before expensive in-person expert review",
      "Art-backed lending requires authentication — AI provides fast preliminary assessment",
      "Client-facing authentication builds trust and differentiates wealth management offering",
      "Permanent digital certificates of authenticity tied to sale records",
    ],
    approach: "Lead with speed and cost reduction in the authentication pipeline. For auction houses, offer a 'first screen' AI filter that reduces the workload on expensive human experts by 60–80%. For private banks, position as a client benefit — they offer it as a premium service to HNW clients.",
    contacts: [
      {
        org: "Christie's",
        country: "United Kingdom / Global",
        division: "Appraisal Services & Head of Sale",
        contact: "Global Head of Appraisal Services",
        email: "info@christies.com",
        web: "christies.com",
        notes: "Christie's has an in-house tech lab (Christie's Tech). Best approached through their Chief Technology Officer or Head of Innovation. They ran a blockchain provenance pilot in 2021.",
      },
      {
        org: "Sotheby's",
        country: "United States / Global",
        division: "Valuations & Appraisals",
        contact: "Head of Valuations, Americas",
        email: "info@sothebys.com",
        web: "sothebys.com",
        notes: "Sotheby's acquired Mei Moses (art market analytics) — very tech forward. They have an internal innovation team and venture partnerships. Strong luxury goods authentication use case.",
      },
      {
        org: "Bonhams",
        country: "United Kingdom",
        division: "Specialist Departments — Authentication",
        contact: "Head of Private Sales",
        email: "info@bonhams.com",
        web: "bonhams.com",
        notes: "Mid-tier but global. Bonhams handles a huge volume of watches, jewellery, and handbags — categories with high counterfeiting rates and strong AI authentication potential.",
      },
      {
        org: "Phillips",
        country: "United States / Global",
        division: "Head of Sale — Watches & Handbags",
        contact: "Global Head of Watches",
        email: "info@phillips.com",
        web: "phillips.com",
        notes: "Phillips focuses on watches, design, and photographs — all high-fraud categories. They are more open to partnerships than Christie's or Sotheby's due to their smaller scale.",
      },
      {
        org: "Heritage Auctions",
        country: "United States",
        division: "Consignment & Authentication",
        contact: "VP of Consignments",
        email: "consign@ha.com",
        web: "ha.com",
        notes: "World's largest collectibles auction house by lot volume. Covers coins, comics, sports cards, pop culture — massive authentication need and less legacy infrastructure than the Big 3.",
      },
      {
        org: "Dorotheum",
        country: "Austria / Central Europe",
        division: "Specialist Authentication — Jewellery & Watches",
        contact: "Director, Specialist Departments",
        email: "dorotheum@dorotheum.com",
        web: "dorotheum.com",
        notes: "Europe's largest traditional auction house by lot volume, founded in 1707. Covers jewellery, watches, art, antiques — all high-fraud categories. Strong foothold across Central and Eastern Europe.",
      },
      {
        org: "Artcurial",
        country: "France",
        division: "Expertise & Authenticity",
        contact: "Head of Expertise",
        email: "info@artcurial.com",
        web: "artcurial.com",
        notes: "Major French auction house with strong luxury goods and design lots. Works closely with French customs on import/export authentication. Paris is a key market for anti-counterfeiting AI.",
      },
      {
        org: "Freeman's | Hindman",
        country: "United States",
        division: "Decorative Arts & Jewellery",
        contact: "Director of Consignments",
        email: "info@freemansauction.com",
        web: "freemansauction.com",
        notes: "One of the largest regional US auction houses with a strong Mid-Atlantic presence. Recently merged with Hindman — now operates 9 offices nationally. Accessible and innovation-receptive.",
      },
      {
        org: "Skinner Inc.",
        country: "United States",
        division: "Decorative Arts & Asian Export",
        contact: "Director of Business Development",
        email: "info@skinnerinc.com",
        web: "skinnerinc.com",
        notes: "Boston-based specialist in American decorative arts, Asian antiques, and jewellery — categories where provenance authentication is critical. Mid-market with strong institutional relationships.",
      },
      {
        org: "Ravenel International Art Group",
        country: "Taiwan / Asia Pacific",
        division: "Modern & Contemporary Art — Authentication",
        contact: "Managing Director",
        email: "service@ravenel.com",
        web: "ravenel.com",
        notes: "Asia's leading auction house for modern and contemporary art. Authentication of Chinese and Taiwanese artist works is a major industry challenge — strong regional need for AI tools.",
      },
      {
        org: "Waddington's",
        country: "Canada",
        division: "Fine Art & Decorative Arts",
        contact: "Head of Authentication",
        email: "info@waddingtons.ca",
        web: "waddingtons.ca",
        notes: "Canada's premier auction house. Handles a large volume of Indigenous and Canadian art — provenance and authentication are especially sensitive and legally significant in this category.",
      },
      {
        org: "UBS Wealth Management",
        country: "Switzerland / Global",
        division: "Art Banking & Advisory",
        contact: "Head of Art Competence Center",
        email: "ubs-art@ubs.com",
        web: "ubs.com/global/en/wealth-management/art-banking.html",
        notes: "UBS publishes the annual Art Basel / UBS Art Market Report — the most cited in the industry. A co-branding partnership here would be transformative for credibility.",
      },
      {
        org: "Julius Baer",
        country: "Switzerland",
        division: "Art Advisory Services",
        contact: "Head of Art Advisory",
        email: "media.relations@juliusbaer.com",
        web: "juliusbaer.com",
        notes: "Julius Baer provides art-backed loans and advisory to UHNW clients. They require authentication as part of the lending process — immediate operational need.",
      },
      {
        org: "JPMorgan Private Bank",
        country: "United States",
        division: "Art Advisory & Finance",
        contact: "Head of Art Finance",
        email: "privatebank.jpmorganchase.com",
        web: "privatebank.jpmorgan.com",
        notes: "JPMorgan has the largest art finance book in the US. Uses authentication for loan collateral valuation. Approach via their wealth management innovation team.",
      },
      {
        org: "Citibank Private Bank",
        country: "United States",
        division: "Art Advisory Group",
        contact: "Head of Art Advisory",
        email: "citiprivatebank@citi.com",
        web: "privatebank.citibank.com",
        notes: "Citi Art Advisory is one of the oldest bank art services. They authenticate and advise on 1,000+ works per year for lending purposes.",
      },
      {
        org: "Bank of America Private Bank",
        country: "United States",
        division: "Art Services",
        contact: "Head of Art Services",
        email: "privatebank@bofa.com",
        web: "privatebank.bankofamerica.com",
        notes: "BofA Art Services advises on art acquisitions, loans, and estate planning for UHNW clients. They also fund and manage the BofA Art Collection — one of the world's largest corporate collections.",
      },
      {
        org: "Morgan Stanley Wealth Management",
        country: "United States",
        division: "Art Due Diligence",
        contact: "Head of Art Due Diligence",
        email: "mswealthmanagement@morganstanley.com",
        web: "morganstanley.com/wealth",
        notes: "Morgan Stanley advises UHNW clients on art as an asset class and performs due diligence on acquisitions. Authentication is a core part of their art advisory workflow.",
      },
      {
        org: "Deutsche Bank Art Advisory",
        country: "Germany / Global",
        division: "DB Art Advisory — Private Wealth",
        contact: "Head of Art Advisory",
        email: "art@db.com",
        web: "db.com/art",
        notes: "Deutsche Bank has one of the world's largest corporate art collections and an active private client art advisory practice. Strong presence in European luxury goods markets.",
      },
      {
        org: "BNP Paribas Wealth Management",
        country: "France / Global",
        division: "Private Clients — Art Advisory",
        contact: "Head of Art Advisory",
        email: "wealthmanagement@bnpparibas.com",
        web: "wealthmanagement.bnpparibas.com",
        notes: "BNP Paribas is the largest bank in Europe. Their art advisory service covers acquisition, authentication, and art-backed lending for UHNW European and Middle Eastern clients.",
      },
      {
        org: "Pictet Wealth Management",
        country: "Switzerland",
        division: "Private Banking — Art & Collectibles Advisory",
        contact: "Partner, Private Banking",
        email: "info@pictet.com",
        web: "group.pictet",
        notes: "Pictet is one of Europe's oldest private banks (est. 1805). Their UHNW client base holds significant art collections. Authentication is part of their estate and succession planning services.",
      },
    ],
  },
];

const STOCK_OFFERING = {
  headline: "Funding Growth Through Public Equity",
  summary: "Collector AI is raising growth capital by offering equity to strategic enterprise partners. Institutional buyers who integrate the platform receive preferential access to an early-stage public offering — aligning their financial interest with the platform's success and accelerating adoption across their networks.",
  points: [
    {
      title: "Strategic Alignment",
      desc: "Partners who hold equity become advocates, not just customers. Their success is tied directly to the platform's growth.",
    },
    {
      title: "Preferential Pricing",
      desc: "Early institutional investors receive shares at pre-public pricing — a meaningful discount to future market value as revenue scales.",
    },
    {
      title: "Revenue Share Option",
      desc: "In lieu of (or in addition to) equity, large-volume partners can negotiate a revenue share on authentications they facilitate.",
    },
    {
      title: "Board Observer Rights",
      desc: "Anchor investors ($500K+) receive quarterly board briefings and input on product roadmap — ensuring the platform evolves to meet their operational needs.",
    },
  ],
  use_of_funds: [
    { item: "AI Model Training — Expanded Brand Coverage", pct: 35 },
    { item: "Regulatory Compliance & Certifications (FedRAMP, ISO)", pct: 20 },
    { item: "Enterprise Sales & Business Development", pct: 20 },
    { item: "Platform Infrastructure & API Scaling", pct: 15 },
    { item: "Legal, IP Protection & Patent Filing", pct: 10 },
  ],
};

function SectorCard({ sector }: { sector: typeof SECTORS[0] }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = sector.icon;

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-md bg-muted">
              <Icon className="h-6 w-6 text-foreground" />
            </div>
            <div>
              <CardTitle className="text-xl">{sector.label}</CardTitle>
              <p className="text-base text-muted-foreground mt-0.5">{sector.tagline}</p>
            </div>
          </div>
          <Badge variant={sector.priorityColor as any}>{sector.priority}</Badge>
        </div>

        <div className="flex flex-wrap gap-5 mt-3">
          <div className="flex items-center gap-2 text-base">
            <DollarSign className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Contract size:</span>
            <span className="font-semibold">{sector.contractSize}</span>
          </div>
          <div className="flex items-center gap-2 text-base">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Sales cycle:</span>
            <span className="font-semibold">{sector.salesCycle}</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        <p className="text-base text-muted-foreground leading-relaxed">{sector.pitch}</p>

        <div>
          <p className="text-base font-semibold mb-3">Key Value Propositions</p>
          <ul className="space-y-2">
            {sector.valueProps.map((vp, i) => (
              <li key={i} className="flex items-start gap-2 text-base text-muted-foreground">
                <Zap className="h-4 w-4 mt-0.5 shrink-0 text-foreground" />
                {vp}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-muted rounded-md p-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-2">Sales Approach</p>
          <p className="text-base text-muted-foreground leading-relaxed">{sector.approach}</p>
        </div>

        <Button
          variant="outline"
          className="w-full"
          onClick={() => setExpanded(!expanded)}
          data-testid={`button-expand-${sector.id}`}
        >
          {expanded ? (
            <><ChevronUp className="h-4 w-4 mr-2" />Hide Call List ({sector.contacts.length} targets)</>
          ) : (
            <><ChevronDown className="h-4 w-4 mr-2" />Show Call List ({sector.contacts.length} targets)</>
          )}
        </Button>

        {expanded && (
          <div className="space-y-4 pt-1">
            <p className="text-base font-semibold">Sales Call List</p>
            {sector.contacts.map((c, i) => (
              <div key={i} className="border rounded-md p-4 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-base">{c.org}</p>
                    <p className="text-sm text-muted-foreground mt-0.5">{c.country} · {c.division}</p>
                  </div>
                  <Badge variant="outline" className="shrink-0">{c.country}</Badge>
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Users className="h-4 w-4 shrink-0" />
                    <span>{c.contact}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4 shrink-0" />
                    <span>{c.email}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Globe className="h-4 w-4 shrink-0" />
                    <span>{c.web}</span>
                  </div>
                </div>
                <div className="bg-muted rounded px-3 py-2">
                  <p className="text-sm text-muted-foreground leading-relaxed">{c.notes}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function AuthSalesPlanPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">

        {/* Header */}
        <div>
          <img
            src={logoImage}
            alt="Collector AI / Metti Art"
            className="h-14 w-auto mb-6 dark:invert"
          />
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Badge variant="default">Confidential</Badge>
            <Badge variant="outline">Enterprise Sales</Badge>
          </div>
          <h1 className="text-4xl font-bold">Metti Art Sales and Finance Plan</h1>
          <p className="text-lg text-muted-foreground mt-3 max-w-2xl leading-relaxed">
            Strategic roadmap for raising investment to advance Collector AI's authentication technology, then licensing that technology to enterprise partners across government customs, insurance, and financial/auction institutions.
          </p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Target Verticals", value: "3", icon: Target },
            { label: "Prospect Organisations", value: "53", icon: Building2 },
            { label: "Total Addressable Market", value: "$40B+", icon: TrendingUp },
            { label: "Est. Year-1 Revenue Potential", value: "$2–8M", icon: DollarSign },
          ].map((stat) => (
            <Card key={stat.label}>
              <CardContent className="pt-5 pb-5">
                <stat.icon className="h-5 w-5 text-muted-foreground mb-3" />
                <p className="text-3xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Equity / Stock Offering */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-md bg-muted">
                <Star className="h-6 w-6 text-foreground" />
              </div>
              <div>
                <CardTitle className="text-xl">Equity Offering for Strategic Partners</CardTitle>
                <p className="text-base text-muted-foreground mt-0.5">Public stock as a tool to accelerate enterprise adoption</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-base text-muted-foreground leading-relaxed">{STOCK_OFFERING.summary}</p>

            <div className="grid sm:grid-cols-2 gap-4">
              {STOCK_OFFERING.points.map((p) => (
                <div key={p.title} className="bg-muted rounded-md p-5">
                  <p className="text-lg font-semibold mb-2">{p.title}</p>
                  <p className="text-base text-muted-foreground leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>

            <div>
              <p className="text-base font-semibold mb-4">Use of Raised Funds</p>
              <div className="space-y-3">
                {STOCK_OFFERING.use_of_funds.map((f) => (
                  <div key={f.item}>
                    <div className="flex justify-between text-base mb-1.5">
                      <span className="text-muted-foreground">{f.item}</span>
                      <span className="font-semibold">{f.pct}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-foreground rounded-full"
                        style={{ width: `${f.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Investment → Licensing Model */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-md bg-muted">
                <TrendingUp className="h-6 w-6 text-foreground" />
              </div>
              <div>
                <CardTitle className="text-xl">The Core Proposition: Invest, Then License</CardTitle>
                <p className="text-base text-muted-foreground mt-0.5">How we turn enterprise partners into long-term stakeholders</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-base text-muted-foreground leading-relaxed">
              Collector AI's authentication technology is already operational — but the most powerful version of it requires significant further investment in AI model training, brand coverage expansion, and regulatory certification. We bring that opportunity directly to the enterprises who will benefit most from it: we ask them to fund the development, and in return we give them the right to use it.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="border rounded-md p-5 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-md bg-muted">
                    <DollarSign className="h-5 w-5 text-foreground" />
                  </div>
                  <p className="text-lg font-semibold">Step 1 — The Ask</p>
                </div>
                <p className="text-base text-muted-foreground leading-relaxed">
                  We approach enterprise partners — customs agencies, insurers, auction houses, and private banks — with a targeted investment proposal. Each partner funds the development of specific capabilities they need: new brand categories, new language models, new API integrations, or regulatory compliance certifications for their market.
                </p>
                <ul className="space-y-2">
                  {[
                    "Minimum investment from $250K (pilot partner) to $2M+ (anchor partner)",
                    "Investment can be structured as equity, a development grant, or a forgivable advance against licensing fees",
                    "Partners co-own the roadmap — their operational priorities shape what gets built",
                    "Government partners may qualify for grant-backed co-investment programmes",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-base text-muted-foreground">
                      <Zap className="h-4 w-4 mt-0.5 shrink-0 text-foreground" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border rounded-md p-5 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-md bg-muted">
                    <Shield className="h-5 w-5 text-foreground" />
                  </div>
                  <p className="text-lg font-semibold">Step 2 — The Return</p>
                </div>
                <p className="text-base text-muted-foreground leading-relaxed">
                  In exchange for their investment, partners receive a commercial licensing agreement giving them the right to deploy Collector AI's authentication technology within their operations — at a preferential rate that reflects their role in building it.
                </p>
                <ul className="space-y-2">
                  {[
                    "Multi-year licensing rights at a fixed annual fee — no per-authentication surcharges during the license term",
                    "White-label deployment option: the technology appears inside their own apps and workflows",
                    "Early access to every new capability funded by the programme, before public release",
                    "Anchor partners receive a perpetual license to the specific models they funded",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-base text-muted-foreground">
                      <Zap className="h-4 w-4 mt-0.5 shrink-0 text-foreground" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-muted rounded-md p-5">
              <p className="text-base font-semibold mb-2">Why This Model Works for Both Sides</p>
              <p className="text-base text-muted-foreground leading-relaxed">
                Enterprise partners are not passive investors — they are buying a technology that solves a real operational problem. By funding its development, they guarantee that the technology is built to their exact requirements, certified for their regulatory environment, and available to them first. For Metti Art, this model provides the capital to build without diluting equity to venture capitalists who add no operational value. Every pound raised goes directly into building a better product for the partners who are also the customers.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { tier: "Pilot Partner", amount: "$250K – $500K", license: "3-year license, 1 use case", white_label: false },
                { tier: "Growth Partner", amount: "$500K – $1M", license: "5-year license, 3 use cases", white_label: true },
                { tier: "Anchor Partner", amount: "$1M – $2M+", license: "Perpetual license, unlimited", white_label: true },
              ].map((t) => (
                <div key={t.tier} className="bg-muted rounded-md p-4 space-y-2">
                  <p className="text-base font-semibold">{t.tier}</p>
                  <p className="text-lg font-bold">{t.amount}</p>
                  <p className="text-sm text-muted-foreground">{t.license}</p>
                  {t.white_label && (
                    <Badge variant="outline">White-label included</Badge>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Sector Plans */}
        <div>
          <h2 className="text-2xl font-bold mb-2">Target Verticals</h2>
          <p className="text-base text-muted-foreground mb-6">
            Expand each vertical to reveal the full sales call list with contacts, divisions, and outreach notes.
          </p>
          <div className="space-y-6">
            {SECTORS.map((sector) => (
              <SectorCard key={sector.id} sector={sector} />
            ))}
          </div>
        </div>

        {/* Sales Execution Timeline */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-md bg-muted">
                <Clock className="h-6 w-6 text-foreground" />
              </div>
              <CardTitle className="text-xl">Recommended Sales Execution Timeline</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  phase: "Phase 1 — Months 1–3",
                  label: "Warm Outreach & Pilots",
                  steps: [
                    "Contact Heritage Auctions, Bonhams, and Phillips — smaller auction houses are faster to pilot",
                    "Reach out to Berkley One and Hagerty insurance — agile procurement, faster pilot approvals",
                    "Begin SAM.gov registration for US government contracting eligibility",
                    "Prepare a one-page authentication ROI calculator specific to each vertical",
                  ],
                },
                {
                  phase: "Phase 2 — Months 4–8",
                  label: "Anchor Client Close",
                  steps: [
                    "Present pilot results to Christie's, Sotheby's, AXA XL, and Chubb",
                    "Engage CBP's Science & Technology Directorate with a formal capability brief",
                    "File FedRAMP readiness assessment to unlock government procurement",
                    "Close first equity partner — ideally an insurance carrier or auction house",
                  ],
                },
                {
                  phase: "Phase 3 — Months 9–18",
                  label: "Scale & International Expansion",
                  steps: [
                    "Activate European pipeline: Lloyd's, UBS Art Banking, HMRC, EU OLAF",
                    "Japan and Singapore customs pilots via local partners",
                    "Offer equity at scale to 2–3 anchor customers to align long-term incentives",
                    "Begin Series A or public offering preparation with traction data from Phase 1–2",
                  ],
                },
              ].map((phase) => (
                <div key={phase.phase} className="border rounded-md p-5">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <Badge variant="outline">{phase.phase}</Badge>
                    <span className="font-semibold text-base">{phase.label}</span>
                  </div>
                  <ul className="space-y-2">
                    {phase.steps.map((step, i) => (
                      <li key={i} className="flex items-start gap-2 text-base text-muted-foreground">
                        <span className="text-foreground font-semibold shrink-0">{i + 1}.</span>
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <div className="border rounded-md p-8 text-center space-y-4">
          <p className="text-lg font-semibold">Ready to start outreach?</p>
          <p className="text-base text-muted-foreground max-w-md mx-auto">
            Use the call lists above to prioritise your first 10 outreach conversations. Focus Phase 1 on auction houses and specialty insurers — fastest path to a signed pilot agreement.
          </p>
          <Button data-testid="button-download-plan">
            <ExternalLink className="h-4 w-4 mr-2" />
            Print / Export This Plan
          </Button>
        </div>

      </main>
    </div>
  );
}
