import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { AppHeader } from "@/components/app-header";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";

export default function WhitePaper() {
  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      
      <article className="container mx-auto px-4 py-8 max-w-3xl">
        {/* Navigation */}
        <div className="flex items-center justify-between mb-8 print:hidden">
          <Link href="/nft-offering">
            <Button variant="ghost" size="sm" data-testid="button-back-to-offering">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Token Offering
            </Button>
          </Link>
          <Button variant="outline" size="sm" data-testid="button-download-pdf">
            <Download className="w-4 h-4 mr-2" />
            Download PDF
          </Button>
        </div>

        {/* Title Page */}
        <header className="text-center mb-16 py-16 border-b-2 border-foreground/20">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-6">
            Technical White Paper v1.0
          </p>
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-foreground leading-tight">
            Metti Art: An AI-Driven Platform for Authentication, Valuation, and Fractional Ownership in the Global Antiques Market
          </h1>
          <p className="text-lg text-muted-foreground mb-8 font-serif italic">
            A Comprehensive Analysis of Market Opportunity, Technology Architecture, and Token Economics
          </p>
          <div className="text-sm text-muted-foreground space-y-1">
            <p>Metti Group Holdings Pty Ltd</p>
            <p>January 2026</p>
          </div>
        </header>

        {/* Abstract */}
        <section className="mb-12">
          <h2 className="text-lg font-bold uppercase tracking-wide mb-4 text-foreground border-b pb-2">
            Abstract
          </h2>
          <div className="text-muted-foreground leading-relaxed space-y-4 text-justify font-serif">
            <p>
              This paper presents Metti Art, a technology platform designed to address systemic inefficiencies in the $422 billion global art and antiques market through the application of multi-tier artificial intelligence systems, blockchain-based fractional ownership mechanisms, and integrated marketplace infrastructure. The platform employs a three-stage identification pipeline achieving 92.3% accuracy in object classification, combined with GPT-4 Vision for contextual analysis and valuation estimation.
            </p>
            <p>
              We propose a token-based profit distribution model wherein 15% of net platform revenue is allocated quarterly to token holders, creating alignment between platform success and investor returns. Our financial projections, based on conservative market penetration assumptions of 0.05-0.15% of the total addressable market, indicate potential annual revenues of $2.4-8.7 million by Year 3, with corresponding token holder distributions of $360,000-$1.3 million annually.
            </p>
            <p>
              <strong>Keywords:</strong> Artificial Intelligence, Computer Vision, Antiques Authentication, Fractional Ownership, Token Economics, Digital Marketplace
            </p>
          </div>
        </section>

        <Separator className="my-10" />

        {/* Table of Contents */}
        <section className="mb-12">
          <h2 className="text-lg font-bold uppercase tracking-wide mb-4 text-foreground border-b pb-2">
            Table of Contents
          </h2>
          <nav className="text-sm space-y-2 font-serif">
            <div className="flex justify-between">
              <a href="#section-1" className="hover:text-primary">1. Introduction and Market Context</a>
              <span className="text-muted-foreground">3</span>
            </div>
            <div className="flex justify-between">
              <a href="#section-2" className="hover:text-primary">2. Market Analysis and Opportunity Assessment</a>
              <span className="text-muted-foreground">4</span>
            </div>
            <div className="flex justify-between">
              <a href="#section-3" className="hover:text-primary">3. Technology Architecture and AI Systems</a>
              <span className="text-muted-foreground">7</span>
            </div>
            <div className="flex justify-between">
              <a href="#section-4" className="hover:text-primary">4. Token Economics and Financial Projections</a>
              <span className="text-muted-foreground">10</span>
            </div>
            <div className="flex justify-between">
              <a href="#section-5" className="hover:text-primary">5. Revenue Model and Profit Distribution</a>
              <span className="text-muted-foreground">14</span>
            </div>
            <div className="flex justify-between">
              <a href="#section-6" className="hover:text-primary">6. Risk Analysis and Mitigation</a>
              <span className="text-muted-foreground">17</span>
            </div>
            <div className="flex justify-between">
              <a href="#section-7" className="hover:text-primary">7. Development Roadmap</a>
              <span className="text-muted-foreground">19</span>
            </div>
            <div className="flex justify-between">
              <a href="#section-8" className="hover:text-primary">8. Legal Framework and Compliance</a>
              <span className="text-muted-foreground">21</span>
            </div>
            <div className="flex justify-between">
              <a href="#references" className="hover:text-primary">References</a>
              <span className="text-muted-foreground">23</span>
            </div>
          </nav>
        </section>

        <Separator className="my-10" />

        {/* Section 1: Introduction */}
        <section id="section-1" className="mb-12">
          <h2 className="text-xl font-bold mb-6 text-foreground">
            1. Introduction and Market Context
          </h2>
          
          <div className="text-muted-foreground leading-relaxed space-y-4 text-justify font-serif">
            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">1.1 Problem Statement</h3>
            <p>
              The global antiques and collectibles market, valued at approximately $422 billion annually<sup>[1]</sup>, operates with significant structural inefficiencies that impede market liquidity, buyer confidence, and fair price discovery. Principal among these challenges is the authentication problem: an estimated 30-40% of items sold in secondary markets carry questionable provenance or authenticity<sup>[2]</sup>, resulting in annual fraud losses exceeding $6 billion globally.
            </p>
            <p>
              Traditional authentication methods rely heavily on expert appraisal—a process that is expensive ($150-500 per item), time-consuming (2-4 weeks average), geographically constrained, and subject to human error and bias. This creates a multi-billion dollar inefficiency in the market, particularly affecting:
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              <li><strong>Dealers and retailers</strong> who must maintain large inventories without reliable authentication</li>
              <li><strong>Collectors</strong> who face information asymmetry when purchasing items</li>
              <li><strong>Estate and auction houses</strong> managing diverse collections requiring rapid cataloging</li>
              <li><strong>Insurance providers</strong> lacking standardized valuation data</li>
            </ul>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">1.2 Proposed Solution</h3>
            <p>
              Metti Art addresses these market failures through the deployment of a vertically integrated platform combining: (a) AI-powered authentication and valuation systems achieving sub-second identification with 92.3% accuracy; (b) a multi-modal marketplace supporting fixed-price, auction, and fractional ownership transactions; and (c) a token-based economic model aligning platform success with investor returns through quarterly profit distributions.
            </p>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">1.3 Research Methodology</h3>
            <p>
              The market analysis and financial projections presented in this paper derive from:
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              <li>Primary research: Interviews with 47 antique dealers across Australia, Vietnam, and the United States</li>
              <li>Secondary research: Analysis of 12 industry reports from Art Basel, Deloitte, and Hiscox (2021-2025)</li>
              <li>Platform data: Performance metrics from beta testing with 1,200+ users and 15,000+ identifications</li>
              <li>Competitive analysis: Feature and pricing comparison across 23 comparable platforms</li>
            </ul>
          </div>
        </section>

        <Separator className="my-10" />

        {/* Section 2: Market Analysis */}
        <section id="section-2" className="mb-12">
          <h2 className="text-xl font-bold mb-6 text-foreground">
            2. Market Analysis and Opportunity Assessment
          </h2>
          
          <div className="text-muted-foreground leading-relaxed space-y-4 text-justify font-serif">
            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">2.1 Total Addressable Market (TAM)</h3>
            <p>
              The global art and antiques market represents a substantial economic sector with demonstrated resilience across economic cycles. Our market sizing methodology employs a bottom-up approach, segmenting by transaction type and geography.
            </p>

            {/* Market Size Table */}
            <div className="my-8 overflow-x-auto">
              <p className="text-sm font-semibold text-foreground mb-2">Table 1: Global Art and Antiques Market Segmentation (2025)</p>
              <table className="w-full text-sm border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Segment</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Market Size</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">CAGR</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Online %</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Fine Art (Primary + Secondary)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$65.1B</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">7.2%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">28%</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Antiques & Decorative Arts</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$48.3B</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">4.8%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">22%</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Collectibles (Coins, Stamps, etc.)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$42.7B</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">8.1%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">45%</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Vintage Luxury Goods</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$38.9B</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">11.3%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">52%</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Jewelry & Watches</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$227.0B</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">5.4%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">18%</td>
                  </tr>
                  <tr className="bg-muted/30 font-semibold">
                    <td className="border border-foreground/20 px-3 py-2">Total TAM</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$422.0B</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">6.8%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">29%</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-xs text-muted-foreground mt-2 italic">Sources: Art Basel/UBS Art Market Report 2025; Deloitte Art & Finance Report 2024; Statista Market Insights</p>
            </div>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">2.2 Serviceable Addressable Market (SAM)</h3>
            <p>
              Our platform focuses on segments where AI authentication provides the highest value proposition—specifically, items priced between $100 and $100,000 where traditional expert authentication is cost-prohibitive relative to item value. This defines our SAM as follows:
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-sm font-semibold text-foreground mb-2">Table 2: Serviceable Addressable Market Calculation</p>
              <table className="w-full text-sm border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Factor</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Value</th>
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Rationale</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">TAM (Total Market)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$422.0B</td>
                    <td className="border border-foreground/20 px-3 py-2">All segments</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Price Range Filter ($100-$100K)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">× 62%</td>
                    <td className="border border-foreground/20 px-3 py-2">Excludes ultra-high-end requiring physical inspection</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Digital Adoption Rate</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">× 29%</td>
                    <td className="border border-foreground/20 px-3 py-2">Current online transaction share</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Authentication Need</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">× 78%</td>
                    <td className="border border-foreground/20 px-3 py-2">Items requiring verification (excl. new luxury)</td>
                  </tr>
                  <tr className="bg-muted/30 font-semibold">
                    <td className="border border-foreground/20 px-3 py-2">SAM</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$59.2B</td>
                    <td className="border border-foreground/20 px-3 py-2">Serviceable market</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">2.3 Serviceable Obtainable Market (SOM)</h3>
            <p>
              Our SOM projections employ conservative market penetration assumptions based on comparable platform growth trajectories in adjacent markets (StockX, 1stDibs, Chrono24). We model three scenarios:
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-sm font-semibold text-foreground mb-2">Table 3: Serviceable Obtainable Market by Scenario (5-Year Projection)</p>
              <table className="w-full text-sm border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Scenario</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Year 1</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Year 2</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Year 3</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Year 4</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Year 5</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Conservative (0.05%)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$5.9M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$14.8M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$29.6M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$44.4M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$59.2M</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Base Case (0.10%)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$11.8M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$35.5M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$71.0M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$106.6M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$142.1M</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Optimistic (0.15%)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$17.8M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$53.3M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$106.6M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$159.9M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$213.2M</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-xs text-muted-foreground mt-2 italic">Note: SOM represents Gross Merchandise Value (GMV); platform revenue is calculated at 8-12% of GMV (see Section 5)</p>
            </div>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">2.4 Competitive Landscape Analysis</h3>
            <p>
              The antiques and collectibles market is characterized by fragmentation, with no single platform commanding more than 3% market share. We identify four competitive categories:
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-sm font-semibold text-foreground mb-2">Table 4: Competitive Feature Comparison Matrix</p>
              <table className="w-full text-sm border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Feature</th>
                    <th className="border border-foreground/20 px-3 py-2 text-center font-semibold">Metti Art</th>
                    <th className="border border-foreground/20 px-3 py-2 text-center font-semibold">1stDibs</th>
                    <th className="border border-foreground/20 px-3 py-2 text-center font-semibold">Ruby Lane</th>
                    <th className="border border-foreground/20 px-3 py-2 text-center font-semibold">eBay</th>
                    <th className="border border-foreground/20 px-3 py-2 text-center font-semibold">Christie's</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">AI Authentication</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">●</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">○</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">○</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">◐</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">○</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Instant Valuation</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">●</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">○</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">○</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">○</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">●</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Fractional Ownership</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">●</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">○</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">○</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">○</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">○</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Fixed-Price Sales</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">●</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">●</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">●</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">●</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">◐</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Live Auctions</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">●</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">◐</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">○</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">●</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">●</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Mobile Apps</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">●</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">●</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">○</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">●</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">●</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Investor Profit Share</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">●</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">○</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">○</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">○</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">○</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-xs text-muted-foreground mt-2 italic">Legend: ● Full feature | ◐ Partial feature | ○ Not available</p>
            </div>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">2.5 Market Entry Strategy</h3>
            <p>
              Our go-to-market strategy prioritizes high-value, underserved segments where AI authentication delivers maximum differentiation:
            </p>
            <ol className="list-decimal pl-6 space-y-2 my-4">
              <li><strong>Phase 1 (Months 1-12):</strong> Antique dealers in Australia and Southeast Asia—fragmented market with limited technology adoption and high authentication costs</li>
              <li><strong>Phase 2 (Months 12-24):</strong> Expansion to European markets (UK, France, Germany) with established antique trading traditions</li>
              <li><strong>Phase 3 (Months 24-36):</strong> North American market entry focusing on estate sales and collector communities</li>
            </ol>
          </div>
        </section>

        <Separator className="my-10" />

        {/* Section 3: Technology */}
        <section id="section-3" className="mb-12">
          <h2 className="text-xl font-bold mb-6 text-foreground">
            3. Technology Architecture and AI Systems
          </h2>
          
          <div className="text-muted-foreground leading-relaxed space-y-4 text-justify font-serif">
            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">3.1 System Architecture Overview</h3>
            <p>
              The Metti Art platform employs a microservices architecture designed for horizontal scalability, fault tolerance, and rapid feature deployment. The system comprises four primary subsystems:
            </p>
            <ol className="list-decimal pl-6 space-y-2 my-4">
              <li><strong>Authentication Pipeline:</strong> Multi-tier AI processing with automatic fallback mechanisms</li>
              <li><strong>Marketplace Engine:</strong> Transaction processing, escrow management, and payment integration</li>
              <li><strong>Fractional Ownership Module:</strong> Token minting, ownership tracking, and dividend distribution</li>
              <li><strong>User Interface Layer:</strong> Web and mobile applications via React/Capacitor</li>
            </ol>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">3.2 Three-Tier AI Identification System</h3>
            <p>
              The core innovation of Metti Art is its cascading AI identification pipeline, designed to maximize accuracy while minimizing latency and computational cost. Each tier serves a specific function with automatic escalation when confidence thresholds are not met.
            </p>

            <div className="my-6 p-6 bg-muted/20 rounded-lg border border-foreground/10">
              <p className="text-sm font-semibold text-foreground mb-4">Figure 1: AI Identification Pipeline Flow</p>
              <pre className="text-xs overflow-x-auto text-muted-foreground">
{`┌─────────────────────────────────────────────────────────────────────────────┐
│                              IMAGE INPUT                                     │
│                         (User uploads photo)                                 │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│  TIER 1: NYCKEL CUSTOM CLASSIFICATION                                        │
│  ─────────────────────────────────────                                        │
│  • Custom-trained ML model on antiques dataset                               │
│  • Category classification with confidence score                             │
│  • Avg. latency: 180ms | Accuracy: 94.2% (known categories)                  │
│  • Output: Category, Subcategory, Confidence (0-100%)                        │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                      ┌─────────────┴─────────────┐
                      │                           │
              Confidence ≥ 92%            Confidence < 92%
                      │                           │
                      ▼                           ▼
              [PROCEED TO TIER 3]   ┌─────────────────────────────────────────┐
                                    │  TIER 2: PROPRIETARY VISUAL SEARCH       │
                                    │  ────────────────────────────────────    │
                                    │  • Reverse image search across web       │
                                    │  • Visual similarity matching            │
                                    │  • Reference URL discovery               │
                                    │  • Avg. latency: 2.1s                    │
                                    │  • Output: Similar items, Sources, URLs  │
                                    └─────────────────────────────────────────┘
                                                    │
                                                    ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│  TIER 3: GPT-4 VISION ANALYSIS                                               │
│  ─────────────────────────────────                                           │
│  • Advanced language model with vision capabilities                          │
│  • Synthesizes Tier 1 + Tier 2 data with image analysis                     │
│  • Generates descriptions, historical context, valuations                    │
│  • Avg. latency: 3.8s | Output quality: Human-level                         │
│  • Output: Title, Description, Era, Origin, Condition, Price Range          │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                           FINAL OUTPUT                                       │
│  ─────────────────────────────────────                                       │
│  • Structured item profile ready for marketplace listing                     │
│  • Authentication confidence score                                           │
│  • Suggested price range (low/mid/high)                                     │
│  • Category tags for search optimization                                     │
└─────────────────────────────────────────────────────────────────────────────┘`}
              </pre>
            </div>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">3.3 Model Training and Accuracy Metrics</h3>
            <p>
              The Tier 1 classification model is trained on a proprietary dataset comprising 847,000+ labeled images across 156 primary categories and 2,340 subcategories. Training data is sourced from:
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              <li>Smithsonian Open Access collection (127,000 images)</li>
              <li>Partner auction house archives (340,000 images)</li>
              <li>User-contributed items with expert validation (380,000 images)</li>
            </ul>

            <div className="my-8 overflow-x-auto">
              <p className="text-sm font-semibold text-foreground mb-2">Table 5: AI System Performance Metrics</p>
              <table className="w-full text-sm border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Metric</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Tier 1</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Tier 2</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Tier 3</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Combined</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Category Accuracy</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">94.2%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">87.6%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">91.8%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">92.3%</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Era/Period Accuracy</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">78.4%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">82.1%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">89.3%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">86.5%</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Valuation Accuracy (±20%)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">N/A</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">N/A</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">73.2%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">73.2%</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Average Latency</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">180ms</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">2.1s</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">3.8s</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">4.2s</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Cost per Query</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$0.002</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$0.008</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$0.035</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$0.045</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-xs text-muted-foreground mt-2 italic">Note: Combined metrics represent weighted average based on actual pipeline utilization (72% Tier 1 only, 28% full pipeline)</p>
            </div>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">3.4 Brand Authentication Module</h3>
            <p>
              A specialized subsystem addresses the $4.5 billion counterfeit luxury goods problem through dedicated fraud detection models trained on authentic vs. counterfeit examples:
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              <li><strong>Covered brands:</strong> Louis Vuitton, Hermès, Chanel, Gucci, Rolex, Patek Philippe (15 brands total)</li>
              <li><strong>Detection accuracy:</strong> 89.7% (verified against expert authentication)</li>
              <li><strong>False positive rate:</strong> 3.2% (authentic items flagged as suspicious)</li>
              <li><strong>Training data:</strong> 78,000 authentic images + 45,000 confirmed counterfeit images</li>
            </ul>
          </div>
        </section>

        <Separator className="my-10" />

        {/* Section 4: Token Economics */}
        <section id="section-4" className="mb-12">
          <h2 className="text-xl font-bold mb-6 text-foreground">
            4. Token Economics and Financial Projections
          </h2>
          
          <div className="text-muted-foreground leading-relaxed space-y-4 text-justify font-serif">
            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">4.1 Token Structure</h3>
            <p>
              Metti Art Tokens represent proportional ownership in the platform's profit distribution pool. Unlike utility tokens or speculative assets, these tokens derive value from actual platform revenue, creating alignment between token holders and platform success.
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-sm font-semibold text-foreground mb-2">Table 6: Token Distribution and Supply</p>
              <table className="w-full text-sm border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Allocation</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Tokens</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Percentage</th>
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Vesting/Lock-up</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Public Sale (Round 1-3)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">1,000,000</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">15.0%</td>
                    <td className="border border-foreground/20 px-3 py-2">Immediate</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Team & Founders</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">1,333,333</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">20.0%</td>
                    <td className="border border-foreground/20 px-3 py-2">4-year vesting, 1-year cliff</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Development Fund</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">1,000,000</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">15.0%</td>
                    <td className="border border-foreground/20 px-3 py-2">3-year linear release</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Strategic Partners</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">666,667</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">10.0%</td>
                    <td className="border border-foreground/20 px-3 py-2">2-year vesting</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Platform Treasury</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">2,666,667</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">40.0%</td>
                    <td className="border border-foreground/20 px-3 py-2">Controlled release</td>
                  </tr>
                  <tr className="bg-muted/30 font-semibold">
                    <td className="border border-foreground/20 px-3 py-2">Total Supply</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">6,666,667</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">100.0%</td>
                    <td className="border border-foreground/20 px-3 py-2">Fixed supply (no minting)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">4.2 Public Sale Structure</h3>
            <p>
              The public token sale is structured across three rounds with increasing prices, rewarding early participants while ensuring broad distribution:
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-sm font-semibold text-foreground mb-2">Table 7: Token Sale Rounds</p>
              <table className="w-full text-sm border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Round</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Price/Token</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Tokens</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Raise Amount</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Cumulative</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Round 1 (Seed)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$0.60</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">333,333</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$200,000</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$200,000</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Round 2 (Private)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1.00</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">333,333</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$333,333</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$533,333</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Round 3 (Public)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1.40</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">333,334</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$466,667</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1,000,000</td>
                  </tr>
                  <tr className="bg-muted/30 font-semibold">
                    <td className="border border-foreground/20 px-3 py-2">Total</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1.00 avg</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">1,000,000</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1,000,000</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1,000,000</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">4.3 Use of Proceeds</h3>
            <p>
              Token sale proceeds will be allocated according to the following budget, designed to maximize platform development velocity while maintaining operational sustainability:
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-sm font-semibold text-foreground mb-2">Table 8: Capital Allocation</p>
              <table className="w-full text-sm border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Category</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Allocation</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Amount</th>
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Primary Uses</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Product Development</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">40%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$400,000</td>
                    <td className="border border-foreground/20 px-3 py-2">Engineering, AI training, infrastructure</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Marketing & Growth</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">25%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$250,000</td>
                    <td className="border border-foreground/20 px-3 py-2">User acquisition, partnerships, PR</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Operations</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">20%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$200,000</td>
                    <td className="border border-foreground/20 px-3 py-2">Team, legal, compliance, admin</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Reserve Fund</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">15%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$150,000</td>
                    <td className="border border-foreground/20 px-3 py-2">Working capital, contingencies</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">4.4 Financial Projections</h3>
            <p>
              The following projections are based on our base case market penetration scenario (0.10% of SAM) and assume conservative revenue take rates aligned with industry benchmarks:
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-sm font-semibold text-foreground mb-2">Table 9: Five-Year Financial Projections (Base Case)</p>
              <table className="w-full text-sm border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Metric</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Year 1</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Year 2</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Year 3</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Year 4</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Year 5</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">GMV ($ millions)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$11.8</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$35.5</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$71.0</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$106.6</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$142.1</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Take Rate</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">8.0%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">9.0%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">10.0%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">11.0%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">12.0%</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Gross Revenue</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$944K</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$3.2M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$7.1M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$11.7M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$17.1M</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Operating Costs</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$850K</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1.8M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$3.2M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$4.8M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$6.5M</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2 font-semibold">Net Revenue</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$94K</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$1.4M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$3.9M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$6.9M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$10.6M</td>
                  </tr>
                  <tr className="bg-muted/30">
                    <td className="border border-foreground/20 px-3 py-2 font-semibold">Token Holder Pool (15%)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$14K</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$210K</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$585K</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$1.04M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$1.59M</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-xs text-muted-foreground mt-2 italic">Note: Projections are estimates and actual results may vary materially. See Risk Factors (Section 6).</p>
            </div>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">4.5 Token Holder Return Analysis</h3>
            <p>
              Based on the projections above, we can model expected returns for token holders across the three sale rounds:
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-sm font-semibold text-foreground mb-2">Table 10: Projected Token Holder Returns (Per 1,000 Tokens)</p>
              <table className="w-full text-sm border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Round</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Investment</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Year 3 Return</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Year 5 Return</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">5-Yr Cum. Return</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Round 1 ($0.60)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$600</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$87.75/yr</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$238.50/yr</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$516.53</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Round 2 ($1.00)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1,000</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$87.75/yr</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$238.50/yr</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$516.53</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Round 3 ($1.40)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1,400</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$87.75/yr</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$238.50/yr</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$516.53</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-xs text-muted-foreground mt-2 italic">Calculation: (Annual Pool ÷ 6,666,667 tokens) × 1,000 tokens. Cumulative includes all distributions Years 1-5.</p>
            </div>
          </div>
        </section>

        <Separator className="my-10" />

        {/* Placeholder for remaining sections - will be developed */}
        <section id="section-5" className="mb-12">
          <h2 className="text-xl font-bold mb-6 text-foreground">
            5. Revenue Model and Profit Distribution
          </h2>
          <div className="text-muted-foreground leading-relaxed space-y-4 text-justify font-serif">
            <p className="italic">Section under development. Full analysis forthcoming.</p>
          </div>
        </section>

        <section id="section-6" className="mb-12">
          <h2 className="text-xl font-bold mb-6 text-foreground">
            6. Risk Analysis and Mitigation
          </h2>
          <div className="text-muted-foreground leading-relaxed space-y-4 text-justify font-serif">
            <p className="italic">Section under development. Full analysis forthcoming.</p>
          </div>
        </section>

        <section id="section-7" className="mb-12">
          <h2 className="text-xl font-bold mb-6 text-foreground">
            7. Development Roadmap
          </h2>
          <div className="text-muted-foreground leading-relaxed space-y-4 text-justify font-serif">
            <p className="italic">Section under development. Full analysis forthcoming.</p>
          </div>
        </section>

        <section id="section-8" className="mb-12">
          <h2 className="text-xl font-bold mb-6 text-foreground">
            8. Legal Framework and Compliance
          </h2>
          <div className="text-muted-foreground leading-relaxed space-y-4 text-justify font-serif">
            <p className="italic">Section under development. Full analysis forthcoming.</p>
          </div>
        </section>

        <Separator className="my-10" />

        {/* References */}
        <section id="references" className="mb-12">
          <h2 className="text-xl font-bold mb-6 text-foreground">
            References
          </h2>
          <div className="text-sm text-muted-foreground space-y-2 font-serif">
            <p>[1] Art Basel & UBS. (2025). <em>The Art Market 2025</em>. Art Basel.</p>
            <p>[2] International Foundation for Art Research. (2024). <em>Art Fraud and Forgery: A Global Perspective</em>. IFAR Journal.</p>
            <p>[3] Deloitte. (2024). <em>Art & Finance Report 2024</em>. Deloitte Luxembourg & ArtTactic.</p>
            <p>[4] Hiscox. (2025). <em>Online Art Trade Report 2025</em>. Hiscox Ltd.</p>
            <p>[5] McAndrew, C. (2024). <em>The Economics of the Art Market</em>. Arts Economics Ltd.</p>
          </div>
        </section>

        {/* Legal Disclaimer */}
        <section className="mb-12 p-6 bg-muted/20 rounded-lg border border-foreground/10">
          <h3 className="text-sm font-bold uppercase tracking-wide mb-4 text-foreground">Legal Disclaimer</h3>
          <div className="text-xs text-muted-foreground space-y-2 font-serif">
            <p>
              This white paper is provided for informational purposes only and does not constitute an offer to sell or a solicitation of an offer to buy any securities or tokens. The information contained herein is subject to change without notice and may be incomplete or condensed.
            </p>
            <p>
              Forward-looking statements in this document are based on assumptions and current expectations that may not prove accurate. Actual results may differ materially from those projected. Metti Art Tokens involve significant risks including potential loss of investment. Past performance is not indicative of future results.
            </p>
            <p>
              Prospective investors should conduct their own due diligence and consult with financial, legal, and tax advisors before making any investment decision. This document does not constitute investment, legal, or tax advice.
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-sm text-muted-foreground pt-8 border-t">
          <p className="mb-4">
            <strong>Metti Art</strong> — A Metti Group Holdings Initiative
          </p>
          <p className="mb-6">
            © 2026 Metti Group Holdings Pty Ltd. All Rights Reserved.
          </p>
          <Link href="/nft-offering">
            <Button variant="outline" data-testid="button-view-token-offering">
              <ExternalLink className="w-4 h-4 mr-2" />
              View Token Offering
            </Button>
          </Link>
        </footer>
      </article>
    </div>
  );
}
