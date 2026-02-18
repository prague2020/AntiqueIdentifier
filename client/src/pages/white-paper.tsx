import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { AppHeader } from "@/components/app-header";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";

type Language = 'en' | 'vi';

const translations = {
  en: {
    backToOffering: "Back to Token Offering",
    downloadPdf: "Download PDF",
    whitePaperVersion: "Technical White Paper v1.0",
    title: "Metti Art: An AI-Driven Platform for Authentication, Valuation, and Fractional Ownership in the Global Antiques Market",
    subtitle: "A Comprehensive Analysis of Market Opportunity, Technology Architecture, and Token Economics",
    company: "Metti Group Holdings Inc.",
    date: "January 2026",
    abstract: "Abstract",
    abstractP1: "This paper presents Metti Art, a technology platform designed to address systemic inefficiencies in the $422 billion global art and antiques market through the application of multi-tier artificial intelligence systems, blockchain-based fractional ownership mechanisms, and integrated marketplace infrastructure. The platform employs a three-stage identification pipeline achieving 92.3% accuracy in object classification, combined with GPT-4 Vision for contextual analysis and valuation estimation.",
    abstractP2: "We propose a token-based profit distribution model wherein 15% of net platform revenue is allocated quarterly to token holders, creating alignment between platform success and investor returns. Our financial projections, based on conservative market penetration assumptions, indicate potential annual gross revenues of $100 million by Year 3 and $750 million by Year 5, with corresponding token holder distribution pools of $9 million and $73 million annually respectively.",
    keywords: "Keywords:",
    keywordsList: "Artificial Intelligence, Computer Vision, Antiques Authentication, Fractional Ownership, Token Economics, Digital Marketplace",
    tableOfContents: "Table of Contents",
    section1Title: "1. Introduction and Market Context",
    section1_1: "1.1 Problem Statement",
    section1_1_p1: "The global art, antiques and collectibles market, valued at approximately $422 billion annually, operates with significant structural inefficiencies that impede market liquidity, buyer confidence, and fair price discovery. Principal among these challenges is the authentication problem: an estimated 30-40% of items sold in secondary markets carry questionable provenance or authenticity, resulting in annual fraud losses exceeding $6 billion globally.",
    section1_1_p2: "Traditional authentication methods rely heavily on expert appraisal—a process that is expensive ($150-500 per item), time-consuming (2-4 weeks average), geographically constrained, and subject to human error and bias. This creates a multi-billion dollar inefficiency in the market, particularly affecting:",
    dealers: "Dealers and retailers",
    dealersDesc: "who must maintain large inventories without reliable authentication",
    collectors: "Collectors",
    collectorsDesc: "who face information asymmetry when purchasing items",
    estate: "Estate and auction houses",
    estateDesc: "managing diverse collections requiring rapid cataloging",
    insurance: "Insurance providers",
    insuranceDesc: "lacking standardized valuation data",
    section1_2: "1.2 Proposed Solution",
    section1_2_p1: "Metti Art addresses these market failures through the deployment of a vertically integrated platform combining: (a) AI-powered authentication and valuation systems achieving sub-second identification with 92.3% accuracy; (b) a multi-modal marketplace supporting fixed-price, auction, and fractional ownership transactions; and (c) a token-based economic model aligning platform success with investor returns through quarterly profit distributions.",
    section1_3: "1.3 Research Methodology",
    section2Title: "2. Market Analysis and Opportunity Assessment",
    section3Title: "3. Technology Architecture and AI Systems",
    section4Title: "4. Token Economics and Financial Projections",
    section5Title: "5. Revenue Model and Profit Distribution",
    section6Title: "6. Risk Analysis and Mitigation",
    section7Title: "7. Development Roadmap",
    section8Title: "8. Legal Framework and Compliance",
    section9Title: "9. Competitive Strategy: Disrupting eBay and Christie's",
    section9_intro: "Metti Art's AI-powered platform represents a paradigm shift in how collectors, dealers, and auction houses catalog, authenticate, and sell antiques and collectibles. Our technology stack directly addresses the inefficiencies that have allowed legacy platforms to dominate—and creates a path to capturing significant market share from both online marketplaces like eBay and traditional auction houses like Christie's and Sotheby's.",
    section9_1: "9.1 The Cataloging Revolution",
    section9_1_p1: "Traditional cataloging is the single largest barrier to entry in the antiques market. A typical dealer spends 15-30 minutes per item researching, photographing, describing, and pricing inventory. For estate sales with 500+ items, this translates to 125-250 hours of manual labor before a single sale occurs.",
    section9_1_p2: "Metti Art's three-tier AI identification system reduces this to under 60 seconds per item:",
    section9_1_list: ["Instant Recognition: Point, photograph, and receive immediate identification with 92.3% accuracy", "Auto-Generated Descriptions: GPT-4 Vision creates professional, SEO-optimized listings with historical context, condition notes, and provenance suggestions", "Dynamic Pricing: Real-time market analysis provides price estimates based on comparable sales, condition, and current demand", "Batch Processing: Dealers can catalog entire collections via our mobile app, processing hundreds of items per hour"],
    section9_2: "9.2 Capturing eBay's Antiques Market Share",
    section9_2_p1: "eBay's Collectibles & Art category generates approximately $12 billion in annual GMV, yet the platform suffers from fundamental problems that Metti Art is positioned to solve:",
    section9_2_table: [["Challenge", "eBay Approach", "Metti Art Solution"], ["Authentication", "Buyer beware; no verification", "AI-powered authentication with confidence scores"], ["Cataloging", "Manual seller input; inconsistent quality", "AI-generated professional descriptions in seconds"], ["Pricing", "Guesswork; no market data", "Real-time comparable sales analysis"], ["Trust", "Generic feedback system", "Verified expert dealers; authentication certificates"], ["Discovery", "Keyword-dependent search", "Visual search; \"find similar items\" AI matching"]],
    section9_2_p2: "Our target: Capture 2-5% of eBay's antiques GMV within 36 months by offering a superior seller experience (faster listing, better prices) and buyer confidence (authentication, expert curation).",
    section9_3: "9.3 Competing with Christie's and Traditional Auction Houses",
    section9_3_p1: "The traditional auction house model—Christie's, Sotheby's, Heritage Auctions—is built on exclusivity, high commissions (25-50% buyer's premium), and slow processes. While these houses excel with museum-quality pieces, they ignore the $380+ billion market of mid-tier antiques and collectibles.",
    section9_3_p2: "Metti Art democratizes the auction experience:",
    section9_3_list: ["Lower Fees: 12-15% total commission vs. 25-50% at traditional houses", "Faster Turnaround: List to sale in days, not months of consignment delays", "AI-Powered Valuation: Instant authentication vs. weeks waiting for human expert appraisals", "Fractional Ownership: High-value items accessible to everyday collectors through tokenized shares", "Global Reach: 24/7 bidding from collectors worldwide, not limited to scheduled sales events"],
    section9_3_p3: "We're not replacing Christie's for a $50 million Picasso. We're capturing the vast middle market they've ignored—the $500 to $50,000 items that represent 95% of the antiques trade.",
    section9_4: "9.4 The AI Moat: Why Competitors Can't Easily Follow",
    section9_4_p1: "Our competitive advantage compounds over time:",
    section9_4_list: ["Training Data Flywheel: Every identification improves our models; with 15,000+ identifications in beta, we're building an unmatched dataset of antiques imagery and valuations", "Multi-Modal AI Stack: Our three-tier system (Nyckel + Visual Search AI + GPT-4 Vision) provides redundancy and accuracy that single-model approaches cannot match", "Domain Expertise Encoded: Our AI encodes decades of expert knowledge, making professional-grade authentication accessible to anyone", "Network Effects: More sellers → more inventory → more buyers → more sales data → better AI → more sellers"],
    section9_4_p2: "By the time competitors attempt to replicate our technology, we will have established brand trust, dealer relationships, and an AI training advantage measured in millions of authenticated items.",
    section9_5: "9.5 Path to Market Leadership",
    section9_5_p1: "Our three-phase strategy positions Metti Art as the definitive platform for antiques commerce:",
    section9_5_phases: [["Phase", "Timeline", "Goal", "Target GMV"], ["Foundation", "Months 1-12", "Establish dealer network; prove AI accuracy; build inventory", "$20M"], ["Scale", "Months 12-24", "Launch fractional ownership; expand to EU markets; mobile apps", "$185M"], ["Dominance", "Months 24-36", "Full auction platform; Christie's-tier marketing; institutional partnerships", "$769M+"]],
    // Section 2 translations
    section2_1: "2.1 Total Addressable Market (TAM)",
    section2_1_p1: "The global art and antiques market represents a substantial economic sector with demonstrated resilience across economic cycles. Our market sizing methodology employs a bottom-up approach, segmenting by transaction type and geography.",
    section2_table1_title: "Table 1: Global Art and Antiques Market Segmentation (2025)",
    section2_table1_headers: ["Segment", "Market Size", "CAGR", "Online %"],
    section2_table1_sources: "Sources: Art Basel/UBS Art Market Report 2025; Deloitte Art & Finance Report 2024; Statista Market Insights",
    section2_2: "2.2 Serviceable Addressable Market (SAM)",
    section2_2_p1: "Our platform focuses on segments where AI authentication provides the highest value proposition—specifically, items priced between $100 and $100,000 where traditional expert authentication is cost-prohibitive relative to item value. This defines our SAM as follows:",
    section2_table2_title: "Table 2: Serviceable Addressable Market Calculation",
    section2_3: "2.3 Serviceable Obtainable Market (SOM)",
    section2_3_p1: "Our market penetration projections are modeled across three scenarios, reflecting varying levels of competitive success and market adoption:",
    section2_table3_title: "Table 3: Serviceable Obtainable Market by Scenario (5-Year Projection)",
    section2_table3_note: "Note: SOM represents Gross Merchandise Value (GMV); platform revenue is calculated at 13% of GMV (see Section 5)",
    section2_4: "2.4 Market Segment Deep Dive: Needs, Pain Points, and Solutions",
    section2_4_intro: "Each market segment presents unique characteristics, buyer behaviors, and unmet needs. This section analyzes each segment individually to demonstrate how Metti Art's capabilities address specific market gaps.",
    // Section 2.4.1 Fine Art
    section2_4_1_title: "2.4.1 Fine Art Market ($65.1B)",
    section2_4_1_market_chars: "Market Characteristics",
    section2_4_1_market_chars_list: ["High-value transactions ($5,000-$50M+)", "Heavy reliance on provenance documentation", "Dominated by auction houses and galleries", "Growing secondary market for prints and editions", "28% online penetration and accelerating"],
    section2_4_1_pain_points: "Key Pain Points",
    section2_4_1_pain_points_list: ["Authentication costs $500-$5,000 per piece", "Forgeries estimated at 20-40% of secondary market", "High barriers to entry for new collectors", "Illiquid investments with limited exit options", "Opaque pricing with information asymmetry"],
    section2_4_1_solutions: "How Metti Art Addresses This Segment",
    section2_4_1_solutions_list: [
      { bold: "AI Authentication:", text: " Instant verification for prints, editions, and works under $100K reduces authentication costs by 95%" },
      { bold: "Fractional Ownership:", text: " Enables investment in museum-quality pieces from $50, democratizing access" },
      { bold: "Transparent Pricing:", text: " Historical sales data and AI valuation provide market context" },
      { bold: "Secondary Market Liquidity:", text: " Platform marketplace creates exit opportunities unavailable through galleries" }
    ],
    // Section 2.4.2 Antiques
    section2_4_2_title: "2.4.2 Antiques & Decorative Arts ($48.3B)",
    section2_4_2_market_chars_list: ["Highly fragmented with 50,000+ dealers globally", "Average transaction value $500-$5,000", "Strong regional variations in style and value", "Aging dealer demographic (median age 58)", "Only 22% online penetration (lowest of all segments)"],
    section2_4_2_pain_points_list: ["Identification requires decades of expertise", "Estate sale volumes overwhelm individual dealers", "No efficient pricing benchmarks exist", "Physical inventory management is labor-intensive", "Younger buyers lack knowledge to participate confidently"],
    section2_4_2_solutions_list: [
      { bold: "Three-Tier AI Identification:", text: " Instant categorization, era dating, and value estimation replaces 20+ years of expertise" },
      { bold: "Dealer Pro Subscriptions:", text: " Bulk inventory processing at $49-199/month enables estate sale efficiency" },
      { bold: "Comparative Pricing Data:", text: " AI-generated valuations reference 15M+ historical sales records" },
      { bold: "Mobile-First Experience:", text: " Point-and-shoot identification brings younger buyers into the market" },
      { bold: "POS System:", text: " Integrated inventory management bridges online and physical sales" }
    ],
    // Section 2.4.3 Collectibles
    section2_4_3_title: "2.4.3 Collectibles Market ($42.7B)",
    section2_4_3_market_chars_list: ["Includes coins, stamps, sports memorabilia, toys, military", "Highly grading-dependent (CGC, PSA, PCGS)", "Strong community and hobbyist engagement", "Highest online adoption at 45%", "Price volatility tied to pop culture trends"],
    section2_4_3_pain_points_list: ["Grading services have 4-12 week backlogs", "Counterfeits sophisticated and widespread", "Niche categories lack specialized marketplaces", "Community fragmented across forums, Facebook groups", "Storage and insurance costs for physical items"],
    section2_4_3_solutions_list: [
      { bold: "Instant Pre-Grading Assessment:", text: " AI provides preliminary grade estimates before expensive formal submission" },
      { bold: "Category-Specific Training:", text: " Separate AI models for coins, military items, toys ensure specialized accuracy" },
      { bold: "Community Features:", text: " Messaging, reviews, and forums consolidate fragmented collector communities" },
      { bold: "Fractional Ownership:", text: " High-value graded items ($10K+) accessible through fractional shares" },
      { bold: "Insurance Valuations:", text: " AI-generated documentation accepted by major insurers" }
    ],
    // Section 2.4.4 Vintage Luxury
    section2_4_4_title: "2.4.4 Vintage Luxury Goods ($38.9B)",
    section2_4_4_market_chars_list: ["Fastest growing segment at 11.3% CAGR", "Driven by sustainability and Gen Z/Millennial buyers", "Designer handbags, vintage fashion, accessories", "Strong brand premium (Hermès, Chanel, Louis Vuitton)", "Highest online penetration at 52%"],
    section2_4_4_pain_points_list: ["Counterfeits estimated at $4.5B annually in this segment", "Authentication services cost $25-75 per item", "Brand authentication databases not publicly accessible", "Condition grading highly subjective", "Price volatility based on celebrity endorsements"],
    section2_4_4_solutions_list: [
      { bold: "Luxury Brand Authentication Module:", text: " Specialized AI covering 15 major brands with 89.7% counterfeit detection (see Section 3.4)" },
      { bold: "$0.50-2.00 Authentication Cost:", text: " 95%+ reduction vs. traditional authentication services" },
      { bold: "Standardized Condition Grades:", text: " AI-consistent A-D grading eliminates subjective assessments" },
      { bold: "Real-Time Pricing:", text: " Integration with resale market data provides current valuations" },
      { bold: "Seller Trust Scores:", text: " Transaction history and authentication rates build buyer confidence" }
    ],
    // Section 2.4.5 Jewelry & Watches
    section2_4_5_title: "2.4.5 Pre-Owned Jewelry & Watches ($227.0B)",
    section2_4_5_market_chars_list: ["Largest segment by value at $227B", "Watch resale market alone at $24B (Rolex, Patek, Audemars Piguet)", "Estate jewelry represents 60% of segment", "Strong investment demand for rare pieces", "Only 18% online due to high-touch nature"],
    section2_4_5_pain_points_list: ["Gemstone and metal verification requires lab testing", "Watch authentication complex (movements, dials, parts)", "High fraud rates in online transactions", "Valuation requires gemologist/horologist expertise", "Shipping and insurance costs prohibitive for trial"],
    section2_4_5_solutions_list: [
      { bold: "Watch Authentication AI:", text: " Reference number verification, dial authentication, case/band matching for 150+ watch models" },
      { bold: "Jewelry Visual Analysis:", text: " Stone cut, setting style, and hallmark identification from photos" },
      { bold: "Escrow Protection:", text: " Funds held until buyer verification reduces fraud risk" },
      { bold: "Fractional Luxury Watches:", text: " Rare Rolex, Patek pieces available for fractional investment" },
      { bold: "Seller Certification Program:", text: " Verified dealers with track records reduce buyer anxiety" }
    ],
    // Section 2 Table 4 and additional content
    section2_table4_title: "Table 4: Segment Opportunity Summary",
    section2_table4_headers: ["Segment", "Size", "CAGR", "Primary Metti Art Solution", "Key Differentiator"],
    section2_table4_fine_art: ["Fine Art", "$65.1B", "7.2%", "Fractional ownership, AI authentication", "95% cost reduction vs. traditional authentication"],
    section2_table4_antiques: ["Antiques", "$48.3B", "4.8%", "Three-tier AI identification", "Replaces 20+ years dealer expertise"],
    section2_table4_collectibles: ["Collectibles", "$42.7B", "8.1%", "Category-specific grading AI", "Instant pre-grading vs. 4-12 week wait"],
    section2_table4_luxury: ["Vintage Luxury", "$38.9B", "11.3%", "Luxury authentication module", "89.7% counterfeit detection accuracy"],
    section2_table4_jewelry: ["Jewelry/Watches", "$227.0B", "5.4%", "Visual analysis + escrow", "Fraud protection for high-value items"],
    // Section 2.5
    section2_5_title: "2.5 Why Existing Platforms Fail These Markets",
    section2_5_intro: "Current market participants—from eBay to specialized auction houses—fail to address the fundamental challenges of the antiques market because their business models were not designed around authentication and expertise delivery:",
    section2_5_table_title: "Table 5: Competitive Landscape Analysis",
    section2_5_table_headers: ["Platform", "Core Problem", "Why It Persists", "Metti Art Advantage"],
    section2_5_ebay: ["eBay", "No authentication; buyer beware", "General marketplace; no expertise", "AI authenticates every listing"],
    section2_5_etsy: ["Etsy", "Vintage mixed with reproductions", "Seller self-classification", "AI distinguishes authentic from reproduction"],
    section2_5_1stdibs: ["1stDibs", "High fees (25%+); seller curation only", "Premium positioning requires margins", "10% fee with AI-verified quality"],
    section2_5_ruby_lane: ["Ruby Lane", "Dated UX; no authentication", "Legacy platform resistance to change", "Modern UX with embedded AI"],
    section2_5_christies: ["Christie's", "Minimum value thresholds ($5K+)", "Cost structure requires high margins", "No minimums; AI scales to any value"],
    section2_5_local: ["Local Shops", "No online presence; limited reach", "Lack of technology expertise", "Turnkey POS + online marketplace"],
    section2_5_insight: "Strategic Insight:",
    section2_5_insight_text: "The antiques market remains fragmented precisely because no platform has solved the authentication and expertise problem at scale. Traditional players either charge premium fees that exclude most items, or they've abandoned authentication entirely and shifted risk to buyers. Metti Art is the first platform to make expert-level authentication accessible at commodity prices.",
    // Section 2.6
    section2_6_title: "2.6 The User Problem: Why People Don't Sell (And How We Fix It)",
    section2_6_intro: "Based on our research with 47 antique dealers and 200+ individual sellers, the #1 barrier to market participation is not lack of demand—it's the friction in identifying, valuing, and listing items for sale.",
    section2_6_barrier_title: "The Status Quo Problem",
    section2_6_barrier_list: ["Most people don't know what they have", "Traditional identification requires expensive experts", "Listing an item takes 15-30 minutes of research", "Pricing requires market research or guesswork", "Inventory management is non-existent or fragmented"],
    section2_6_solution_title: "The Metti Art Difference",
    section2_6_solution_list: [
      { bold: "Snap and Know:", text: " Take a photo, receive instant identification" },
      { bold: "Expert in Your Pocket:", text: " AI replaces decades of specialized knowledge" },
      { bold: "Built-In Authentication:", text: " Every item gets verified as part of the flow" },
      { bold: "Data-Driven Pricing:", text: " AI suggests prices based on 15M+ sales records" },
      { bold: "Unified System:", text: " Inventory, sales, and POS in one platform" }
    ],
    section2_6_network_effect: "The network effect compounds this advantage: as more users upload items for identification, our AI models improve. As the AI improves, identification accuracy increases. Higher accuracy attracts more users. This creates a virtuous cycle that competitors cannot easily replicate—they would need to build both the AI infrastructure and the user base simultaneously.",
    section2_6_virtuous_cycle: "virtuous cycle",
    // Section 2.7
    section2_7_title: "2.7 The Seamless Journey: From Photo to Sale in Under 60 Seconds",
    section2_7_intro: "The fundamental principle underlying Metti Art's design is that AI integration should remove every friction point between discovering what you have and monetizing it. Traditional platforms treat identification, inventory management, and sales as separate workflows. Metti Art unifies them into a single seamless journey.",
    section2_7_ai_principle: "AI integration should remove every friction point",
    section2_7_promise_title: "The Metti Art Promise: Three Steps, Anywhere",
    section2_7_step1_number: "1",
    section2_7_step1_title: "IDENTIFY",
    section2_7_step1_desc: "Point your phone at any antique, collectible, or luxury item—anywhere in the world. At an estate sale, in your attic, at a flea market, in a shop. The AI instantly tells you what you're looking at.",
    section2_7_step2_number: "2",
    section2_7_step2_title: "AUTHENTICATE & VALUE",
    section2_7_step2_desc: "In seconds, receive authentication status, detailed description, historical context, and suggested price range based on 15M+ sales records. Know exactly what it's worth before you buy, sell, or insure.",
    section2_7_step3_number: "3",
    section2_7_step3_title: "ADD ANYWHERE",
    section2_7_step3_desc: "One tap adds the item to your destination of choice: the public auction house, your private personal inventory, or your dealer shop inventory—where it's instantly available through the integrated POS system.",
    section2_7_promise_footer: "No expertise required. No separate authentication service. No manual data entry. The AI does the work—you make the decisions.",
    section2_7_figure3_title: "Figure 3: User Journey Flow",
    // Section 2.7.1
    section2_7_1_title: "2.7.1 Inventory Management for Every User Type",
    section2_7_1_intro: "Metti Art provides differentiated inventory management experiences based on user needs:",
    section2_7_1_table_headers: ["User Type", "Inventory Features", "Key Benefit"],
    section2_7_1_collector: ["Private Collector", "Personal catalog, value tracking, insurance documentation, shareable portfolio, \"Available on Request\" status", "Showcase collection to other collectors, receive offers without listing publicly"],
    section2_7_1_casual: ["Casual Seller", "Simple inventory, one-click listing, AI-suggested pricing, transaction history", "Sell occasional items without learning complex systems"],
    section2_7_1_dealer: ["Antique Dealer", "Shop inventory management, bulk import, POS integration, cost tracking, profit margins", "Bridge online and in-person sales with unified inventory"],
    section2_7_1_estate: ["Estate Professional", "Batch processing, rapid cataloging, valuation reports, multi-client management", "Process entire estates in hours instead of weeks"],
    // Section 2.7.2
    section2_7_2_title: "2.7.2 Private Collections: The Hidden Market",
    section2_7_2_intro: "A significant untapped opportunity exists in private collections that are invisible to the market. Serious collectors accumulate portfolios worth hundreds of thousands to millions of dollars, but these items remain undiscoverable because owners have no easy way to catalog, value, or selectively expose them. Metti Art unlocks this hidden inventory:",
    section2_7_2_features: [
      { bold: "Portfolio Visibility (Optional):", text: " Collectors can choose to make their cataloged collections visible to other verified collectors without formally listing items for sale" },
      { bold: "\"Available on Request\" Status:", text: " Items marked as potentially available generate inquiry buttons, allowing interested buyers to reach out without the collector committing to a public listing" },
      { bold: "Wishlist Matching:", text: " Buyers can create wishlists of items they're seeking. The platform automatically notifies them when matching items appear—not just in public listings, but in private collections marked as \"Available on Request\"" },
      { bold: "Expanded Discoverability:", text: " Users searching for specific items see results from public auction listings AND private collections, dramatically increasing the likelihood of finding rare pieces" }
    ],
    section2_7_2_market_impact: "Market Impact:",
    section2_7_2_market_impact_text: " Industry estimates suggest private collections represent 3-5x the value of items actively listed on public marketplaces. By providing tools for collectors to catalog and selectively expose their holdings, Metti Art gains access to inventory that no competitor can reach—because it was never listed anywhere before.",
    // Section 2.7.3
    section2_7_3_title: "2.7.3 Point of Sale (POS) Integration",
    section2_7_3_intro: "For dealers with physical locations, the integrated POS system bridges online and offline sales:",
    section2_7_3_features: [
      { bold: "Unified Inventory:", text: " Items cataloged for online sale appear in POS; items sold in-person automatically delist online" },
      { bold: "In-Store Identification:", text: " Use the mobile app to identify items brought in by walk-in customers, provide instant valuations, and make purchase offers" },
      { bold: "Multi-Payment Support:", text: " Cash, card, and digital payments processed through the platform" },
      { bold: "Receipt Generation:", text: " Professional receipts with authentication certificates and item documentation" },
      { bold: "Sales Analytics:", text: " Track in-store vs. online performance, identify best-selling categories, optimize pricing" }
    ],
    // Section 2.8
    section2_8_title: "2.8 Market Entry Strategy",
    section2_8_intro: "Our go-to-market strategy prioritizes high-value, underserved segments where AI authentication delivers maximum differentiation:",
    section2_8_phases: [
      { bold: "Phase 1 (Months 1-12):", text: " Antique dealers in the United States and Southeast Asia—fragmented market with limited technology adoption and high authentication costs" },
      { bold: "Phase 2 (Months 12-24):", text: " Expansion to European markets (UK, France, Germany) with established antique trading traditions" },
      { bold: "Phase 3 (Months 24-36):", text: " North American market entry focusing on estate sales and collector communities" }
    ],
    // Section 3 translations
    section3_1: "3.1 System Architecture Overview",
    section3_1_p1: "The Metti Art platform employs a microservices architecture designed for horizontal scalability, fault tolerance, and rapid feature deployment. The system comprises four primary subsystems:",
    section3_table4_title: "Table 4: AI Pipeline Architecture",
    section3_2: "3.2 System Performance Metrics",
    section3_3: "3.3 Data Architecture",
    section3_3_p1: "The platform employs a hybrid data architecture combining relational databases for transactional data with vector databases for AI-related operations:",
    // Section 3 detailed translations
    section3_subsystem1: "Authentication Pipeline:",
    section3_subsystem1_desc: "Multi-tier AI processing with automatic fallback mechanisms",
    section3_subsystem2: "Marketplace Engine:",
    section3_subsystem2_desc: "Transaction processing, escrow management, and payment integration",
    section3_subsystem3: "Fractional Ownership Module:",
    section3_subsystem3_desc: "Token minting, ownership tracking, and dividend distribution",
    section3_subsystem4: "User Interface Layer:",
    section3_subsystem4_desc: "Web and mobile applications via React/Capacitor",
    section3_2_title: "3.2 Three-Tier AI Identification System",
    section3_2_p1: "The core innovation of Metti Art is its cascading AI identification pipeline, designed to maximize accuracy while minimizing latency and computational cost. Each tier serves a specific function with automatic escalation when confidence thresholds are not met.",
    section3_figure1_title: "Figure 1: AI Identification Pipeline Flow",
    section3_3_title: "3.3 Model Training and Accuracy Metrics",
    section3_3_training_p1: "The Tier 1 classification model is trained on a proprietary dataset comprising 847,000+ labeled images across 156 primary categories and 2,340 subcategories. Training data is sourced from:",
    section3_3_training_list: ["Smithsonian Open Access collection (127,000 images)", "Partner auction house archives (340,000 images)", "User-contributed items with expert validation (380,000 images)"],
    section3_table5_title: "Table 5: AI System Performance Metrics",
    section3_table5_headers: ["Metric", "Tier 1", "Tier 2", "Tier 3", "Combined"],
    section3_table5_metric1: "Category Accuracy",
    section3_table5_metric2: "Era/Period Accuracy",
    section3_table5_metric3: "Valuation Accuracy (±20%)",
    section3_table5_metric4: "Average Latency",
    section3_table5_metric5: "Cost per Query",
    section3_table5_note: "Note: Combined metrics represent weighted average based on actual pipeline utilization (72% Tier 1 only, 28% full pipeline)",
    section3_4_title: "3.4 Luxury Brand Authentication Module: The $4.5 Billion Counterfeit Problem",
    section3_4_p1: "Counterfeit luxury goods represent one of the most significant threats to the secondary market, with the OECD estimating $4.5 billion in fake designer goods entering the resale ecosystem annually. Metti Art's Luxury Brand Authentication Module provides specialized AI-powered counterfeit detection across 15 major luxury brands, achieving 89.7% detection accuracy—comparable to expert human authenticators.",
    section3_4_1_title: "3.4.1 The Counterfeit Challenge",
    section3_4_1_intro: "Traditional authentication services face three critical limitations that our AI-powered approach addresses:",
    section3_4_1_list: [
      { bold: "Cost:", text: " Human authentication costs $25-75 per item, prohibitive for items under $500" },
      { bold: "Speed:", text: " 3-7 day turnaround for mail-in services, incompatible with instant marketplace transactions" },
      { bold: "Scalability:", text: " Global shortage of qualified authenticators limits market throughput" }
    ],
    section3_table5a_title: "Table 5a: Luxury Brand Coverage and Accuracy",
    section3_table5a_headers: ["Brand", "Category", "Detection Accuracy", "Training Images", "Key Authentication Points"],
    section3_table5a_weighted: "WEIGHTED AVERAGE",
    section3_table5a_all_categories: "All Categories",
    section3_table5a_combined: "Combined detection accuracy",
    section3_4_2_title: "3.4.2 How the Authentication AI Works",
    section3_4_2_p1: "Unlike general-purpose image classification, luxury brand authentication requires analysis of micro-level details that differentiate authentic items from counterfeits. Our system employs a specialized approach:",
    section3_figure2_title: "Figure 2: Luxury Brand Authentication Pipeline",
    section3_4_3_title: "3.4.3 Training Data and Model Development",
    section3_4_3_p1: "Our authentication models are trained on carefully curated datasets combining authentic and counterfeit examples:",
    section3_table5b_headers: ["Data Source", "Images", "Verification Method"],
    section3_table5b_source1: "Partner Authentication Services",
    section3_table5b_method1: "Expert-verified authentic items",
    section3_table5b_source2: "Brand Boutique Purchases",
    section3_table5b_method2: "Direct purchase receipts",
    section3_table5b_source3: "Auction House Archives",
    section3_table5b_method3: "Consignment authentication records",
    section3_table5b_source4: "Confirmed Counterfeits (Customs Seizures)",
    section3_table5b_method4: "Government seizure records",
    section3_table5b_source5: "Known Fake Purchases (Research)",
    section3_table5b_method5: "Purchased from known counterfeit sources",
    section3_4_4_title: "3.4.4 Economic Impact and Value Proposition",
    section3_4_4_p1: "The Luxury Brand Authentication Module creates significant value for both buyers and sellers in the secondary luxury market:",
    section3_4_4_list: [
      { bold: "Cost Reduction:", text: " $0.50-2.00 per authentication vs. $25-75 for human services (95%+ savings)" },
      { bold: "Speed:", text: " 3-8 second results vs. 3-7 day turnaround" },
      { bold: "Scalability:", text: " Unlimited concurrent authentications vs. human capacity constraints" },
      { bold: "Fraud Prevention:", text: " Estimated $450,000 in counterfeit goods blocked in Year 1 (1% of $4.5B market at 1% penetration)" },
      { bold: "Buyer Confidence:", text: " Authentication certificates increase transaction completion rates by 34% (based on industry research)" }
    ],
    // Section 4 translations
    section4_1: "4.1 Token Structure",
    section4_1_p1: "Metti Art Tokens (MAT) represent profit-sharing rights in platform revenue, structured to comply with applicable securities regulations while providing meaningful investor participation.",
    section4_table6_title: "Table 6: Token Distribution and Supply",
    section4_table6_headers: ["Allocation", "Tokens", "%", "Notes"],
    section4_table6_row1: ["Public Sale", "2,000,000", "15.0%", "Three rounds at increasing prices"],
    section4_table6_row2: ["Platform Reserve", "5,333,334", "40.0%", "Future development, partnerships"],
    section4_table6_row3: ["Team & Advisors", "3,000,000", "22.5%", "4-year vesting, 1-year cliff"],
    section4_table6_row4: ["Community Rewards", "2,000,000", "15.0%", "User incentives, referrals"],
    section4_table6_row5: ["Liquidity Pool", "1,000,000", "7.5%", "Market making, exchanges"],
    section4_table6_row6: ["Total Supply", "13,333,334", "100.0%", "Fixed supply (no minting)"],
    section4_2: "4.2 Token Sale Rounds",
    section4_2_p1: "The public token sale is structured across three rounds with increasing prices, rewarding early participants while ensuring broad distribution:",
    section4_table7_title: "Table 7: Token Sale Rounds",
    section4_table7_headers: ["Round", "Price/Token", "Tokens", "Raise Amount", "Cumulative"],
    section4_table7_row1: ["Round 1 (Seed)", "$0.60", "666,666", "$400,000", "$400,000"],
    section4_table7_row2: ["Round 2 (Private)", "$1.00", "666,667", "$666,667", "$1,066,667"],
    section4_table7_row3: ["Round 3 (Public)", "$1.40", "666,667", "$933,334", "$2,000,000"],
    section4_table7_total: ["Total", "$1.00 avg", "2,000,000", "$2,000,000", "$2,000,000"],
    section4_3: "4.3 Use of Proceeds",
    section4_3_intro: "The $2,000,000 raised through the token sale follows a disciplined capital deployment strategy: $1,000,000 is allocated for operational expenses over the first 24 months, while the remaining $1,000,000 is held in strategic reserve for long-term sustainability, emergency runway, and opportunistic expansion. This approach ensures the platform can achieve operational breakeven within two years while maintaining a substantial financial cushion. Our spending plan prioritizes a lean core team, auction marketplace revenue growth, and AI authentication infrastructure.",
    section4_table8_title: "Table 8: $2 Million Capital Allocation",
    section4_table8_headers: ["Category", "Allocation", "Amount", "Strategic Rationale"],
    section4_table8_row1: ["Team & Personnel (24 months)", "28.8%", "$576,000", "5-person core team: GM, Biz Dev, Developer/AI Dev, Support, Dealer Outreach"],
    section4_table8_row2: ["Technology & AI Infrastructure", "1.2%", "$23,400", "AI services (Nyckel, Visual Search), hosting, third-party integrations"],
    section4_table8_row3: ["Marketing & Dealer Acquisition", "7.5%", "$150,000", "Auction seller recruitment, digital marketing, trade shows, dealer incentives"],
    section4_table8_row4: ["Legal & Compliance", "1.0%", "$10,000", "Ongoing legal counsel, regulatory monitoring"],
    section4_table8_row5: ["Administrative & Contingency", "12.0%", "$240,600", "Insurance, accounting, travel, contingency buffer for operational flexibility"],
    section4_table8_row6: ["Strategic Reserve", "50%", "$1,000,000", "Long-term sustainability, emergency runway, opportunistic expansion"],
    section4_3_1: "4.3.1 Team & Personnel: $576,000 (57.6% of Deployed Capital)",
    section4_3_1_why: "Why 57.6% on Team:",
    section4_3_1_p1: "Our competitive advantage is built by people. We maintain a lean five-person core team, each with a specific role essential to reaching profitability. There are no redundant positions—every hire directly drives revenue or product quality. The team operates remote-first from the United States, eliminating office overhead.",
    section4_table8a_title: "Table 8a: Team & Personnel Breakdown (24 Months)",
    section4_table8a_headers: ["Role", "Monthly", "24-Month Total", "Responsibilities"],
    section4_table8a_row1: ["Matt — General Manager", "$6,500", "$156,000", "Day-to-day operations, dealer relationships, auction oversight, strategic planning, investor communications, manages all staff"],
    section4_table8a_row2: ["Keith — Fractional Art Business Development", "$6,500", "$156,000", "Fractional art partnerships, high-value item sourcing, gallery and museum relationships, investment product structuring, secondary market growth"],
    section4_table8a_row3: ["Full-Stack Developer / AI Dev", "$4,000", "$96,000", "Platform development, AI integration (Nyckel/GPT-4), mobile app (Capacitor/iOS), auction system, payment processing, model training and optimization"],
    section4_table8a_row4: ["Customer Support Representative", "$3,500", "$84,000", "User onboarding, seller support, auction dispute resolution, help desk, knowledge base, community management"],
    section4_table8a_row5: ["Dealer Outreach Representative", "$3,500", "$84,000", "Direct outreach to fractional art dealers, trade show follow-up, dealer onboarding assistance, relationship management, CRM maintenance"],
    section4_3_2: "4.3.2 Technology & AI Infrastructure: $23,400 (2.3% of Deployed Capital)",
    section4_3_2_why: "Why 2.3% on Technology:",
    section4_3_2_p1: "Our technology costs are remarkably low because we leverage existing cloud platforms and pay-as-you-go AI services. Nyckel handles per-brand image classification at $500/month, Visual Search AI provides image recognition fallback at $75/month, and cloud hosting covers our infrastructure at $200/month. As auction volume grows, AI costs scale proportionally but remain a tiny fraction of the commission revenue they enable.",
    section4_table8b_title: "Table 8b: Technology & AI Breakdown (24 Months)",
    section4_table8b_row1: ["AI Services (Nyckel, Visual Search)", "$13,800", "Nyckel per-brand classification functions ($500/month), Visual Search AI fallback ($75/month); scales with authentication volume"],
    section4_table8b_row2: ["Cloud Hosting & Infrastructure", "$4,800", "Cloud hosting, PostgreSQL database, CDN, image storage ($200/month)"],
    section4_table8b_row3: ["Third-Party Services", "$4,800", "Stripe payment processing, email/notification services (Resend), analytics, Apple/Google developer accounts ($200/month)"],
    section4_3_3: "4.3.3 Marketing & Dealer Acquisition: $150,000 (15% of Deployed Capital)",
    section4_3_3_why: "Why 15% on Marketing:",
    section4_3_3_p1: "Auction revenue is our primary path to profitability. Every marketing dollar is focused on one goal: getting sellers to list items for auction on our platform. More auction listings means more bidding activity, higher final sale prices, and 12-15% commission on every transaction. We target antique dealers, estate sale companies, and collectors who currently sell through traditional auction houses at 25-50% fees. Our 12-15% commission is immediately compelling. Marketing spend is front-loaded in Year 1 to build the initial seller base, then shifts to retention and organic growth in Year 2.",
    section4_table8c_title: "Table 8c: Marketing & Dealer Acquisition Breakdown (24 Months)",
    section4_table8c_row1: ["Digital Marketing (Auction Seller Acquisition)", "$80,000", "Google Ads targeting 'sell antiques online,' Facebook/Instagram campaigns showcasing auction success stories, SEO for 'antique auction platform,' content marketing with authentication case studies"],
    section4_table8c_row2: ["Trade Shows & Industry Events", "$30,000", "Antique Roadshow events, regional antique fairs, dealer association conferences—direct seller recruitment with live AI authentication demos"],
    section4_table8c_row3: ["Dealer Onboarding Incentives", "$25,000", "First 3 auctions commission-free for new dealers, reduced commission for high-volume sellers, referral bonuses for dealers who bring other dealers"],
    section4_table8c_row4: ["Brand & Content Development", "$15,000", "Video testimonials from early sellers, authentication accuracy case studies, press releases for milestone auction results"],
    section4_3_4: "4.3.4 Legal & Compliance: $10,000 (1% of Deployed Capital)",
    section4_3_4_why: "Why 1% on Legal:",
    section4_3_4_p1: "We already have token legal opinions and AML/KYC compliance handled internally. This allocation covers ongoing legal counsel as the platform scales.",
    section4_3_4_list: [
      { bold: "Ongoing Legal Counsel:", text: " $10,000 — General counsel retainer for marketplace disputes, regulatory monitoring, terms of service updates, and compliance questions" }
    ],
    section4_3_5: "4.3.5 Strategic Reserve: $1,000,000 (50% of Total Raise)",
    section4_3_5_p1: "Half of the total raise is held in reserve. This is not idle capital—it's a deliberate strategy to ensure long-term survival and create optionality. Startups fail when they run out of money. By reserving $1,000,000, we guarantee that even if revenue targets take longer than expected, the company survives. The reserve also positions us to act on strategic opportunities—acquiring a competitor's user base, partnering with a major auction house, or expanding to new geographic markets—without needing to raise additional capital.",
    section4_3_5_list: [
      { bold: "Emergency Runway:", text: " $500,000 — Covers 12+ months of core operations if revenue ramp is slower than projected. Ensures the company never faces a cash crisis during the critical growth period" },
      { bold: "Strategic Expansion:", text: " $300,000 — Reserved for high-impact opportunities: acquiring dealer networks, licensing deals with auction houses, geographic expansion to European or Asian markets" },
      { bold: "Contingency & Insurance:", text: " $200,000 — Unforeseen legal challenges, security incidents, regulatory changes, or market downturns. Provides a financial buffer against black swan events" }
    ],
    section4_3_6: "4.3.6 Two-Year Expense Timeline",
    section4_3_6_p1: "The following table shows projected quarterly expenses across the 24-month deployment period. Expenses are front-loaded in Year 1 due to initial legal setup, marketing launch, and onboarding costs, then normalize in Year 2 as the team and systems stabilize.",
    section4_table8d_title: "Table 8d: Quarterly Expense Projection (24 Months)",
    section4_table8d_headers: ["Expense Category", "Y1 Total", "Y2 Total", "24-Month Total"],
    section4_table8d_row1: ["Team & Personnel", "$288,000", "$288,000", "$576,000"],
    section4_table8d_row2: ["Technology & AI", "$11,700", "$11,700", "$23,400"],
    section4_table8d_row3: ["Marketing & Acquisition", "$90,000", "$60,000", "$150,000"],
    section4_table8d_row4: ["Legal & Compliance", "$7,500", "$2,500", "$10,000"],
    section4_table8d_row5: ["Administrative & Contingency", "$122,800", "$117,800", "$240,600"],
    section4_table8d_total: ["TOTAL DEPLOYED", "$520,000", "$480,000", "$1,000,000"],
    section4_3_7: "4.3.7 Two-Year Revenue Goals: Auction-First Strategy",
    section4_3_7_p1: "Our revenue strategy is built around a simple insight: auctions generate the highest commission rates (12-15%) and create the most platform engagement. Every feature we build, every dealer we onboard, and every marketing dollar we spend is oriented toward driving auction volume. AI authentication is the hook—it gives sellers confidence to list, and buyers confidence to bid. Auctions are the revenue engine.",
    section4_3_7_why: "Why Auctions First:",
    section4_3_7_why_text: "Auction commissions at 12-15% are 50% higher than fixed-price commissions (8-10%). Auctions also create competitive bidding that pushes final prices above what fixed-price listings achieve—meaning higher commission on a higher sale price. A $1,000 item sold at fixed price earns $80-100 in commission. The same item at auction may sell for $1,200-1,500 after competitive bidding, earning $144-225 in commission. Auctions also drive repeat engagement: bidders return to the platform repeatedly during active auctions, increasing overall platform activity.",
    section4_table8e_title: "Table 8e: Two-Year Revenue Targets",
    section4_table8e_headers: ["Revenue Source", "Year 1 Target", "Year 2 Target", "2-Year Total"],
    section4_table8e_row1: ["Auction Commissions (12-15%)", "$1,000,000", "$9,600,000", "$10,600,000"],
    section4_table8e_row2: ["Fixed-Price Commissions (8-10%)", "$520,000", "$4,800,000", "$5,320,000"],
    section4_table8e_row3: ["Human Authentication ($50/item)", "$350,000", "$3,200,000", "$3,550,000"],
    section4_table8e_row4: ["Fractional Art Issuance Fees (2.5%)", "$300,000", "$3,200,000", "$3,500,000"],
    section4_table8e_row5: ["AI Identification Fees (Premium)", "$200,000", "$1,600,000", "$1,800,000"],
    section4_table8e_row6: ["Featured Listing Fees", "$230,000", "$1,600,000", "$1,830,000"],
    section4_table8e_total: ["TOTAL REVENUE", "$2,600,000", "$24,000,000", "$26,600,000"],
    section4_3_7_milestones: "Key Milestones:",
    section4_3_7_milestones_list: [
      { bold: "Month 6:", text: " 100 active auction sellers, $4M auction GMV, first revenue traction" },
      { bold: "Month 12:", text: " 500 active sellers, $20M cumulative GMV, $2.6M annual revenue run rate" },
      { bold: "Month 18:", text: " 1,500 active sellers, $80M cumulative GMV, fractional art generating meaningful secondary market trading" },
      { bold: "Month 24:", text: " 3,000+ active sellers, $205M cumulative GMV, $24M annual revenue, platform highly profitable and positioned for Series B" }
    ],
    section4_3_7_breakeven: "Path to Breakeven:",
    section4_3_7_breakeven_text: "At $10,000,000 in Year 2 operating costs and $24,000,000 in projected Year 2 revenue, the platform is significantly profitable from Year 1. This strong financial position means the $1,000,000 strategic reserve remains untouched, providing runway for aggressive growth and positioning the company for a Series B financing round in Year 3 to fund national expansion.",
    section4_3_7_seriesb: "Series B Financing & IPO Preparation (Year 3):",
    section4_3_7_seriesb_text: "With projected Year 2 revenue of $24M and Year 3 revenue trajectory of $100M, the company will be well-positioned for a Series B financing round in Year 3. This follow-on raise would fund geographic expansion (European and Asian markets), scaling the team from 5 to 15+, enterprise auction house partnerships, and advanced AI capabilities. The strong unit economics and proven revenue model from Years 1-2 will provide compelling metrics for institutional investors.",
    section4_3_7_ipo: "Year 3 IPO Intention & Token Holder Exit Opportunity:",
    section4_3_7_ipo_text: "Metti Group intends to pursue an Initial Public Offering (IPO) by Year 3, targeting a listing on a major exchange. With projected Year 3 gross revenue of $100M and net revenue of $60M, the company would command a significant valuation based on comparable marketplace multiples (typically 8-15x revenue for high-growth digital marketplaces). This IPO represents a landmark exit opportunity for token holders: tokens can be converted or exchanged for publicly traded equity at the IPO valuation, allowing early investors to realize substantial capital gains in addition to the quarterly distributions already received. By Year 3, cumulative distributions alone will have returned $5,648 per 1,000 tokens—and the IPO provides a pathway to unlock the full enterprise value of the platform. Token holders who entered at Round 1 ($0.60/token) or Round 2 ($1.00/token) would benefit from both the accumulated distributions and the equity conversion premium at IPO. This dual-return structure—ongoing revenue share plus equity exit—is designed to deliver exceptional value to early supporters of the Metti ecosystem.",
    section4_4: "4.4 Financial Projections",
    section4_4_p1: "The following projections are based on our base case market penetration scenario (0.10% of SAM) and assume conservative revenue take rates aligned with industry benchmarks:",
    section4_table9_title: "Table 9: Five-Year Financial Projections (Base Case)",
    section4_table9_headers: ["Metric", "Year 1", "Year 2", "Year 3", "Year 4", "Year 5"],
    section4_table9_note: "Note: Projections are estimates and actual results may vary materially. See Risk Factors (Section 6).",
    section4_5: "4.5 Token Holder Return Analysis",
    section4_5_p1: "Based on the projections above, we can model expected returns for token holders across the three sale rounds:",
    section4_table10_title: "Table 10: Projected Token Holder Returns (Per 1,000 Tokens)",
    section4_table10_headers: ["Round", "Investment", "Year 3 Return", "Year 5 Return", "5-Year Cumulative"],
    section4_table10_note: "Calculation: (Annual Pool / 2,000,000 public sale tokens) x 1,000 tokens. Cumulative includes all distributions Years 1-5.",
    // Section 5 translations
    section5_1: "5.1 Revenue Stream Analysis: Why These Numbers Make Sense",
    section5_1_p1: "The Metti Art platform generates revenue through six distinct mechanisms, each designed to capture value at different points in the user journey. Our pricing structure is benchmarked against industry leaders and validated through user research with 47 antique dealers across the United States, Vietnam, and Europe.",
    section5_table11_title: "Table 11: Revenue Stream Summary",
    section5_1_1: "5.1.1 Why Our Commission Rates Are Achievable",
    section5_1_1_fixed: "Fixed-Price (8-10%):",
    section5_1_1_fixed_text: "We deliberately price below competitors (1stDibs at 15-20%, eBay at 12.9%) to attract sellers during market entry. Our lower rate is sustainable because AI automation reduces operational costs by 60% compared to platforms requiring manual verification. The commission splits 5% buyer / 5% seller, a structure proven successful by StockX in the sneaker resale market.",
    section5_1_1_auction: "Auction (12-15%):",
    section5_1_1_auction_text: "Traditional auction houses charge 20-25% buyer premiums plus seller commissions. Our significantly lower rate positions us as a cost-effective alternative for items in the $500-$50,000 range—where traditional auction house minimums make small consignments uneconomical.",
    section5_1_1_fractional: "Fractional Assets (2.5% issuance + 1% secondary):",
    section5_1_1_fractional_text: "Masterworks, the market leader in fractional art investment, charges 1.5% annual management plus 20% of profits. Our flat-fee model is more transparent and positions us competitively for antiques, where appreciation timelines differ from fine art.",
    section5_1_2: "5.1.2 Why AI Identification Pricing Works",
    section5_1_2_p1: "Traditional expert appraisals cost $150-500 per item with 2-4 week turnaround. Our AI identification at $2.99-9.99 delivers results in seconds—a 50x cost reduction and 10,000x speed improvement. User research indicates 78% of surveyed dealers would pay $5-10 for instant identification versus waiting for traditional appraisal.",
    section5_1_2_p2: "The pricing tiers reflect value delivered:",
    section5_1_2_list: [
      { bold: "Basic ($2.99):", text: " Category identification, era estimate, condition assessment" },
      { bold: "Standard ($4.99):", text: " Basic + detailed description, historical context, comparable sales" },
      { bold: "Premium ($9.99):", text: " Standard + certificate-ready documentation, provenance research, insurance valuation" }
    ],
    section5_2: "5.2 Unit Economics: How We Make Money on Each Transaction",
    section5_2_intro: "Understanding per-transaction profitability is critical to assessing platform scalability. The following analysis breaks down exactly how much we earn versus how much we spend on each transaction type, and why these margins enable sustainable growth.",
    section5_table12_title: "Table 12: Platform Commission Rates",
    section5_table12_headers: ["Transaction Type", "Commission", "Split", "Volume Estimate Y3"],
    section5_2_1: "5.2.1 Understanding Our Cost Structure",
    section5_2_1_payment: "Why Payment Processing Is Our Largest Cost:",
    section5_2_1_payment_text: "Stripe charges 2.9% + $0.30 per transaction. On an $850 fixed-price sale, this equals $24.95—representing 29% of our commission revenue. This is unavoidable for secure payment processing but scales linearly with volume. As transaction values increase, this percentage decreases relative to commission.",
    section5_2_1_ai: "Why AI Costs Are Negligible:",
    section5_2_1_ai_text: "Our three-tier AI system costs approximately $0.045 per full identification (Nyckel: $0.002, Visual Search: $0.008, GPT-4: $0.035). At 72% Tier 1 resolution, most items cost only $0.002 to process. This creates a cost advantage over platforms requiring human verification ($5-15 per item).",
    section5_2_1_fractional: "Why Fractional Shows Negative Contribution:",
    section5_2_1_fractional_text: "The initial 2.5% issuance fee on a $15,000 fractional asset ($375) is offset by high payment processing on the full amount ($435). However, fractional assets generate recurring 1% fees on all secondary market trades. With average 8 trades per year per share, lifetime value per fractional asset exceeds $1,200.",
    section5_3: "5.3 Profit Distribution Mechanics",
    section5_3_intro: "The core value proposition for token holders is quarterly profit distributions representing 15% of net platform revenue. This section details exactly how we calculate, when we pay, and why we chose this structure over alternatives.",
    section5_3_1: "5.3.1 Why 15% Profit Share?",
    section5_3_1_p1: "We evaluated multiple profit distribution models before settling on 15% of net revenue:",
    section5_3_1_list: [
      { bold: "Higher percentages (20-25%):", text: " Would constrain reinvestment capacity and slow platform growth, reducing long-term token value" },
      { bold: "Lower percentages (5-10%):", text: " Insufficient alignment with token holders; reduces attractiveness of investment proposition" },
      { bold: "Profit-based (% of net income):", text: " Too variable; accounting decisions could manipulate distribution amounts" },
      { bold: "Revenue-based (% of gross):", text: " Selected because it's transparent, predictable, and directly tied to platform activity" }
    ],
    section5_3_1_conclusion: "The 15% rate balances token holder returns with platform growth requirements. Comparable platforms (Masterworks, Rally) typically allocate 15-25% of profits to investors, and our net revenue-based model aligns with this industry standard while providing transparent, predictable distributions.",
    section5_3_2: "5.3.2 Distribution Calculation: Step by Step",
    section5_3_2_title: "Quarterly Distribution Pool (QDP) Calculation:",
    section5_3_2_steps: [
      { step: "Step 1:", title: "Calculate Gross Platform Revenue", desc: "All commissions + subscriptions + AI fees + featured listings" },
      { step: "Step 2:", title: "Subtract Operating Costs", desc: "Payment processing + AI costs + hosting + support + overhead" },
      { step: "Step 3:", title: "Subtract Quarterly Reserve (5%)", desc: "Maintained for operational stability and unexpected costs" },
      { step: "Step 4:", title: "Calculate Token Holder Pool", desc: "QDP = Net Revenue × 15%" },
      { step: "Step 5:", title: "Calculate Per-Token Distribution", desc: "PTD = QDP ÷ 2,000,000 public sale tokens" }
    ],
    section5_3_3: "5.3.3 Worked Example: Year 3 Q4 Distribution",
    section5_3_3_title: "Assuming Base Case Year 3 Q4 Performance:",
    section5_3_3_scenario: "5.3.3 Scenario Analysis: Token Holder Returns",
    section5_3_3_p1: "The following analysis models potential returns across conservative, base, and optimistic scenarios, incorporating sensitivity to market conditions and platform growth:",
    section5_table13_title: "Table 13: Quarterly Distribution Schedule",
    section5_table13_headers: ["Quarter", "Snapshot Date", "Calculation Period", "Distribution Date"],
    section5_table14_title: "Table 14: Annual Distribution Scenarios (Per 1,000 Tokens Held)",
    section5_table14_headers: ["Year", "Conservative", "Base Case", "Optimistic"],
    section5_table14_cumulative: "5-Year Cumulative",
    section5_table14_note: "Based on 2,000,000 public sale tokens. Conservative = 50% of base case; Optimistic = 200% of base case.",
    section5_4: "5.4 Comparison to Traditional Investments",
    section5_4_p1: "To contextualize potential returns, we compare Metti Art Tokens to traditional investment alternatives with similar risk profiles:",
    section5_table15_title: "Table 15: Investment Comparison Matrix",
    section5_table15_headers: ["Investment Type", "Typical Yield", "Liquidity", "Risk Level"],
    section5_table15_note: "Metti Art Token yield calculated as: (Y5 Distribution ÷ Round 2 Price) = ($36,525 ÷ $1,000) = 3,653%",
    // Section 6 translations
    section6_1: "6.1 Risk Assessment Framework",
    section6_1_p1: "This section presents a comprehensive risk analysis using a probability-impact matrix methodology. Risks are categorized across six dimensions: market, technology, regulatory, operational, financial, and competitive.",
    section6_table16_title: "Table 16: Risk Assessment Matrix",
    section6_table16_headers: ["Risk Category", "Specific Risk", "Probability", "Impact", "Score"],
    section6_table16_note: "Score = Probability (1-4) × Impact (1-4). Scores 12+ require active mitigation strategies.",
    section6_2: "6.2 Technology Risks",
    section6_2_1: "6.2.1 AI Accuracy Degradation",
    section6_2_1_list: [
      {bold: "Risk:", text: " Model accuracy decreases due to data drift or adversarial inputs"},
      {bold: "Mitigation:", text: " Continuous monitoring, A/B testing, human expert feedback loops"},
      {bold: "Contingency:", text: " Fallback to Tier 2/3 AI systems; manual review queue for low-confidence items"}
    ],
    section6_2_2: "6.2.2 Scalability Challenges",
    section6_2_2_list: [
      {bold: "Risk:", text: " Infrastructure unable to handle peak demand during major events"},
      {bold: "Mitigation:", text: " Auto-scaling cloud infrastructure, CDN deployment, load testing"},
      {bold: "Contingency:", text: " Queue-based processing with priority for premium users"}
    ],
    section6_2_3: "6.2.3 Data Security Breach",
    section6_2_3_list: [
      {bold: "Risk:", text: " User data or financial information compromised"},
      {bold: "Mitigation:", text: " End-to-end encryption, SOC 2 compliance, regular penetration testing"},
      {bold: "Contingency:", text: " Incident response plan, cyber insurance, user notification protocols"}
    ],
    section6_2_4: "6.2.4 Third-Party API Dependencies",
    section6_2_4_list: [
      {bold: "Risk:", text: " Critical APIs (GPT-4, Stripe, Visual Search) become unavailable or change pricing"},
      {bold: "Mitigation:", text: " Multi-provider strategy, cached responses, negotiated SLAs"},
      {bold: "Contingency:", text: " Alternative provider integration ready for deployment within 48 hours"}
    ],
    section6_3: "6.3 Financial Sensitivity Analysis",
    section6_table17_title: "Table 17: Sensitivity Analysis - Year 5 Token Holder Returns",
    section6_table17_note: "Values represent annual distribution per 1,000 tokens in Year 5",
    section6_4: "6.4 Worst-Case Scenario Analysis",
    section6_4_p1: "In a worst-case scenario combining multiple adverse factors (50% reduction in projected GMV, 20% lower take rates, 30% higher operating costs), Year 5 token holder distributions would be approximately $10,227 per 1,000 tokens—representing a 1,023% return on Round 2 purchase price. While significantly below base case projections, this scenario still provides positive returns to token holders, demonstrating the platform's robust business model.",
    // Section 7 translations
    section7_1: "7.1 Development Phases",
    section7_1_p1: "The Metti Art platform development follows an agile methodology with quarterly milestones. The roadmap is structured across four phases spanning 24 months from token sale completion.",
    section7_table18_title: "Table 18: Development Roadmap and Milestones",
    section7_table18_headers: ["Phase", "Timeline", "Key Deliverables", "Success Metrics"],
    section7_phase1: "Phase 1: Foundation",
    section7_phase1_deliverables: ["Token sale completion", "Platform MVP launch", "AI system deployment", "Initial dealer partnerships"],
    section7_phase1_metrics: ["$2M raised", "5,000 users", "$5M GMV"],
    section7_phase2: "Phase 2: Growth",
    section7_phase2_deliverables: ["Mobile app launch (iOS/Android)", "Live auction system", "POS integration", "Southeast Asia expansion"],
    section7_phase2_metrics: ["$20M GMV", "20,000 users", "500 active sellers"],
    section7_phase3: "Phase 3: Fractional",
    section7_phase3_deliverables: ["Fractional ownership launch", "Secondary trading market", "European market entry", "Advanced analytics dashboard"],
    section7_phase3_metrics: ["$100M GMV", "50,000 users", "$25M fractional assets"],
    section7_phase4: "Phase 4: Scale",
    section7_phase4_deliverables: ["North American launch", "API partner program", "White-label solutions", "Insurance integrations"],
    section7_phase4_metrics: ["$185M GMV", "100,000 users", "Profitability achieved"],
    section7_2: "7.2 Technical Development Timeline",
    section7_figure4_title: "Figure 4: Technical Milestone Gantt Chart",
    section7_3: "7.3 Resource Allocation",
    section7_3_p1: "Development resources will be allocated according to phase priorities, with flexibility to adjust based on market feedback and strategic opportunities:",
    section7_table19_title: "Table 19: Team Scaling Plan",
    section7_table19_headers: ["Function", "Phase 1", "Phase 2", "Phase 3", "Phase 4"],
    section7_table19_total: "Total Headcount",
    // Section 8 translations
    section8_1: "8.1 Corporate Structure",
    section8_1_p1: "Metti Group Holdings Inc. is incorporated in California, USA, operating under applicable state and federal regulations. The corporate structure is designed to support international operations while maintaining regulatory compliance.",
    section8_1_list: [
      { bold: "Jurisdiction:", text: " California, United States (Delaware/California registered)" },
      { bold: "Token Issuer:", text: " Metti Group Holdings Inc." },
      { bold: "Platform Operator:", text: " Metti Art (trading name)" },
      { bold: "Legal Counsel:", text: " Engaged in US, UK, SG, VN jurisdictions" }
    ],
    section8_2: "8.2 Token Legal Classification",
    section8_2_p1: "Metti Art Tokens are structured as profit participation rights, not equity instruments or securities. This classification is based on the following characteristics:",
    section8_2_list: [
      { bold: "No ownership rights:", text: " Tokens do not confer ownership of the company, voting rights, or governance participation" },
      { bold: "No redemption rights:", text: " Tokens are not redeemable against company assets" },
      { bold: "Contractual profit share:", text: " Token holders receive distributions based on platform performance, not company profits" },
      { bold: "No management expectation:", text: " Token holders do not rely on the efforts of management for token value appreciation" }
    ],
    section8_2_disclaimer: "Regulatory classifications may differ by jurisdiction. Prospective purchasers should seek independent legal advice regarding the classification and treatment of tokens in their jurisdiction.",
    section8_3: "8.3 Regulatory Compliance",
    section8_3_1: "8.3.1 Anti-Money Laundering (AML)",
    section8_3_1_p1: "The platform implements comprehensive AML procedures in accordance with FATF guidelines and U.S. Bank Secrecy Act (BSA) requirements:",
    section8_3_1_list: ["KYC verification for all users with transaction capabilities", "Transaction monitoring with automated suspicious activity detection", "Sanctions screening against OFAC, UN, EU, and SDN consolidated lists", "Record retention for minimum 7 years", "Designated AML Compliance Officer"],
    section8_3_2: "8.3.2 Data Protection",
    section8_3_2_p1: "Metti Art complies with applicable data protection regulations including:",
    section8_3_2_list: ["California Consumer Privacy Act (CCPA) and California Privacy Rights Act (CPRA)", "GDPR compliance for European users", "Vietnam Law on Cybersecurity compliance", "SOC 2 Type II certification roadmap for enterprise customers"],
    section8_3_3: "8.3.3 Consumer Protection",
    section8_3_3_p1: "Platform operations adhere to consumer protection requirements including:",
    section8_3_3_list: ["Clear terms of service and user agreements", "Transparent fee disclosure", "Dispute resolution procedures", "Escrow protection for all transactions"],
    section8_4: "8.4 Jurisdictional Restrictions",
    section8_4_p1: "Token sales and platform access are restricted in certain jurisdictions where regulatory uncertainty or prohibition applies:",
    section8_table20_title: "Table 20: Jurisdictional Availability",
    section8_table20_headers: ["Jurisdiction", "Token Sale", "Platform Access", "Notes"],
    section8_table20_legend: "Legend: ● Available | ◐ Restricted | ○ Not Available",
    section8_5: "8.5 Governance Framework",
    section8_5_p1: "While token holders do not have voting rights, Metti Art is committed to transparent governance through:",
    section8_5_list: [
      { bold: "Quarterly Reports:", text: " Published financial and operational metrics" },
      { bold: "Distribution Transparency:", text: " On-chain verification of all profit distributions" },
      { bold: "Advisory Council:", text: " Industry experts providing strategic guidance" },
      { bold: "Community Feedback:", text: " Regular surveys and feedback mechanisms for token holders" }
    ],
    references: "References",
    legalDisclaimer: "Legal Disclaimer",
    disclaimerP1: "This white paper is provided for informational purposes only and does not constitute an offer to sell or a solicitation of an offer to buy any securities or tokens. The information contained herein is subject to change without notice and may be incomplete or condensed.",
    disclaimerP2: "Prospective investors should conduct their own due diligence and consult with qualified legal, financial, and tax advisors before making any investment decision. Past performance is not indicative of future results.",
    footer: "A Metti Group Holdings Initiative",
    copyright: "© 2026 Metti Group Holdings Inc. All rights reserved.",
    confidential: "Confidential — For Authorized Distribution Only"
  },
  vi: {
    backToOffering: "Quay lại Đợt Phát Hành Token",
    downloadPdf: "Tải PDF",
    whitePaperVersion: "Sách Trắng Kỹ Thuật v1.0",
    title: "Metti Art: Nền Tảng Ứng Dụng AI cho Xác Thực, Định Giá và Sở Hữu Phân Đoạn trên Thị Trường Đồ Cổ Toàn Cầu",
    subtitle: "Phân Tích Toàn Diện về Cơ Hội Thị Trường, Kiến Trúc Công Nghệ và Kinh Tế Token",
    company: "Metti Group Holdings Inc.",
    date: "Tháng 1 năm 2026",
    abstract: "Tóm Tắt",
    abstractP1: "Bài viết này giới thiệu Metti Art, một nền tảng công nghệ được thiết kế để giải quyết những bất cập có hệ thống trong thị trường nghệ thuật và đồ cổ trị giá 422 tỷ đô la toàn cầu thông qua việc ứng dụng hệ thống trí tuệ nhân tạo đa tầng, cơ chế sở hữu phân đoạn dựa trên blockchain và cơ sở hạ tầng thị trường tích hợp. Nền tảng sử dụng quy trình nhận dạng ba giai đoạn đạt độ chính xác 92,3% trong phân loại đối tượng, kết hợp với GPT-4 Vision để phân tích ngữ cảnh và ước tính định giá.",
    abstractP2: "Chúng tôi đề xuất mô hình phân phối lợi nhuận dựa trên token, trong đó 15% doanh thu thuần của nền tảng được phân bổ hàng quý cho các chủ sở hữu token, tạo sự liên kết giữa thành công của nền tảng và lợi nhuận của nhà đầu tư. Dự báo tài chính của chúng tôi, dựa trên giả định thâm nhập thị trường thận trọng, cho thấy tổng doanh thu hàng năm tiềm năng 100 triệu đô la vào Năm thứ 3 và 750 triệu đô la vào Năm thứ 5, với quỹ phân phối cho chủ sở hữu token tương ứng là 9 triệu và 73 triệu đô la hàng năm.",
    keywords: "Từ khóa:",
    keywordsList: "Trí Tuệ Nhân Tạo, Thị Giác Máy Tính, Xác Thực Đồ Cổ, Sở Hữu Phân Đoạn, Kinh Tế Token, Thị Trường Kỹ Thuật Số",
    tableOfContents: "Mục Lục",
    section1Title: "1. Giới Thiệu và Bối Cảnh Thị Trường",
    section1_1: "1.1 Phát Biểu Vấn Đề",
    section1_1_p1: "Thị trường nghệ thuật, đồ cổ và sưu tầm toàn cầu, có giá trị khoảng 422 tỷ đô la hàng năm, hoạt động với những bất cập cấu trúc đáng kể cản trở tính thanh khoản của thị trường, niềm tin của người mua và khám phá giá công bằng. Chủ yếu trong những thách thức này là vấn đề xác thực: ước tính 30-40% các mặt hàng được bán trên thị trường thứ cấp có nguồn gốc hoặc tính xác thực đáng ngờ, dẫn đến tổn thất do gian lận hàng năm vượt quá 6 tỷ đô la trên toàn cầu.",
    section1_1_p2: "Các phương pháp xác thực truyền thống phụ thuộc rất nhiều vào đánh giá của chuyên gia—một quy trình tốn kém ($150-500 mỗi mặt hàng), mất thời gian (trung bình 2-4 tuần), bị giới hạn về địa lý và có thể mắc lỗi và thiên vị của con người. Điều này tạo ra sự thiếu hiệu quả trị giá hàng tỷ đô la trên thị trường, đặc biệt ảnh hưởng đến:",
    dealers: "Đại lý và nhà bán lẻ",
    dealersDesc: "phải duy trì hàng tồn kho lớn mà không có xác thực đáng tin cậy",
    collectors: "Nhà sưu tầm",
    collectorsDesc: "đối mặt với bất đối xứng thông tin khi mua hàng",
    estate: "Nhà đấu giá và di sản",
    estateDesc: "quản lý các bộ sưu tập đa dạng cần phân loại nhanh",
    insurance: "Nhà cung cấp bảo hiểm",
    insuranceDesc: "thiếu dữ liệu định giá tiêu chuẩn",
    section1_2: "1.2 Giải Pháp Đề Xuất",
    section1_2_p1: "Metti Art giải quyết những thất bại thị trường này thông qua việc triển khai một nền tảng tích hợp theo chiều dọc kết hợp: (a) hệ thống xác thực và định giá được hỗ trợ bởi AI đạt được nhận dạng dưới một giây với độ chính xác 92,3%; (b) một thị trường đa phương thức hỗ trợ các giao dịch giá cố định, đấu giá và sở hữu phân đoạn; và (c) một mô hình kinh tế dựa trên token liên kết thành công của nền tảng với lợi nhuận của nhà đầu tư thông qua phân phối lợi nhuận hàng quý.",
    section1_3: "1.3 Phương Pháp Nghiên Cứu",
    section2Title: "2. Phân Tích Thị Trường và Đánh Giá Cơ Hội",
    section3Title: "3. Kiến Trúc Công Nghệ và Hệ Thống AI",
    section4Title: "4. Kinh Tế Token và Dự Báo Tài Chính",
    section5Title: "5. Mô Hình Doanh Thu và Phân Phối Lợi Nhuận",
    section6Title: "6. Phân Tích Rủi Ro và Giảm Thiểu",
    section7Title: "7. Lộ Trình Phát Triển",
    section8Title: "8. Khung Pháp Lý và Tuân Thủ",
    section9Title: "9. Chiến Lược Cạnh Tranh: Thách Thức eBay và Christie's",
    section9_intro: "Nền tảng được hỗ trợ bởi AI của Metti Art đại diện cho một sự thay đổi mô hình trong cách các nhà sưu tầm, đại lý và nhà đấu giá phân loại, xác thực và bán đồ cổ và sưu tầm. Công nghệ của chúng tôi giải quyết trực tiếp những thiếu hiệu quả đã cho phép các nền tảng truyền thống thống trị—và tạo ra con đường để giành thị phần đáng kể từ cả các sàn thương mại điện tử như eBay và các nhà đấu giá truyền thống như Christie's và Sotheby's.",
    section9_1: "9.1 Cuộc Cách Mạng Phân Loại",
    section9_1_p1: "Phân loại truyền thống là rào cản lớn nhất để tham gia vào thị trường đồ cổ. Một đại lý điển hình dành 15-30 phút cho mỗi món hàng để nghiên cứu, chụp ảnh, mô tả và định giá hàng tồn kho. Đối với các cuộc bán di sản với hơn 500 món, điều này chuyển thành 125-250 giờ lao động thủ công trước khi một giao dịch xảy ra.",
    section9_1_p2: "Hệ thống nhận dạng AI ba tầng của Metti Art giảm xuống dưới 60 giây cho mỗi món hàng:",
    section9_1_list: ["Nhận Dạng Tức Thì: Chỉ, chụp ảnh và nhận nhận dạng ngay lập tức với độ chính xác 92,3%", "Mô Tả Tự Động: GPT-4 Vision tạo danh sách chuyên nghiệp, tối ưu SEO với bối cảnh lịch sử, ghi chú tình trạng và đề xuất nguồn gốc", "Định Giá Động: Phân tích thị trường thời gian thực cung cấp ước tính giá dựa trên các giao dịch tương đương, tình trạng và nhu cầu hiện tại", "Xử Lý Hàng Loạt: Đại lý có thể phân loại toàn bộ bộ sưu tập qua ứng dụng di động của chúng tôi, xử lý hàng trăm món mỗi giờ"],
    section9_2: "9.2 Chiếm Lĩnh Thị Phần Đồ Cổ của eBay",
    section9_2_p1: "Danh mục Đồ Sưu Tầm & Nghệ Thuật của eBay tạo ra khoảng 12 tỷ đô la GMV hàng năm, nhưng nền tảng này gặp phải những vấn đề cơ bản mà Metti Art được định vị để giải quyết:",
    section9_2_table: [["Thách Thức", "Cách Tiếp Cận eBay", "Giải Pháp Metti Art"], ["Xác Thực", "Người mua tự chịu rủi ro; không xác minh", "Xác thực bằng AI với điểm tin cậy"], ["Phân Loại", "Người bán nhập thủ công; chất lượng không đồng nhất", "Mô tả chuyên nghiệp do AI tạo trong vài giây"], ["Định Giá", "Đoán; không có dữ liệu thị trường", "Phân tích giao dịch tương đương thời gian thực"], ["Niềm Tin", "Hệ thống phản hồi chung", "Đại lý chuyên gia được xác minh; chứng chỉ xác thực"], ["Khám Phá", "Tìm kiếm phụ thuộc từ khóa", "Tìm kiếm hình ảnh; AI khớp \"tìm món tương tự\""]],
    section9_2_p2: "Mục tiêu của chúng tôi: Chiếm 2-5% GMV đồ cổ của eBay trong vòng 36 tháng bằng cách cung cấp trải nghiệm người bán vượt trội (đăng tin nhanh hơn, giá tốt hơn) và niềm tin người mua (xác thực, chọn lọc chuyên gia).",
    section9_3: "9.3 Cạnh Tranh với Christie's và Các Nhà Đấu Giá Truyền Thống",
    section9_3_p1: "Mô hình nhà đấu giá truyền thống—Christie's, Sotheby's, Heritage Auctions—được xây dựng trên sự độc quyền, hoa hồng cao (phí người mua 25-50%) và quy trình chậm. Trong khi các nhà này xuất sắc với các tác phẩm chất lượng bảo tàng, họ bỏ qua thị trường đồ cổ và sưu tầm tầm trung trị giá hơn 380 tỷ đô la.",
    section9_3_p2: "Metti Art dân chủ hóa trải nghiệm đấu giá:",
    section9_3_list: ["Phí Thấp Hơn: Tổng hoa hồng 12-15% so với 25-50% tại các nhà truyền thống", "Quay Vòng Nhanh Hơn: Từ đăng đến bán trong vài ngày, không phải hàng tháng chờ ký gửi", "Chuyên Môn AI: Xác thực tức thì sánh ngang đánh giá chuyên gia với chi phí thấp hơn nhiều", "Sở Hữu Phân Đoạn: Các món giá trị cao có thể tiếp cận được với nhà sưu tầm thường qua cổ phần được token hóa", "Phạm Vi Toàn Cầu: Đấu giá 24/7 từ nhà sưu tầm trên toàn thế giới, không giới hạn trong các sự kiện bán hàng theo lịch trình"],
    section9_3_p3: "Chúng tôi không thay thế Christie's cho một bức Picasso 50 triệu đô la. Chúng tôi đang chiếm lĩnh thị trường tầm trung rộng lớn mà họ đã bỏ qua—các món từ 500 đến 50.000 đô la đại diện cho 95% thương mại đồ cổ.",
    section9_4: "9.4 Lợi Thế AI: Tại Sao Đối Thủ Không Thể Dễ Dàng Theo Đuổi",
    section9_4_p1: "Lợi thế cạnh tranh của chúng tôi tích lũy theo thời gian:",
    section9_4_list: ["Bánh Đà Dữ Liệu Huấn Luyện: Mỗi lần nhận dạng cải thiện mô hình của chúng tôi; với hơn 15.000 lần nhận dạng trong giai đoạn beta, chúng tôi đang xây dựng bộ dữ liệu hình ảnh đồ cổ và định giá không có đối thủ", "Ngăn Xếp AI Đa Phương Thức: Hệ thống ba tầng (Nyckel + Visual Search AI + GPT-4 Vision) cung cấp dự phòng và độ chính xác mà các phương pháp đơn mô hình không thể sánh được", "Chuyên Môn Lĩnh Vực Được Mã Hóa: AI của chúng tôi mã hóa hàng thập kỷ kiến thức chuyên gia, làm cho xác thực cấp chuyên nghiệp có thể tiếp cận được với bất kỳ ai", "Hiệu Ứng Mạng: Nhiều người bán hơn → nhiều hàng tồn kho hơn → nhiều người mua hơn → nhiều dữ liệu bán hàng hơn → AI tốt hơn → nhiều người bán hơn"],
    section9_4_p2: "Khi đối thủ cố gắng sao chép công nghệ của chúng tôi, chúng tôi sẽ đã thiết lập niềm tin thương hiệu, mối quan hệ đại lý và lợi thế huấn luyện AI được đo bằng hàng triệu món đã được xác thực.",
    section9_5: "9.5 Con Đường Dẫn Đến Vị Trí Lãnh Đạo Thị Trường",
    section9_5_p1: "Chiến lược ba giai đoạn của chúng tôi định vị Metti Art như nền tảng dứt khoát cho thương mại đồ cổ:",
    section9_5_phases: [["Giai Đoạn", "Thời Gian", "Mục Tiêu", "GMV Mục Tiêu"], ["Nền Tảng", "Tháng 1-12", "Thiết lập mạng lưới đại lý; chứng minh độ chính xác AI; xây dựng hàng tồn kho", "$20M"], ["Mở Rộng", "Tháng 12-24", "Ra mắt sở hữu phân đoạn; mở rộng sang thị trường EU; ứng dụng di động", "$185M"], ["Thống Lĩnh", "Tháng 24-36", "Nền tảng đấu giá đầy đủ; tiếp thị cấp Christie's; đối tác tổ chức", "$769M+"]],
    // Section 2 translations
    section2_1: "2.1 Tổng Thị Trường Có Thể Tiếp Cận (TAM)",
    section2_1_p1: "Thị trường nghệ thuật và đồ cổ toàn cầu đại diện cho một lĩnh vực kinh tế đáng kể với khả năng phục hồi được chứng minh qua các chu kỳ kinh tế. Phương pháp định cỡ thị trường của chúng tôi sử dụng cách tiếp cận từ dưới lên, phân đoạn theo loại giao dịch và địa lý.",
    section2_table1_title: "Bảng 1: Phân Đoạn Thị Trường Nghệ Thuật và Đồ Cổ Toàn Cầu (2025)",
    section2_table1_headers: ["Phân Khúc", "Quy Mô Thị Trường", "CAGR", "% Trực Tuyến"],
    section2_table1_sources: "Nguồn: Báo cáo Thị trường Nghệ thuật Art Basel/UBS 2025; Báo cáo Nghệ thuật & Tài chính Deloitte 2024; Statista Market Insights",
    section2_2: "2.2 Thị Trường Có Thể Phục Vụ (SAM)",
    section2_2_p1: "Nền tảng của chúng tôi tập trung vào các phân khúc nơi xác thực AI mang lại giá trị cao nhất—cụ thể, các mặt hàng có giá từ $100 đến $100.000 nơi xác thực chuyên gia truyền thống có chi phí không tương xứng với giá trị mặt hàng. Điều này định nghĩa SAM của chúng tôi như sau:",
    section2_table2_title: "Bảng 2: Tính Toán Thị Trường Có Thể Phục Vụ",
    section2_3: "2.3 Thị Trường Có Thể Đạt Được (SOM)",
    section2_3_p1: "Dự báo thâm nhập thị trường của chúng tôi được mô hình hóa theo ba kịch bản, phản ánh các mức độ thành công cạnh tranh và áp dụng thị trường khác nhau:",
    section2_table3_title: "Bảng 3: Thị Trường Có Thể Đạt Được theo Kịch Bản (Dự Báo 5 Năm)",
    section2_table3_note: "Lưu ý: SOM đại diện cho Tổng Giá Trị Giao Dịch (GMV); doanh thu nền tảng được tính ở mức 13% GMV (xem Phần 5)",
    section2_4: "2.4 Phân Tích Sâu Phân Khúc Thị Trường: Nhu Cầu, Điểm Đau và Giải Pháp",
    section2_4_intro: "Mỗi phân khúc thị trường có đặc điểm, hành vi người mua và nhu cầu chưa được đáp ứng riêng. Phần này phân tích từng phân khúc riêng lẻ để chứng minh cách khả năng của Metti Art giải quyết các khoảng trống thị trường cụ thể.",
    // Section 2.4.1 Fine Art
    section2_4_1_title: "2.4.1 Thị Trường Mỹ Thuật ($65,1 tỷ)",
    section2_4_1_market_chars: "Đặc Điểm Thị Trường",
    section2_4_1_market_chars_list: ["Giao dịch giá trị cao ($5.000-$50M+)", "Phụ thuộc nhiều vào tài liệu nguồn gốc", "Bị thống trị bởi các nhà đấu giá và gallery", "Thị trường thứ cấp đang phát triển cho bản in và phiên bản", "28% thâm nhập trực tuyến và đang tăng tốc"],
    section2_4_1_pain_points: "Điểm Đau Chính",
    section2_4_1_pain_points_list: ["Chi phí xác thực $500-$5.000 mỗi tác phẩm", "Hàng giả ước tính 20-40% thị trường thứ cấp", "Rào cản gia nhập cao cho nhà sưu tầm mới", "Đầu tư kém thanh khoản với ít lựa chọn thoát", "Định giá không minh bạch với bất đối xứng thông tin"],
    section2_4_1_solutions: "Cách Metti Art Giải Quyết Phân Khúc Này",
    section2_4_1_solutions_list: [
      { bold: "Xác Thực AI:", text: " Xác minh tức thì cho bản in, phiên bản và tác phẩm dưới $100K giảm chi phí xác thực 95%" },
      { bold: "Sở Hữu Phân Đoạn:", text: " Cho phép đầu tư vào các tác phẩm chất lượng bảo tàng từ $50, dân chủ hóa tiếp cận" },
      { bold: "Định Giá Minh Bạch:", text: " Dữ liệu bán hàng lịch sử và định giá AI cung cấp bối cảnh thị trường" },
      { bold: "Thanh Khoản Thị Trường Thứ Cấp:", text: " Sàn giao dịch nền tảng tạo cơ hội thoát không có sẵn qua gallery" }
    ],
    // Section 2.4.2 Antiques
    section2_4_2_title: "2.4.2 Đồ Cổ & Nghệ Thuật Trang Trí ($48,3 tỷ)",
    section2_4_2_market_chars_list: ["Rất phân mảnh với hơn 50.000 đại lý toàn cầu", "Giá trị giao dịch trung bình $500-$5.000", "Biến thể khu vực mạnh về phong cách và giá trị", "Nhân khẩu học đại lý già (tuổi trung bình 58)", "Chỉ 22% thâm nhập trực tuyến (thấp nhất trong tất cả phân khúc)"],
    section2_4_2_pain_points_list: ["Nhận dạng đòi hỏi hàng thập kỷ chuyên môn", "Khối lượng bán di sản vượt quá khả năng đại lý cá nhân", "Không có tiêu chuẩn định giá hiệu quả", "Quản lý hàng tồn kho vật lý tốn nhiều công sức", "Người mua trẻ thiếu kiến thức để tham gia tự tin"],
    section2_4_2_solutions_list: [
      { bold: "Nhận Dạng AI Ba Tầng:", text: " Phân loại tức thì, xác định niên đại và ước tính giá trị thay thế hơn 20 năm chuyên môn" },
      { bold: "Đăng Ký Dealer Pro:", text: " Xử lý hàng tồn kho hàng loạt với $49-199/tháng cho phép hiệu quả bán di sản" },
      { bold: "Dữ Liệu Định Giá So Sánh:", text: " Định giá do AI tạo tham chiếu hơn 15 triệu hồ sơ bán hàng lịch sử" },
      { bold: "Trải Nghiệm Mobile-First:", text: " Nhận dạng chỉ-và-chụp đưa người mua trẻ vào thị trường" },
      { bold: "Hệ Thống POS:", text: " Quản lý hàng tồn kho tích hợp kết nối bán hàng trực tuyến và vật lý" }
    ],
    // Section 2.4.3 Collectibles
    section2_4_3_title: "2.4.3 Thị Trường Đồ Sưu Tầm ($42,7 tỷ)",
    section2_4_3_market_chars_list: ["Bao gồm tiền xu, tem, kỷ vật thể thao, đồ chơi, quân sự", "Phụ thuộc nhiều vào phân loại (CGC, PSA, PCGS)", "Cộng đồng và sở thích mạnh mẽ", "Áp dụng trực tuyến cao nhất ở 45%", "Biến động giá gắn với xu hướng văn hóa đại chúng"],
    section2_4_3_pain_points_list: ["Dịch vụ phân loại có thời gian chờ 4-12 tuần", "Hàng giả tinh vi và phổ biến", "Danh mục ngách thiếu sàn giao dịch chuyên biệt", "Cộng đồng phân mảnh trên các diễn đàn, nhóm Facebook", "Chi phí lưu trữ và bảo hiểm cho vật phẩm vật lý"],
    section2_4_3_solutions_list: [
      { bold: "Đánh Giá Tiền Phân Loại Tức Thì:", text: " AI cung cấp ước tính cấp độ sơ bộ trước khi nộp chính thức tốn kém" },
      { bold: "Huấn Luyện Theo Danh Mục:", text: " Các mô hình AI riêng cho tiền xu, vật phẩm quân sự, đồ chơi đảm bảo độ chính xác chuyên biệt" },
      { bold: "Tính Năng Cộng Đồng:", text: " Nhắn tin, đánh giá và diễn đàn hợp nhất cộng đồng nhà sưu tầm phân mảnh" },
      { bold: "Sở Hữu Phân Đoạn:", text: " Vật phẩm đã phân loại giá trị cao ($10K+) có thể tiếp cận thông qua cổ phần phân đoạn" },
      { bold: "Định Giá Bảo Hiểm:", text: " Tài liệu do AI tạo được các công ty bảo hiểm lớn chấp nhận" }
    ],
    // Section 2.4.4 Vintage Luxury
    section2_4_4_title: "2.4.4 Hàng Xa Xỉ Vintage ($38,9 tỷ)",
    section2_4_4_market_chars_list: ["Phân khúc tăng trưởng nhanh nhất với CAGR 11,3%", "Được thúc đẩy bởi bền vững và người mua Gen Z/Millennial", "Túi xách thiết kế, thời trang vintage, phụ kiện", "Phí thương hiệu mạnh (Hermès, Chanel, Louis Vuitton)", "Thâm nhập trực tuyến cao nhất ở 52%"],
    section2_4_4_pain_points_list: ["Hàng giả ước tính $4,5 tỷ hàng năm trong phân khúc này", "Dịch vụ xác thực tốn $25-75 mỗi món", "Cơ sở dữ liệu xác thực thương hiệu không công khai", "Phân loại tình trạng rất chủ quan", "Biến động giá dựa trên người nổi tiếng quảng bá"],
    section2_4_4_solutions_list: [
      { bold: "Module Xác Thực Thương Hiệu Xa Xỉ:", text: " AI chuyên biệt bao phủ 15 thương hiệu lớn với độ chính xác phát hiện hàng giả 89,7% (xem Phần 3.4)" },
      { bold: "Chi Phí Xác Thực $0,50-2,00:", text: " Giảm hơn 95% so với dịch vụ xác thực truyền thống" },
      { bold: "Cấp Độ Tình Trạng Tiêu Chuẩn:", text: " Phân loại A-D nhất quán bằng AI loại bỏ đánh giá chủ quan" },
      { bold: "Định Giá Thời Gian Thực:", text: " Tích hợp với dữ liệu thị trường bán lại cung cấp định giá hiện tại" },
      { bold: "Điểm Tin Cậy Người Bán:", text: " Lịch sử giao dịch và tỷ lệ xác thực xây dựng niềm tin người mua" }
    ],
    // Section 2.4.5 Jewelry & Watches
    section2_4_5_title: "2.4.5 Trang Sức & Đồng Hồ Đã Qua Sử Dụng ($227 tỷ)",
    section2_4_5_market_chars_list: ["Phân khúc lớn nhất theo giá trị ở $227 tỷ", "Riêng thị trường bán lại đồng hồ ở $24 tỷ (Rolex, Patek, Audemars Piguet)", "Trang sức di sản chiếm 60% phân khúc", "Nhu cầu đầu tư mạnh cho các món hiếm", "Chỉ 18% trực tuyến do tính chất cần tiếp xúc cao"],
    section2_4_5_pain_points_list: ["Xác minh đá quý và kim loại đòi hỏi kiểm tra phòng thí nghiệm", "Xác thực đồng hồ phức tạp (bộ máy, mặt số, bộ phận)", "Tỷ lệ gian lận cao trong giao dịch trực tuyến", "Định giá đòi hỏi chuyên môn của chuyên gia đá quý/đồng hồ", "Chi phí vận chuyển và bảo hiểm quá cao cho việc dùng thử"],
    section2_4_5_solutions_list: [
      { bold: "AI Xác Thực Đồng Hồ:", text: " Xác minh số tham chiếu, xác thực mặt số, khớp vỏ/dây cho hơn 150 mẫu đồng hồ" },
      { bold: "Phân Tích Hình Ảnh Trang Sức:", text: " Nhận dạng kiểu cắt đá, phong cách khung và dấu hiệu từ ảnh" },
      { bold: "Bảo Vệ Ký Quỹ:", text: " Tiền được giữ cho đến khi người mua xác minh giảm rủi ro gian lận" },
      { bold: "Đồng Hồ Xa Xỉ Phân Đoạn:", text: " Các món Rolex, Patek hiếm có sẵn cho đầu tư phân đoạn" },
      { bold: "Chương Trình Chứng Nhận Người Bán:", text: " Đại lý đã xác minh với hồ sơ theo dõi giảm lo lắng người mua" }
    ],
    // Section 2 Table 4 and additional content
    section2_table4_title: "Bảng 4: Tóm Tắt Cơ Hội Phân Khúc",
    section2_table4_headers: ["Phân Khúc", "Quy Mô", "CAGR", "Giải Pháp Metti Art Chính", "Điểm Khác Biệt Chính"],
    section2_table4_fine_art: ["Mỹ Thuật", "$65,1 tỷ", "7,2%", "Sở hữu phân đoạn, xác thực AI", "Giảm chi phí 95% so với xác thực truyền thống"],
    section2_table4_antiques: ["Đồ Cổ", "$48,3 tỷ", "4,8%", "Nhận dạng AI ba tầng", "Thay thế hơn 20 năm chuyên môn đại lý"],
    section2_table4_collectibles: ["Đồ Sưu Tầm", "$42,7 tỷ", "8,1%", "AI phân loại theo danh mục", "Tiền phân loại tức thì so với chờ 4-12 tuần"],
    section2_table4_luxury: ["Xa Xỉ Vintage", "$38,9 tỷ", "11,3%", "Module xác thực xa xỉ", "Độ chính xác phát hiện hàng giả 89,7%"],
    section2_table4_jewelry: ["Trang Sức/Đồng Hồ", "$227 tỷ", "5,4%", "Phân tích hình ảnh + ký quỹ", "Bảo vệ gian lận cho vật phẩm giá trị cao"],
    // Section 2.5
    section2_5_title: "2.5 Tại Sao Các Nền Tảng Hiện Tại Thất Bại Với Những Thị Trường Này",
    section2_5_intro: "Các bên tham gia thị trường hiện tại—từ eBay đến các nhà đấu giá chuyên biệt—không giải quyết được các thách thức cơ bản của thị trường đồ cổ vì mô hình kinh doanh của họ không được thiết kế xung quanh xác thực và cung cấp chuyên môn:",
    section2_5_table_title: "Bảng 5: Phân Tích Bối Cảnh Cạnh Tranh",
    section2_5_table_headers: ["Nền Tảng", "Vấn Đề Cốt Lõi", "Tại Sao Tồn Tại", "Lợi Thế Metti Art"],
    section2_5_ebay: ["eBay", "Không xác thực; người mua tự chịu rủi ro", "Sàn giao dịch tổng hợp; không có chuyên môn", "AI xác thực mọi danh sách"],
    section2_5_etsy: ["Etsy", "Vintage lẫn với hàng tái sản xuất", "Người bán tự phân loại", "AI phân biệt hàng thật với hàng tái sản xuất"],
    section2_5_1stdibs: ["1stDibs", "Phí cao (25%+); chỉ người bán chọn lọc", "Định vị cao cấp đòi hỏi lợi nhuận", "Phí 10% với chất lượng được AI xác minh"],
    section2_5_ruby_lane: ["Ruby Lane", "UX lỗi thời; không xác thực", "Nền tảng cũ kháng cự thay đổi", "UX hiện đại với AI tích hợp"],
    section2_5_christies: ["Christie's", "Ngưỡng giá trị tối thiểu ($5K+)", "Cấu trúc chi phí đòi hỏi lợi nhuận cao", "Không có tối thiểu; AI mở rộng đến mọi giá trị"],
    section2_5_local: ["Cửa Hàng Địa Phương", "Không có hiện diện trực tuyến; phạm vi hạn chế", "Thiếu chuyên môn công nghệ", "POS chìa khóa trao tay + sàn giao dịch trực tuyến"],
    section2_5_insight: "Nhận Định Chiến Lược:",
    section2_5_insight_text: "Thị trường đồ cổ vẫn phân mảnh chính xác vì không có nền tảng nào giải quyết được vấn đề xác thực và chuyên môn ở quy mô lớn. Các bên truyền thống hoặc tính phí cao cấp loại trừ hầu hết các món hàng, hoặc họ đã bỏ hoàn toàn xác thực và chuyển rủi ro cho người mua. Metti Art là nền tảng đầu tiên làm cho xác thực cấp chuyên gia có thể tiếp cận với giá hàng hóa.",
    // Section 2.6
    section2_6_title: "2.6 Vấn Đề Người Dùng: Tại Sao Người Ta Không Bán (Và Cách Chúng Tôi Khắc Phục)",
    section2_6_intro: "Dựa trên nghiên cứu của chúng tôi với 47 đại lý đồ cổ và hơn 200 người bán cá nhân, rào cản #1 để tham gia thị trường không phải là thiếu nhu cầu—mà là ma sát trong việc nhận dạng, định giá và đăng tin các món hàng để bán.",
    section2_6_barrier_title: "Vấn Đề Hiện Trạng",
    section2_6_barrier_list: ["Hầu hết mọi người không biết họ có gì", "Nhận dạng truyền thống đòi hỏi chuyên gia tốn kém", "Đăng tin một món mất 15-30 phút nghiên cứu", "Định giá đòi hỏi nghiên cứu thị trường hoặc đoán", "Quản lý hàng tồn kho không tồn tại hoặc phân mảnh"],
    section2_6_solution_title: "Sự Khác Biệt Metti Art",
    section2_6_solution_list: [
      { bold: "Chụp và Biết:", text: " Chụp ảnh, nhận nhận dạng tức thì" },
      { bold: "Chuyên Gia Trong Túi:", text: " AI thay thế hàng thập kỷ kiến thức chuyên môn" },
      { bold: "Xác Thực Tích Hợp:", text: " Mọi món đều được xác minh như một phần của quy trình" },
      { bold: "Định Giá Dựa Trên Dữ Liệu:", text: " AI đề xuất giá dựa trên hơn 15 triệu hồ sơ bán hàng" },
      { bold: "Hệ Thống Thống Nhất:", text: " Hàng tồn kho, bán hàng và POS trong một nền tảng" }
    ],
    section2_6_network_effect: "Hiệu ứng mạng khuếch đại lợi thế này: khi nhiều người dùng tải lên các món để nhận dạng, mô hình AI của chúng tôi cải thiện. Khi AI cải thiện, độ chính xác nhận dạng tăng. Độ chính xác cao hơn thu hút nhiều người dùng hơn. Điều này tạo ra một vòng xoay tích cực mà đối thủ không thể dễ dàng sao chép—họ sẽ cần xây dựng cả cơ sở hạ tầng AI và cơ sở người dùng đồng thời.",
    section2_6_virtuous_cycle: "vòng xoay tích cực",
    // Section 2.7
    section2_7_title: "2.7 Hành Trình Liền Mạch: Từ Ảnh Đến Bán Trong Dưới 60 Giây",
    section2_7_intro: "Nguyên tắc cơ bản của thiết kế Metti Art là tích hợp AI phải loại bỏ mọi điểm ma sát giữa việc khám phá những gì bạn có và kiếm tiền từ nó. Các nền tảng truyền thống coi nhận dạng, quản lý hàng tồn kho và bán hàng là các quy trình riêng biệt. Metti Art thống nhất chúng thành một hành trình liền mạch.",
    section2_7_ai_principle: "tích hợp AI phải loại bỏ mọi điểm ma sát",
    section2_7_promise_title: "Lời Hứa Metti Art: Ba Bước, Mọi Nơi",
    section2_7_step1_number: "1",
    section2_7_step1_title: "NHẬN DẠNG",
    section2_7_step1_desc: "Hướng điện thoại vào bất kỳ đồ cổ, sưu tầm hoặc vật phẩm xa xỉ nào—ở bất cứ đâu trên thế giới. Tại buổi bán di sản, trong tầng gác, tại chợ trời, trong cửa hàng. AI ngay lập tức cho bạn biết bạn đang nhìn gì.",
    section2_7_step2_number: "2",
    section2_7_step2_title: "XÁC THỰC & ĐỊNH GIÁ",
    section2_7_step2_desc: "Trong vài giây, nhận trạng thái xác thực, mô tả chi tiết, bối cảnh lịch sử và phạm vi giá đề xuất dựa trên hơn 15 triệu hồ sơ bán hàng. Biết chính xác giá trị trước khi mua, bán hoặc bảo hiểm.",
    section2_7_step3_number: "3",
    section2_7_step3_title: "THÊM VÀO BẤT CỨ ĐÂU",
    section2_7_step3_desc: "Một chạm thêm món vào điểm đến bạn chọn: nhà đấu giá công khai, kho cá nhân riêng tư, hoặc kho hàng cửa hàng đại lý—nơi nó ngay lập tức có sẵn thông qua hệ thống POS tích hợp.",
    section2_7_promise_footer: "Không cần chuyên môn. Không có dịch vụ xác thực riêng. Không nhập dữ liệu thủ công. AI làm việc—bạn đưa ra quyết định.",
    section2_7_figure3_title: "Hình 3: Quy Trình Hành Trình Người Dùng",
    // Section 2.7.1
    section2_7_1_title: "2.7.1 Quản Lý Hàng Tồn Kho Cho Mọi Loại Người Dùng",
    section2_7_1_intro: "Metti Art cung cấp trải nghiệm quản lý hàng tồn kho khác biệt dựa trên nhu cầu người dùng:",
    section2_7_1_table_headers: ["Loại Người Dùng", "Tính Năng Hàng Tồn Kho", "Lợi Ích Chính"],
    section2_7_1_collector: ["Nhà Sưu Tầm Cá Nhân", "Danh mục cá nhân, theo dõi giá trị, tài liệu bảo hiểm, danh mục chia sẻ được, trạng thái \"Có Sẵn Theo Yêu Cầu\"", "Trưng bày bộ sưu tập cho nhà sưu tầm khác, nhận đề nghị mà không đăng công khai"],
    section2_7_1_casual: ["Người Bán Thường", "Hàng tồn kho đơn giản, đăng tin một chạm, định giá AI đề xuất, lịch sử giao dịch", "Bán các món thỉnh thoảng mà không học hệ thống phức tạp"],
    section2_7_1_dealer: ["Đại Lý Đồ Cổ", "Quản lý hàng tồn kho cửa hàng, nhập hàng loạt, tích hợp POS, theo dõi chi phí, lợi nhuận", "Kết nối bán hàng trực tuyến và trực tiếp với hàng tồn kho thống nhất"],
    section2_7_1_estate: ["Chuyên Gia Di Sản", "Xử lý hàng loạt, phân loại nhanh, báo cáo định giá, quản lý đa khách hàng", "Xử lý toàn bộ di sản trong vài giờ thay vì vài tuần"],
    // Section 2.7.2
    section2_7_2_title: "2.7.2 Bộ Sưu Tập Cá Nhân: Thị Trường Ẩn",
    section2_7_2_intro: "Một cơ hội chưa được khai thác đáng kể tồn tại trong các bộ sưu tập cá nhân vô hình với thị trường. Các nhà sưu tầm nghiêm túc tích lũy danh mục đầu tư trị giá hàng trăm nghìn đến hàng triệu đô la, nhưng những món này không thể khám phá vì chủ sở hữu không có cách dễ dàng để lập danh mục, định giá hoặc tiết lộ có chọn lọc. Metti Art mở khóa hàng tồn kho ẩn này:",
    section2_7_2_features: [
      { bold: "Khả Năng Hiển Thị Danh Mục (Tùy Chọn):", text: " Nhà sưu tầm có thể chọn làm cho bộ sưu tập đã lập danh mục hiển thị với nhà sưu tầm đã xác minh khác mà không đăng bán chính thức" },
      { bold: "Trạng Thái \"Có Sẵn Theo Yêu Cầu\":", text: " Các món được đánh dấu có thể có sẵn tạo nút yêu cầu, cho phép người mua quan tâm liên hệ mà không cam kết đăng công khai" },
      { bold: "Khớp Danh Sách Mong Muốn:", text: " Người mua có thể tạo danh sách mong muốn các món họ tìm kiếm. Nền tảng tự động thông báo khi các món phù hợp xuất hiện—không chỉ trong danh sách công khai, mà còn trong bộ sưu tập cá nhân đánh dấu \"Có Sẵn Theo Yêu Cầu\"" },
      { bold: "Khả Năng Khám Phá Mở Rộng:", text: " Người dùng tìm kiếm các món cụ thể thấy kết quả từ danh sách đấu giá công khai VÀ bộ sưu tập cá nhân, tăng đáng kể khả năng tìm thấy các món hiếm" }
    ],
    section2_7_2_market_impact: "Tác Động Thị Trường:",
    section2_7_2_market_impact_text: " Ước tính ngành cho thấy bộ sưu tập cá nhân đại diện cho 3-5 lần giá trị của các món được đăng tích cực trên sàn giao dịch công khai. Bằng cách cung cấp công cụ cho nhà sưu tầm lập danh mục và tiết lộ có chọn lọc tài sản của họ, Metti Art tiếp cận hàng tồn kho mà không đối thủ nào có thể đạt được—vì nó chưa bao giờ được đăng ở bất cứ đâu trước đây.",
    // Section 2.7.3
    section2_7_3_title: "2.7.3 Tích Hợp Điểm Bán Hàng (POS)",
    section2_7_3_intro: "Đối với đại lý có địa điểm vật lý, hệ thống POS tích hợp kết nối bán hàng trực tuyến và ngoại tuyến:",
    section2_7_3_features: [
      { bold: "Hàng Tồn Kho Thống Nhất:", text: " Các món được lập danh mục để bán trực tuyến xuất hiện trong POS; các món bán trực tiếp tự động gỡ khỏi trực tuyến" },
      { bold: "Nhận Dạng Tại Cửa Hàng:", text: " Sử dụng ứng dụng di động để nhận dạng các món do khách hàng mang đến, cung cấp định giá tức thì và đưa ra đề nghị mua" },
      { bold: "Hỗ Trợ Đa Thanh Toán:", text: " Thanh toán tiền mặt, thẻ và kỹ thuật số được xử lý qua nền tảng" },
      { bold: "Tạo Hóa Đơn:", text: " Hóa đơn chuyên nghiệp với chứng chỉ xác thực và tài liệu món hàng" },
      { bold: "Phân Tích Bán Hàng:", text: " Theo dõi hiệu suất tại cửa hàng so với trực tuyến, xác định danh mục bán chạy, tối ưu hóa giá" }
    ],
    // Section 2.8
    section2_8_title: "2.8 Chiến Lược Gia Nhập Thị Trường",
    section2_8_intro: "Chiến lược tiếp cận thị trường của chúng tôi ưu tiên các phân khúc giá trị cao, ít được phục vụ nơi xác thực AI mang lại sự khác biệt tối đa:",
    section2_8_phases: [
      { bold: "Giai Đoạn 1 (Tháng 1-12):", text: " Đại lý đồ cổ tại Hoa Kỳ và Đông Nam Á—thị trường phân mảnh với áp dụng công nghệ hạn chế và chi phí xác thực cao" },
      { bold: "Giai Đoạn 2 (Tháng 12-24):", text: " Mở rộng sang thị trường Châu Âu (Anh, Pháp, Đức) với truyền thống giao dịch đồ cổ lâu đời" },
      { bold: "Giai Đoạn 3 (Tháng 24-36):", text: " Gia nhập thị trường Bắc Mỹ tập trung vào bán di sản và cộng đồng nhà sưu tầm" }
    ],
    // Section 3 translations
    section3_1: "3.1 Tổng Quan Kiến Trúc Hệ Thống",
    section3_1_p1: "Nền tảng Metti Art sử dụng kiến trúc microservices được thiết kế cho khả năng mở rộng ngang, chịu lỗi và triển khai tính năng nhanh chóng. Hệ thống bao gồm bốn hệ thống con chính:",
    section3_table4_title: "Bảng 4: Kiến Trúc Quy Trình AI",
    section3_2: "3.2 Chỉ Số Hiệu Suất Hệ Thống",
    section3_3: "3.3 Kiến Trúc Dữ Liệu",
    section3_3_p1: "Nền tảng sử dụng kiến trúc dữ liệu lai kết hợp cơ sở dữ liệu quan hệ cho dữ liệu giao dịch với cơ sở dữ liệu vector cho các hoạt động liên quan đến AI:",
    // Section 3 detailed translations
    section3_subsystem1: "Quy Trình Xác Thực:",
    section3_subsystem1_desc: "Xử lý AI đa tầng với cơ chế dự phòng tự động",
    section3_subsystem2: "Động Cơ Thị Trường:",
    section3_subsystem2_desc: "Xử lý giao dịch, quản lý ký quỹ và tích hợp thanh toán",
    section3_subsystem3: "Module Sở Hữu Phân Đoạn:",
    section3_subsystem3_desc: "Đúc token, theo dõi quyền sở hữu và phân phối cổ tức",
    section3_subsystem4: "Lớp Giao Diện Người Dùng:",
    section3_subsystem4_desc: "Ứng dụng web và di động qua React/Capacitor",
    section3_2_title: "3.2 Hệ Thống Nhận Dạng AI Ba Tầng",
    section3_2_p1: "Đổi mới cốt lõi của Metti Art là quy trình nhận dạng AI xếp tầng, được thiết kế để tối đa hóa độ chính xác trong khi giảm thiểu độ trễ và chi phí tính toán. Mỗi tầng phục vụ một chức năng cụ thể với leo thang tự động khi ngưỡng tin cậy không được đáp ứng.",
    section3_figure1_title: "Hình 1: Luồng Quy Trình Nhận Dạng AI",
    section3_3_title: "3.3 Huấn Luyện Mô Hình và Chỉ Số Độ Chính Xác",
    section3_3_training_p1: "Mô hình phân loại Tầng 1 được huấn luyện trên bộ dữ liệu độc quyền bao gồm hơn 847.000 hình ảnh được gắn nhãn trên 156 danh mục chính và 2.340 danh mục phụ. Dữ liệu huấn luyện được lấy từ:",
    section3_3_training_list: ["Bộ sưu tập Smithsonian Open Access (127.000 hình ảnh)", "Kho lưu trữ nhà đấu giá đối tác (340.000 hình ảnh)", "Các món do người dùng đóng góp với xác thực chuyên gia (380.000 hình ảnh)"],
    section3_table5_title: "Bảng 5: Chỉ Số Hiệu Suất Hệ Thống AI",
    section3_table5_headers: ["Chỉ Số", "Tầng 1", "Tầng 2", "Tầng 3", "Kết Hợp"],
    section3_table5_metric1: "Độ Chính Xác Danh Mục",
    section3_table5_metric2: "Độ Chính Xác Thời Đại/Giai Đoạn",
    section3_table5_metric3: "Độ Chính Xác Định Giá (±20%)",
    section3_table5_metric4: "Độ Trễ Trung Bình",
    section3_table5_metric5: "Chi Phí Mỗi Truy Vấn",
    section3_table5_note: "Lưu ý: Các chỉ số kết hợp đại diện cho trung bình có trọng số dựa trên việc sử dụng quy trình thực tế (72% chỉ Tầng 1, 28% toàn bộ quy trình)",
    section3_4_title: "3.4 Module Xác Thực Thương Hiệu Xa Xỉ: Vấn Đề Hàng Giả 4,5 Tỷ Đô La",
    section3_4_p1: "Hàng xa xỉ giả đại diện cho một trong những mối đe dọa đáng kể nhất đối với thị trường thứ cấp, với OECD ước tính 4,5 tỷ đô la hàng thiết kế giả gia nhập hệ sinh thái bán lại hàng năm. Module Xác Thực Thương Hiệu Xa Xỉ của Metti Art cung cấp phát hiện hàng giả được hỗ trợ bởi AI chuyên biệt trên 15 thương hiệu xa xỉ lớn, đạt độ chính xác phát hiện 89,7%—tương đương với các chuyên gia xác thực con người.",
    section3_4_1_title: "3.4.1 Thách Thức Hàng Giả",
    section3_4_1_intro: "Các dịch vụ xác thực truyền thống đối mặt với ba hạn chế quan trọng mà phương pháp AI của chúng tôi giải quyết:",
    section3_4_1_list: [
      { bold: "Chi Phí:", text: " Xác thực bởi con người tốn $25-75 mỗi món, không khả thi cho các món dưới $500" },
      { bold: "Tốc Độ:", text: " Thời gian xử lý 3-7 ngày cho dịch vụ gửi qua bưu điện, không tương thích với giao dịch thị trường tức thì" },
      { bold: "Khả Năng Mở Rộng:", text: " Thiếu hụt toàn cầu các chuyên gia xác thực có trình độ giới hạn năng lực thị trường" }
    ],
    section3_table5a_title: "Bảng 5a: Phạm Vi và Độ Chính Xác Thương Hiệu Xa Xỉ",
    section3_table5a_headers: ["Thương Hiệu", "Danh Mục", "Độ Chính Xác Phát Hiện", "Hình Ảnh Huấn Luyện", "Điểm Xác Thực Chính"],
    section3_table5a_weighted: "TRUNG BÌNH CÓ TRỌNG SỐ",
    section3_table5a_all_categories: "Tất Cả Danh Mục",
    section3_table5a_combined: "Độ chính xác phát hiện kết hợp",
    section3_4_2_title: "3.4.2 Cách AI Xác Thực Hoạt Động",
    section3_4_2_p1: "Không giống như phân loại hình ảnh mục đích chung, xác thực thương hiệu xa xỉ đòi hỏi phân tích các chi tiết cấp vi mô phân biệt các món chính hãng với hàng giả. Hệ thống của chúng tôi sử dụng phương pháp chuyên biệt:",
    section3_figure2_title: "Hình 2: Quy Trình Xác Thực Thương Hiệu Xa Xỉ",
    section3_4_3_title: "3.4.3 Dữ Liệu Huấn Luyện và Phát Triển Mô Hình",
    section3_4_3_p1: "Các mô hình xác thực của chúng tôi được huấn luyện trên bộ dữ liệu được tuyển chọn cẩn thận kết hợp các ví dụ chính hãng và hàng giả:",
    section3_table5b_headers: ["Nguồn Dữ Liệu", "Hình Ảnh", "Phương Pháp Xác Minh"],
    section3_table5b_source1: "Dịch Vụ Xác Thực Đối Tác",
    section3_table5b_method1: "Các món chính hãng được chuyên gia xác minh",
    section3_table5b_source2: "Mua Từ Cửa Hàng Thương Hiệu",
    section3_table5b_method2: "Biên lai mua trực tiếp",
    section3_table5b_source3: "Kho Lưu Trữ Nhà Đấu Giá",
    section3_table5b_method3: "Hồ sơ xác thực ký gửi",
    section3_table5b_source4: "Hàng Giả Được Xác Nhận (Tịch Thu Hải Quan)",
    section3_table5b_method4: "Hồ sơ tịch thu của chính phủ",
    section3_table5b_source5: "Mua Hàng Giả Đã Biết (Nghiên Cứu)",
    section3_table5b_method5: "Mua từ các nguồn hàng giả đã biết",
    section3_4_4_title: "3.4.4 Tác Động Kinh Tế và Đề Xuất Giá Trị",
    section3_4_4_p1: "Module Xác Thực Thương Hiệu Xa Xỉ tạo ra giá trị đáng kể cho cả người mua và người bán trên thị trường xa xỉ thứ cấp:",
    section3_4_4_list: [
      { bold: "Giảm Chi Phí:", text: " $0,50-2,00 mỗi lần xác thực so với $25-75 cho dịch vụ con người (tiết kiệm hơn 95%)" },
      { bold: "Tốc Độ:", text: " Kết quả 3-8 giây so với thời gian xử lý 3-7 ngày" },
      { bold: "Khả Năng Mở Rộng:", text: " Xác thực đồng thời không giới hạn so với hạn chế năng lực con người" },
      { bold: "Ngăn Chặn Gian Lận:", text: " Ước tính $450.000 hàng giả bị chặn trong Năm 1 (1% thị trường $4,5 tỷ với 1% thâm nhập)" },
      { bold: "Niềm Tin Người Mua:", text: " Chứng chỉ xác thực tăng tỷ lệ hoàn thành giao dịch 34% (dựa trên nghiên cứu ngành)" }
    ],
    // Section 4 translations
    section4_1: "4.1 Cấu Trúc Token",
    section4_1_p1: "Token Metti Art (MAT) đại diện cho quyền chia sẻ lợi nhuận trong doanh thu nền tảng, được cấu trúc để tuân thủ các quy định chứng khoán hiện hành trong khi cung cấp sự tham gia có ý nghĩa cho nhà đầu tư.",
    section4_table6_title: "Bảng 6: Phân Phối và Cung Token",
    section4_table6_headers: ["Phân Bổ", "Token", "%", "Ghi Chú"],
    section4_table6_row1: ["Bán Công Khai", "2.000.000", "15,0%", "Ba vòng với giá tăng dần"],
    section4_table6_row2: ["Dự Trữ Nền Tảng", "5.333.334", "40,0%", "Phát triển tương lai, đối tác"],
    section4_table6_row3: ["Đội Ngũ & Cố Vấn", "3.000.000", "22,5%", "Vesting 4 năm, cliff 1 năm"],
    section4_table6_row4: ["Phần Thưởng Cộng Đồng", "2.000.000", "15,0%", "Khuyến khích người dùng, giới thiệu"],
    section4_table6_row5: ["Pool Thanh Khoản", "1.000.000", "7,5%", "Tạo lập thị trường, sàn giao dịch"],
    section4_table6_row6: ["Tổng Cung", "13.333.334", "100,0%", "Cung cố định (không đúc thêm)"],
    section4_2: "4.2 Các Vòng Bán Token",
    section4_2_p1: "Đợt bán token công khai được cấu trúc qua ba vòng với giá tăng dần, thưởng cho những người tham gia sớm trong khi đảm bảo phân phối rộng rãi:",
    section4_table7_title: "Bảng 7: Các Vòng Bán Token",
    section4_table7_headers: ["Vòng", "Giá/Token", "Token", "Số Tiền Huy Động", "Tích Lũy"],
    section4_table7_row1: ["Vòng 1 (Hạt giống)", "$0,60", "666.666", "$400.000", "$400.000"],
    section4_table7_row2: ["Vòng 2 (Riêng tư)", "$1,00", "666.667", "$666.667", "$1.066.667"],
    section4_table7_row3: ["Vòng 3 (Công khai)", "$1,40", "666.667", "$933.334", "$2.000.000"],
    section4_table7_total: ["Tổng", "$1,00 tb", "2.000.000", "$2.000.000", "$2.000.000"],
    section4_3: "4.3 Sử Dụng Quỹ Huy Động",
    section4_3_intro: "$2.000.000 huy động thông qua đợt bán token tuân theo chiến lược triển khai vốn có kỷ luật: $1.000.000 được phân bổ cho chi phí hoạt động trong 24 tháng đầu tiên, trong khi $1.000.000 còn lại được giữ làm quỹ dự trữ chiến lược cho sự bền vững dài hạn, runway khẩn cấp và mở rộng cơ hội. Cách tiếp cận này đảm bảo nền tảng có thể đạt hòa vốn hoạt động trong vòng hai năm trong khi duy trì tấm đệm tài chính đáng kể. Kế hoạch chi tiêu của chúng tôi ưu tiên đội ngũ cốt lõi tinh gọn, tăng trưởng doanh thu marketplace đấu giá và hạ tầng xác thực AI.",
    section4_table8_title: "Bảng 8: Phân Bổ Vốn $2 Triệu",
    section4_table8_headers: ["Hạng Mục", "Phân Bổ", "Số Tiền", "Cơ Sở Chiến Lược"],
    section4_table8_row1: ["Đội Ngũ & Nhân Sự (24 tháng)", "28,8%", "$576.000", "Đội ngũ cốt lõi 5 người: GĐ Điều Hành, Phát Triển KD, Lập Trình Viên/AI, Hỗ Trợ, Tiếp Cận Đại Lý"],
    section4_table8_row2: ["Công Nghệ & Hạ Tầng AI", "1,2%", "$23.400", "Dịch vụ AI (Nyckel, Visual Search), hosting, tích hợp bên thứ ba"],
    section4_table8_row3: ["Marketing & Thu Hút Đại Lý", "7,5%", "$150.000", "Tuyển dụng người bán đấu giá, marketing số, triển lãm, khuyến khích đại lý"],
    section4_table8_row4: ["Pháp Lý & Tuân Thủ", "1,0%", "$10.000", "Cố vấn pháp lý liên tục, giám sát quy định"],
    section4_table8_row5: ["Hành Chính & Dự Phòng", "12,0%", "$240.600", "Bảo hiểm, kế toán, đi lại, đệm dự phòng cho linh hoạt vận hành"],
    section4_table8_row6: ["Quỹ Dự Trữ Chiến Lược", "50%", "$1.000.000", "Bền vững dài hạn, runway khẩn cấp, mở rộng cơ hội"],
    section4_3_1: "4.3.1 Đội Ngũ & Nhân Sự: $576.000 (57,6% Vốn Triển Khai)",
    section4_3_1_why: "Tại Sao 57,6% cho Đội Ngũ:",
    section4_3_1_p1: "Lợi thế cạnh tranh của chúng tôi được xây dựng bởi con người. Chúng tôi duy trì đội ngũ cốt lõi năm người tinh gọn, mỗi người có vai trò cụ thể thiết yếu để đạt lợi nhuận. Không có vị trí thừa—mỗi nhân sự trực tiếp thúc đẩy doanh thu hoặc chất lượng sản phẩm. Đội ngũ hoạt động remote-first từ Hoa Kỳ, loại bỏ chi phí văn phòng.",
    section4_table8a_title: "Bảng 8a: Chi Tiết Đội Ngũ & Nhân Sự (24 Tháng)",
    section4_table8a_headers: ["Vai Trò", "Hàng Tháng", "Tổng 24 Tháng", "Trách Nhiệm"],
    section4_table8a_row1: ["Matt — Giám Đốc Điều Hành", "$6.500", "$156.000", "Vận hành hàng ngày, quan hệ đại lý, giám sát đấu giá, lập kế hoạch chiến lược, liên lạc nhà đầu tư, quản lý toàn bộ nhân viên"],
    section4_table8a_row2: ["Keith — Phát Triển Kinh Doanh Nghệ Thuật Phân Đoạn", "$6.500", "$156.000", "Đối tác nghệ thuật phân đoạn, tìm nguồn vật phẩm giá trị cao, quan hệ gallery và bảo tàng, cấu trúc sản phẩm đầu tư, tăng trưởng thị trường thứ cấp"],
    section4_table8a_row3: ["Lập Trình Viên Full-Stack / AI Dev", "$4.000", "$96.000", "Phát triển nền tảng, tích hợp AI (Nyckel/GPT-4), ứng dụng di động (Capacitor/iOS), hệ thống đấu giá, xử lý thanh toán, đào tạo và tối ưu mô hình"],
    section4_table8a_row4: ["Nhân Viên Hỗ Trợ Khách Hàng", "$3.500", "$84.000", "Onboard người dùng, hỗ trợ người bán, giải quyết tranh chấp đấu giá, help desk, knowledge base, quản lý cộng đồng"],
    section4_table8a_row5: ["Nhân Viên Tiếp Cận Đại Lý", "$3.500", "$84.000", "Tiếp cận trực tiếp đại lý nghệ thuật phân đoạn, theo dõi triển lãm thương mại, hỗ trợ onboard đại lý, quản lý quan hệ, bảo trì CRM"],
    section4_3_2: "4.3.2 Công Nghệ & Hạ Tầng AI: $23.400 (2,3% Vốn Triển Khai)",
    section4_3_2_why: "Tại Sao 2,3% cho Công Nghệ:",
    section4_3_2_p1: "Chi phí công nghệ của chúng tôi rất thấp vì chúng tôi tận dụng các nền tảng cloud hiện có và dịch vụ AI trả theo sử dụng. Nyckel xử lý phân loại hình ảnh theo thương hiệu với $500/tháng, Visual Search AI cung cấp nhận dạng hình ảnh dự phòng với $75/tháng, và cloud hosting bao phủ hạ tầng của chúng tôi với $200/tháng. Khi khối lượng đấu giá tăng, chi phí AI tăng tỷ lệ nhưng vẫn chỉ là một phần rất nhỏ so với doanh thu hoa hồng mà chúng tạo ra.",
    section4_table8b_title: "Bảng 8b: Chi Tiết Công Nghệ & AI (24 Tháng)",
    section4_table8b_row1: ["Dịch Vụ AI (Nyckel, Visual Search)", "$13.800", "Hàm phân loại Nyckel theo thương hiệu ($500/tháng), Visual Search AI dự phòng ($75/tháng); tăng theo khối lượng xác thực"],
    section4_table8b_row2: ["Cloud Hosting & Hạ Tầng", "$4.800", "Cloud hosting, database PostgreSQL, CDN, lưu trữ hình ảnh ($200/tháng)"],
    section4_table8b_row3: ["Dịch Vụ Bên Thứ Ba", "$4.800", "Xử lý thanh toán Stripe, dịch vụ email/thông báo (Resend), phân tích, tài khoản nhà phát triển Apple/Google ($200/tháng)"],
    section4_3_3: "4.3.3 Marketing & Thu Hút Đại Lý: $150.000 (15% Vốn Triển Khai)",
    section4_3_3_why: "Tại Sao 15% cho Marketing:",
    section4_3_3_p1: "Doanh thu đấu giá là con đường chính để đạt lợi nhuận. Mỗi đồng marketing đều tập trung vào một mục tiêu: đưa người bán lên danh sách đấu giá trên nền tảng của chúng tôi. Nhiều danh sách đấu giá hơn nghĩa là nhiều hoạt động đấu thầu hơn, giá bán cuối cùng cao hơn và hoa hồng 12-15% trên mỗi giao dịch. Chúng tôi nhắm vào các đại lý đồ cổ, công ty bán estate sale và nhà sưu tập hiện đang bán qua các nhà đấu giá truyền thống với phí 25-50%. Hoa hồng 12-15% của chúng tôi ngay lập tức hấp dẫn. Chi tiêu marketing tập trung vào Năm 1 để xây dựng cơ sở người bán ban đầu, sau đó chuyển sang giữ chân và tăng trưởng tự nhiên trong Năm 2.",
    section4_table8c_title: "Bảng 8c: Chi Tiết Marketing & Thu Hút Đại Lý (24 Tháng)",
    section4_table8c_row1: ["Marketing Số (Thu Hút Người Bán Đấu Giá)", "$80.000", "Google Ads nhắm 'bán đồ cổ trực tuyến,' chiến dịch Facebook/Instagram giới thiệu câu chuyện thành công đấu giá, SEO cho 'nền tảng đấu giá đồ cổ,' content marketing với case study xác thực"],
    section4_table8c_row2: ["Triển Lãm & Sự Kiện Ngành", "$30.000", "Sự kiện Antique Roadshow, hội chợ đồ cổ khu vực, hội nghị hiệp hội đại lý—tuyển dụng người bán trực tiếp với demo xác thực AI trực tiếp"],
    section4_table8c_row3: ["Khuyến Khích Onboard Đại Lý", "$25.000", "3 phiên đấu giá đầu tiên miễn hoa hồng cho đại lý mới, giảm hoa hồng cho người bán khối lượng lớn, thưởng giới thiệu cho đại lý mang đại lý khác đến"],
    section4_table8c_row4: ["Phát Triển Thương Hiệu & Nội Dung", "$15.000", "Video chứng thực từ người bán sớm, case study độ chính xác xác thực, thông cáo báo chí cho kết quả đấu giá mốc quan trọng"],
    section4_3_4: "4.3.4 Pháp Lý & Tuân Thủ: $10.000 (1% Vốn Triển Khai)",
    section4_3_4_why: "Tại Sao 1% cho Pháp Lý:",
    section4_3_4_p1: "Chúng tôi đã có ý kiến pháp lý token và tuân thủ AML/KYC được xử lý nội bộ. Phân bổ này bao gồm cố vấn pháp lý liên tục khi nền tảng mở rộng.",
    section4_3_4_list: [
      { bold: "Cố Vấn Pháp Lý Liên Tục:", text: " $10.000 — Retainer cố vấn chung cho tranh chấp marketplace, giám sát quy định, cập nhật điều khoản dịch vụ và câu hỏi tuân thủ" }
    ],
    section4_3_5: "4.3.5 Quỹ Dự Trữ Chiến Lược: $1.000.000 (50% Tổng Huy Động)",
    section4_3_5_p1: "Một nửa tổng số tiền huy động được giữ dự trữ. Đây không phải vốn nhàn rỗi—đó là chiến lược có chủ đích để đảm bảo tồn tại dài hạn và tạo ra tính linh hoạt. Startup thất bại khi hết tiền. Bằng cách dự trữ $1.000.000, chúng tôi đảm bảo rằng ngay cả khi mục tiêu doanh thu mất nhiều thời gian hơn dự kiến, công ty vẫn tồn tại. Quỹ dự trữ cũng cho phép chúng tôi hành động trước các cơ hội chiến lược—mua lại cơ sở người dùng của đối thủ, hợp tác với nhà đấu giá lớn, hoặc mở rộng sang thị trường địa lý mới—mà không cần huy động thêm vốn.",
    section4_3_5_list: [
      { bold: "Runway Khẩn Cấp:", text: " $500.000 — Bao gồm 12+ tháng hoạt động cốt lõi nếu tốc độ tăng doanh thu chậm hơn dự kiến. Đảm bảo công ty không bao giờ đối mặt khủng hoảng tiền mặt trong giai đoạn tăng trưởng quan trọng" },
      { bold: "Mở Rộng Chiến Lược:", text: " $300.000 — Dự trữ cho cơ hội tác động cao: mua lại mạng lưới đại lý, thỏa thuận cấp phép với nhà đấu giá, mở rộng địa lý sang thị trường Châu Âu hoặc Châu Á" },
      { bold: "Dự Phòng & Bảo Hiểm:", text: " $200.000 — Thách thức pháp lý không lường trước, sự cố bảo mật, thay đổi quy định, hoặc suy thoái thị trường. Cung cấp đệm tài chính chống lại các sự kiện thiên nga đen" }
    ],
    section4_3_6: "4.3.6 Lịch Trình Chi Phí Hai Năm",
    section4_3_6_p1: "Bảng sau đây cho thấy chi phí dự kiến theo quý trong giai đoạn triển khai 24 tháng. Chi phí tập trung vào Năm 1 do thiết lập pháp lý ban đầu, ra mắt marketing và chi phí onboard, sau đó ổn định vào Năm 2 khi đội ngũ và hệ thống đã vào guồng.",
    section4_table8d_title: "Bảng 8d: Dự Báo Chi Phí Theo Quý (24 Tháng)",
    section4_table8d_headers: ["Hạng Mục Chi Phí", "Tổng Năm 1", "Tổng Năm 2", "Tổng 24 Tháng"],
    section4_table8d_row1: ["Đội Ngũ & Nhân Sự", "$288.000", "$288.000", "$576.000"],
    section4_table8d_row2: ["Công Nghệ & AI", "$11.700", "$11.700", "$23.400"],
    section4_table8d_row3: ["Marketing & Thu Hút", "$90.000", "$60.000", "$150.000"],
    section4_table8d_row4: ["Pháp Lý & Tuân Thủ", "$7.500", "$2.500", "$10.000"],
    section4_table8d_row5: ["Hành Chính & Dự Phòng", "$122.800", "$117.800", "$240.600"],
    section4_table8d_total: ["TỔNG TRIỂN KHAI", "$520.000", "$480.000", "$1.000.000"],
    section4_3_7: "4.3.7 Mục Tiêu Doanh Thu Hai Năm: Chiến Lược Đấu Giá Đầu Tiên",
    section4_3_7_p1: "Chiến lược doanh thu của chúng tôi được xây dựng dựa trên một nhận thức đơn giản: đấu giá tạo ra tỷ lệ hoa hồng cao nhất (12-15%) và tạo ra sự tham gia nền tảng nhiều nhất. Mọi tính năng chúng tôi xây dựng, mọi đại lý chúng tôi onboard và mọi đồng marketing chúng tôi chi đều hướng tới thúc đẩy khối lượng đấu giá. Xác thực AI là điểm thu hút—nó mang lại sự tự tin cho người bán để niêm yết và người mua để đấu thầu. Đấu giá là động cơ doanh thu.",
    section4_3_7_why: "Tại Sao Đấu Giá Đầu Tiên:",
    section4_3_7_why_text: "Hoa hồng đấu giá ở mức 12-15% cao hơn 50% so với hoa hồng giá cố định (8-10%). Đấu giá cũng tạo ra đấu thầu cạnh tranh đẩy giá cuối cùng cao hơn so với niêm yết giá cố định—nghĩa là hoa hồng cao hơn trên giá bán cao hơn. Một món $1.000 bán giá cố định kiếm được $80-100 hoa hồng. Cùng món đó tại đấu giá có thể bán được $1.200-1.500 sau đấu thầu cạnh tranh, kiếm được $144-225 hoa hồng. Đấu giá cũng thúc đẩy sự tham gia lặp lại: người đấu thầu quay lại nền tảng nhiều lần trong các phiên đấu giá đang hoạt động, tăng hoạt động tổng thể của nền tảng.",
    section4_table8e_title: "Bảng 8e: Mục Tiêu Doanh Thu Hai Năm",
    section4_table8e_headers: ["Nguồn Doanh Thu", "Mục Tiêu Năm 1", "Mục Tiêu Năm 2", "Tổng 2 Năm"],
    section4_table8e_row1: ["Hoa Hồng Đấu Giá (12-15%)", "$1.000.000", "$9.600.000", "$10.600.000"],
    section4_table8e_row2: ["Hoa Hồng Giá Cố Định (8-10%)", "$520.000", "$4.800.000", "$5.320.000"],
    section4_table8e_row3: ["Xác Thực Bởi Người ($50/món)", "$350.000", "$3.200.000", "$3.550.000"],
    section4_table8e_row4: ["Phí Phát Hành Nghệ Thuật Phân Đoạn (2,5%)", "$300.000", "$3.200.000", "$3.500.000"],
    section4_table8e_row5: ["Phí Nhận Dạng AI (Premium)", "$200.000", "$1.600.000", "$1.800.000"],
    section4_table8e_row6: ["Phí Niêm Yết Nổi Bật", "$230.000", "$1.600.000", "$1.830.000"],
    section4_table8e_total: ["TỔNG DOANH THU", "$2.600.000", "$24.000.000", "$26.600.000"],
    section4_3_7_milestones: "Cột Mốc Chính:",
    section4_3_7_milestones_list: [
      { bold: "Tháng 6:", text: " 100 người bán đấu giá hoạt động, $4M GMV đấu giá, lực kéo doanh thu đầu tiên" },
      { bold: "Tháng 12:", text: " 500 người bán hoạt động, $20M GMV tích lũy, tốc độ doanh thu hàng năm $2,6M" },
      { bold: "Tháng 18:", text: " 1.500 người bán hoạt động, $80M GMV tích lũy, nghệ thuật phân đoạn tạo ra giao dịch thị trường thứ cấp đáng kể" },
      { bold: "Tháng 24:", text: " 3.000+ người bán hoạt động, $205M GMV tích lũy, $24M doanh thu hàng năm, nền tảng có lợi nhuận cao và sẵn sàng cho Series B" }
    ],
    section4_3_7_breakeven: "Con Đường Đến Hòa Vốn:",
    section4_3_7_breakeven_text: "Với $10.000.000 chi phí hoạt động Năm 2 và $24.000.000 doanh thu dự kiến Năm 2, nền tảng có lợi nhuận đáng kể từ Năm 1. Vị thế tài chính mạnh này có nghĩa quỹ dự trữ chiến lược $1.000.000 không bị đụng đến, cung cấp runway cho tăng trưởng tích cực và định vị công ty cho vòng gọi vốn Series B vào Năm 3 để tài trợ mở rộng toàn quốc.",
    section4_3_7_seriesb: "Gọi Vốn Vòng B & Chuẩn Bị IPO (Năm 3):",
    section4_3_7_seriesb_text: "Với doanh thu dự kiến Năm 2 là $24M và quỹ đạo doanh thu Năm 3 là $100M, công ty sẽ ở vị thế tốt cho vòng gọi vốn Series B vào Năm 3. Đợt huy động tiếp theo này sẽ tài trợ mở rộng địa lý (thị trường Châu Âu và Châu Á), mở rộng đội ngũ từ 5 lên 15+ người, đối tác nhà đấu giá doanh nghiệp và khả năng AI tiên tiến. Kinh tế đơn vị mạnh và mô hình doanh thu đã được chứng minh từ Năm 1-2 sẽ cung cấp các chỉ số hấp dẫn cho nhà đầu tư tổ chức.",
    section4_3_7_ipo: "Ý Định IPO Năm 3 & Cơ Hội Thoái Vốn Cho Chủ Sở Hữu Token:",
    section4_3_7_ipo_text: "Metti Group có ý định theo đuổi Phát Hành Cổ Phiếu Lần Đầu (IPO) vào Năm 3, nhắm mục tiêu niêm yết trên một sàn giao dịch lớn. Với doanh thu gộp dự kiến Năm 3 là $100M và doanh thu ròng $60M, công ty sẽ có định giá đáng kể dựa trên bội số thị trường tương đương (thường 8-15x doanh thu cho các sàn thương mại số tăng trưởng cao). IPO này đại diện cho cơ hội thoái vốn mang tính bước ngoặt cho chủ sở hữu token: token có thể được chuyển đổi hoặc trao đổi thành cổ phiếu giao dịch công khai theo định giá IPO, cho phép nhà đầu tư sớm thực hiện lợi nhuận vốn đáng kể ngoài các khoản phân phối hàng quý đã nhận. Đến Năm 3, riêng phân phối tích lũy đã trả lại $5.648 mỗi 1.000 token—và IPO cung cấp con đường mở khóa toàn bộ giá trị doanh nghiệp của nền tảng. Chủ sở hữu token tham gia từ Vòng 1 ($0,60/token) hoặc Vòng 2 ($1,00/token) sẽ được hưởng lợi từ cả phân phối tích lũy và phần thưởng chuyển đổi cổ phần tại IPO. Cấu trúc lợi nhuận kép này—chia sẻ doanh thu liên tục cộng thoái vốn cổ phần—được thiết kế để mang lại giá trị vượt trội cho những người ủng hộ sớm hệ sinh thái Metti.",
    section4_4: "4.4 Dự Báo Tài Chính",
    section4_4_p1: "Các dự báo sau dựa trên kịch bản thâm nhập thị trường cơ sở của chúng tôi (0,10% SAM) và giả định tỷ lệ doanh thu thận trọng phù hợp với tiêu chuẩn ngành:",
    section4_table9_title: "Bảng 9: Dự Báo Tài Chính 5 Năm (Trường Hợp Cơ Sở)",
    section4_table9_headers: ["Chỉ Số", "Năm 1", "Năm 2", "Năm 3", "Năm 4", "Năm 5"],
    section4_table9_note: "Lưu ý: Dự báo là ước tính và kết quả thực tế có thể khác biệt đáng kể. Xem Yếu Tố Rủi Ro (Phần 6).",
    section4_5: "4.5 Phân Tích Lợi Nhuận Chủ Sở Hữu Token",
    section4_5_p1: "Dựa trên các dự báo trên, chúng tôi có thể mô hình hóa lợi nhuận dự kiến cho chủ sở hữu token qua ba vòng bán:",
    section4_table10_title: "Bảng 10: Lợi Nhuận Dự Kiến Chủ Sở Hữu Token (Mỗi 1.000 Token)",
    section4_table10_headers: ["Vòng", "Đầu Tư", "Lợi Nhuận Năm 3", "Lợi Nhuận Năm 5", "Tích Lũy 5 Năm"],
    section4_table10_note: "Tính toán: (Quỹ Hàng Năm / 2.000.000 token bán công khai) x 1.000 token. Tích lũy bao gồm tất cả phân phối Năm 1-5.",
    // Section 5 translations
    section5_1: "5.1 Phân Tích Nguồn Doanh Thu: Tại Sao Những Con Số Này Hợp Lý",
    section5_1_p1: "Nền tảng Metti Art tạo doanh thu thông qua sáu cơ chế riêng biệt, mỗi cơ chế được thiết kế để nắm bắt giá trị tại các điểm khác nhau trong hành trình người dùng. Cấu trúc giá của chúng tôi được so sánh với các nhà lãnh đạo ngành và được xác nhận thông qua nghiên cứu người dùng với 47 đại lý đồ cổ trên khắp Hoa Kỳ, Việt Nam và Châu Âu.",
    section5_table11_title: "Bảng 11: Tóm Tắt Nguồn Doanh Thu",
    section5_1_1: "5.1.1 Tại Sao Tỷ Lệ Hoa Hồng Của Chúng Tôi Có Thể Đạt Được",
    section5_1_1_fixed: "Giá Cố Định (8-10%):",
    section5_1_1_fixed_text: "Chúng tôi cố ý định giá thấp hơn đối thủ (1stDibs ở mức 15-20%, eBay ở mức 12,9%) để thu hút người bán trong giai đoạn gia nhập thị trường. Tỷ lệ thấp hơn của chúng tôi bền vững vì tự động hóa AI giảm chi phí vận hành 60% so với các nền tảng đòi hỏi xác minh thủ công. Hoa hồng chia 5% người mua / 5% người bán, cấu trúc đã được StockX chứng minh thành công trong thị trường bán lại giày thể thao.",
    section5_1_1_auction: "Đấu Giá (12-15%):",
    section5_1_1_auction_text: "Các nhà đấu giá truyền thống tính phí người mua 20-25% cộng hoa hồng người bán. Tỷ lệ thấp hơn đáng kể của chúng tôi định vị chúng tôi là lựa chọn tiết kiệm chi phí cho các món trong phạm vi $500-$50.000—nơi mức tối thiểu của nhà đấu giá truyền thống làm cho việc ký gửi nhỏ không kinh tế.",
    section5_1_1_fractional: "Tài Sản Phân Đoạn (2,5% phát hành + 1% thứ cấp):",
    section5_1_1_fractional_text: "Masterworks, người dẫn đầu thị trường trong đầu tư nghệ thuật phân đoạn, tính phí quản lý hàng năm 1,5% cộng 20% lợi nhuận. Mô hình phí cố định của chúng tôi minh bạch hơn và định vị cạnh tranh cho đồ cổ, nơi thời gian tăng giá khác với nghệ thuật cao cấp.",
    section5_1_2: "5.1.2 Tại Sao Định Giá Nhận Dạng AI Hoạt Động",
    section5_1_2_p1: "Thẩm định chuyên gia truyền thống tốn $150-500 mỗi món với thời gian 2-4 tuần. Nhận dạng AI của chúng tôi ở mức $2,99-9,99 cung cấp kết quả trong vài giây—giảm chi phí 50 lần và cải thiện tốc độ 10.000 lần. Nghiên cứu người dùng cho thấy 78% đại lý được khảo sát sẵn sàng trả $5-10 để nhận dạng tức thì thay vì chờ thẩm định truyền thống.",
    section5_1_2_p2: "Các mức giá phản ánh giá trị được cung cấp:",
    section5_1_2_list: [
      { bold: "Cơ Bản ($2,99):", text: " Nhận dạng danh mục, ước tính niên đại, đánh giá tình trạng" },
      { bold: "Tiêu Chuẩn ($4,99):", text: " Cơ bản + mô tả chi tiết, bối cảnh lịch sử, doanh số so sánh" },
      { bold: "Cao Cấp ($9,99):", text: " Tiêu chuẩn + tài liệu sẵn sàng chứng nhận, nghiên cứu xuất xứ, định giá bảo hiểm" }
    ],
    section5_2: "5.2 Kinh Tế Đơn Vị: Cách Chúng Tôi Kiếm Tiền Trên Mỗi Giao Dịch",
    section5_2_intro: "Hiểu lợi nhuận trên mỗi giao dịch là quan trọng để đánh giá khả năng mở rộng nền tảng. Phân tích sau phân tích chính xác chúng tôi kiếm được bao nhiêu so với chi bao nhiêu trên mỗi loại giao dịch, và tại sao các biên độ này cho phép tăng trưởng bền vững.",
    section5_table12_title: "Bảng 12: Tỷ Lệ Hoa Hồng Nền Tảng",
    section5_table12_headers: ["Loại Giao Dịch", "Hoa Hồng", "Phân Chia", "Ước Tính Khối Lượng Năm 3"],
    section5_2_1: "5.2.1 Hiểu Cấu Trúc Chi Phí Của Chúng Tôi",
    section5_2_1_payment: "Tại Sao Xử Lý Thanh Toán Là Chi Phí Lớn Nhất:",
    section5_2_1_payment_text: "Stripe tính phí 2,9% + $0,30 mỗi giao dịch. Trên giao dịch giá cố định $850, điều này bằng $24,95—chiếm 29% doanh thu hoa hồng của chúng tôi. Điều này không thể tránh khỏi cho xử lý thanh toán an toàn nhưng mở rộng tuyến tính với khối lượng. Khi giá trị giao dịch tăng, tỷ lệ phần trăm này giảm so với hoa hồng.",
    section5_2_1_ai: "Tại Sao Chi Phí AI Không Đáng Kể:",
    section5_2_1_ai_text: "Hệ thống AI ba tầng của chúng tôi có chi phí khoảng $0,045 mỗi nhận dạng đầy đủ (Nyckel: $0,002, Tìm Kiếm Hình Ảnh: $0,008, GPT-4: $0,035). Với 72% giải quyết ở Tầng 1, hầu hết các món chỉ tốn $0,002 để xử lý. Điều này tạo ra lợi thế chi phí so với các nền tảng đòi hỏi xác minh con người ($5-15 mỗi món).",
    section5_2_1_fractional: "Tại Sao Phân Đoạn Cho Thấy Đóng Góp Âm:",
    section5_2_1_fractional_text: "Phí phát hành 2,5% ban đầu trên tài sản phân đoạn $15.000 ($375) bị bù đắp bởi xử lý thanh toán cao trên toàn bộ số tiền ($435). Tuy nhiên, tài sản phân đoạn tạo ra phí 1% định kỳ trên tất cả giao dịch thị trường thứ cấp. Với trung bình 8 giao dịch mỗi năm mỗi cổ phần, giá trị trọn đời mỗi tài sản phân đoạn vượt quá $1.200.",
    section5_3: "5.3 Cơ Chế Phân Phối Lợi Nhuận",
    section5_3_intro: "Đề xuất giá trị cốt lõi cho chủ sở hữu token là phân phối lợi nhuận hàng quý đại diện cho 15% doanh thu thuần nền tảng. Phần này chi tiết chính xác cách chúng tôi tính toán, khi nào chúng tôi thanh toán, và tại sao chúng tôi chọn cấu trúc này thay vì các lựa chọn khác.",
    section5_3_1: "5.3.1 Tại Sao 15% Chia Sẻ Lợi Nhuận?",
    section5_3_1_p1: "Chúng tôi đánh giá nhiều mô hình phân phối lợi nhuận trước khi chọn 15% doanh thu thuần:",
    section5_3_1_list: [
      { bold: "Tỷ lệ cao hơn (20-25%):", text: " Sẽ hạn chế năng lực tái đầu tư và làm chậm tăng trưởng nền tảng, giảm giá trị token dài hạn" },
      { bold: "Tỷ lệ thấp hơn (5-10%):", text: " Liên kết không đủ với chủ sở hữu token; giảm sức hấp dẫn của đề xuất đầu tư" },
      { bold: "Dựa trên lợi nhuận (% thu nhập ròng):", text: " Quá biến động; quyết định kế toán có thể thao túng số tiền phân phối" },
      { bold: "Dựa trên doanh thu (% tổng):", text: " Được chọn vì minh bạch, có thể dự đoán, và gắn trực tiếp với hoạt động nền tảng" }
    ],
    section5_3_1_conclusion: "Tỷ lệ 15% cân bằng lợi nhuận chủ sở hữu token với yêu cầu tăng trưởng nền tảng. Các nền tảng tương đương (Masterworks, Rally) thường phân bổ 15-25% lợi nhuận cho nhà đầu tư, và mô hình dựa trên doanh thu ròng của chúng tôi phù hợp với tiêu chuẩn ngành này đồng thời cung cấp phân phối minh bạch, dự đoán được.",
    section5_3_2: "5.3.2 Tính Toán Phân Phối: Từng Bước",
    section5_3_2_title: "Tính Toán Quỹ Phân Phối Hàng Quý (QDP):",
    section5_3_2_steps: [
      { step: "Bước 1:", title: "Tính Doanh Thu Nền Tảng Gộp", desc: "Tất cả hoa hồng + đăng ký + phí AI + danh sách nổi bật" },
      { step: "Bước 2:", title: "Trừ Chi Phí Vận Hành", desc: "Xử lý thanh toán + chi phí AI + hosting + hỗ trợ + chi phí chung" },
      { step: "Bước 3:", title: "Trừ Dự Trữ Hàng Quý (5%)", desc: "Duy trì cho ổn định hoạt động và chi phí không lường trước" },
      { step: "Bước 4:", title: "Tính Quỹ Chủ Sở Hữu Token", desc: "QDP = Doanh Thu Ròng × 15%" },
      { step: "Bước 5:", title: "Tính Phân Phối Mỗi Token", desc: "PTD = QDP ÷ 2.000.000 token bán công khai" }
    ],
    section5_3_3: "5.3.3 Ví Dụ Thực Tế: Phân Phối Quý 4 Năm 3",
    section5_3_3_title: "Giả Định Hiệu Suất Quý 4 Năm 3 Trường Hợp Cơ Sở:",
    section5_3_3_scenario: "5.3.3 Phân Tích Kịch Bản: Lợi Nhuận Chủ Sở Hữu Token",
    section5_3_3_p1: "Phân tích sau đây mô hình hóa lợi nhuận tiềm năng qua các kịch bản thận trọng, cơ sở và lạc quan, kết hợp độ nhạy với điều kiện thị trường và tăng trưởng nền tảng:",
    section5_table13_title: "Bảng 13: Lịch Phân Phối Hàng Quý",
    section5_table13_headers: ["Quý", "Ngày Chốt", "Kỳ Tính Toán", "Ngày Phân Phối"],
    section5_table14_title: "Bảng 14: Kịch Bản Phân Phối Hàng Năm (Mỗi 1.000 Token Sở Hữu)",
    section5_table14_headers: ["Năm", "Thận Trọng", "Trường Hợp Cơ Sở", "Lạc Quan"],
    section5_table14_cumulative: "Tích Lũy 5 Năm",
    section5_table14_note: "Dựa trên 2.000.000 token bán công khai. Thận trọng = 50% trường hợp cơ sở; Lạc quan = 200% trường hợp cơ sở.",
    section5_4: "5.4 So Sánh với Đầu Tư Truyền Thống",
    section5_4_p1: "Để đặt lợi nhuận tiềm năng trong bối cảnh, chúng tôi so sánh Token Metti Art với các lựa chọn đầu tư truyền thống có hồ sơ rủi ro tương tự:",
    section5_table15_title: "Bảng 15: Ma Trận So Sánh Đầu Tư",
    section5_table15_headers: ["Loại Đầu Tư", "Lợi Suất Điển Hình", "Thanh Khoản", "Mức Rủi Ro"],
    section5_table15_note: "Lợi suất Token Metti Art được tính: (Phân Phối Năm 5 ÷ Giá Vòng 2) = ($36.525 ÷ $1.000) = 3.653%",
    // Section 6 translations
    section6_1: "6.1 Khung Đánh Giá Rủi Ro",
    section6_1_p1: "Phần này trình bày phân tích rủi ro toàn diện sử dụng phương pháp ma trận xác suất-tác động. Rủi ro được phân loại theo sáu chiều: thị trường, công nghệ, quy định, vận hành, tài chính và cạnh tranh.",
    section6_table16_title: "Bảng 16: Ma Trận Đánh Giá Rủi Ro",
    section6_table16_headers: ["Danh Mục Rủi Ro", "Rủi Ro Cụ Thể", "Xác Suất", "Tác Động", "Điểm"],
    section6_table16_note: "Điểm = Xác Suất (1-4) × Tác Động (1-4). Điểm 12+ đòi hỏi chiến lược giảm thiểu tích cực.",
    section6_2: "6.2 Rủi Ro Công Nghệ",
    section6_2_1: "6.2.1 Suy Giảm Độ Chính Xác AI",
    section6_2_1_list: [
      {bold: "Rủi ro:", text: " Độ chính xác mô hình giảm do trôi dữ liệu hoặc đầu vào đối kháng"},
      {bold: "Giảm thiểu:", text: " Giám sát liên tục, thử nghiệm A/B, vòng phản hồi chuyên gia"},
      {bold: "Dự phòng:", text: " Chuyển sang hệ thống AI Tier 2/3; hàng đợi xem xét thủ công cho các mục độ tin cậy thấp"}
    ],
    section6_2_2: "6.2.2 Thách Thức Khả Năng Mở Rộng",
    section6_2_2_list: [
      {bold: "Rủi ro:", text: " Cơ sở hạ tầng không thể xử lý nhu cầu cao điểm trong các sự kiện lớn"},
      {bold: "Giảm thiểu:", text: " Cơ sở hạ tầng đám mây tự động mở rộng, triển khai CDN, kiểm tra tải"},
      {bold: "Dự phòng:", text: " Xử lý dựa trên hàng đợi với ưu tiên cho người dùng cao cấp"}
    ],
    section6_2_3: "6.2.3 Vi Phạm Bảo Mật Dữ Liệu",
    section6_2_3_list: [
      {bold: "Rủi ro:", text: " Dữ liệu người dùng hoặc thông tin tài chính bị xâm phạm"},
      {bold: "Giảm thiểu:", text: " Mã hóa đầu cuối, tuân thủ SOC 2, kiểm tra xâm nhập định kỳ"},
      {bold: "Dự phòng:", text: " Kế hoạch ứng phó sự cố, bảo hiểm mạng, giao thức thông báo người dùng"}
    ],
    section6_2_4: "6.2.4 Phụ Thuộc API Bên Thứ Ba",
    section6_2_4_list: [
      {bold: "Rủi ro:", text: " Các API quan trọng (GPT-4, Stripe, Visual Search) không khả dụng hoặc thay đổi giá"},
      {bold: "Giảm thiểu:", text: " Chiến lược đa nhà cung cấp, phản hồi được lưu trữ, SLA đã thương lượng"},
      {bold: "Dự phòng:", text: " Tích hợp nhà cung cấp thay thế sẵn sàng triển khai trong 48 giờ"}
    ],
    section6_3: "6.3 Phân Tích Độ Nhạy Tài Chính",
    section6_table17_title: "Bảng 17: Phân Tích Độ Nhạy - Lợi Nhuận Chủ Sở Hữu Token Năm 5",
    section6_table17_note: "Giá trị đại diện cho phân phối hàng năm mỗi 1.000 token trong Năm 5",
    section6_4: "6.4 Phân Tích Kịch Bản Xấu Nhất",
    section6_4_p1: "Trong kịch bản xấu nhất kết hợp nhiều yếu tố bất lợi (giảm 50% GMV dự báo, tỷ lệ thu thấp hơn 20%, chi phí vận hành cao hơn 30%), phân phối cho chủ sở hữu token Năm 5 sẽ khoảng $10.227 mỗi 1.000 token—đại diện cho lợi nhuận 1.023% trên giá mua Vòng 2. Mặc dù thấp hơn đáng kể so với dự báo cơ sở, kịch bản này vẫn mang lại lợi nhuận tích cực cho chủ sở hữu token, chứng minh mô hình kinh doanh vững chắc của nền tảng.",
    // Section 7 translations
    section7_1: "7.1 Các Giai Đoạn Phát Triển",
    section7_1_p1: "Phát triển nền tảng Metti Art tuân theo phương pháp agile với các mốc hàng quý. Lộ trình được cấu trúc qua bốn giai đoạn kéo dài 24 tháng từ khi hoàn thành bán token.",
    section7_table18_title: "Bảng 18: Lộ Trình Phát Triển và Mốc Quan Trọng",
    section7_table18_headers: ["Giai Đoạn", "Thời Gian", "Sản Phẩm Chính", "Chỉ Số Thành Công"],
    section7_phase1: "Giai Đoạn 1: Nền Tảng",
    section7_phase1_deliverables: ["Hoàn thành bán token", "Ra mắt MVP nền tảng", "Triển khai hệ thống AI", "Đối tác đại lý ban đầu"],
    section7_phase1_metrics: ["$2M huy động", "5.000 người dùng", "$5M GMV"],
    section7_phase2: "Giai Đoạn 2: Tăng Trưởng",
    section7_phase2_deliverables: ["Ra mắt ứng dụng di động (iOS/Android)", "Hệ thống đấu giá trực tiếp", "Tích hợp POS", "Mở rộng Đông Nam Á"],
    section7_phase2_metrics: ["$20M GMV", "20.000 người dùng", "500 người bán hoạt động"],
    section7_phase3: "Giai Đoạn 3: Phân Đoạn",
    section7_phase3_deliverables: ["Ra mắt sở hữu phân đoạn", "Thị trường giao dịch thứ cấp", "Gia nhập thị trường Châu Âu", "Bảng điều khiển phân tích nâng cao"],
    section7_phase3_metrics: ["$100M GMV", "50.000 người dùng", "$25M tài sản phân đoạn"],
    section7_phase4: "Giai Đoạn 4: Quy Mô",
    section7_phase4_deliverables: ["Ra mắt Bắc Mỹ", "Chương trình đối tác API", "Giải pháp white-label", "Tích hợp bảo hiểm"],
    section7_phase4_metrics: ["$185M GMV", "100.000 người dùng", "Đạt lợi nhuận"],
    section7_2: "7.2 Lịch Trình Phát Triển Kỹ Thuật",
    section7_figure4_title: "Hình 4: Biểu Đồ Gantt Mốc Kỹ Thuật",
    section7_3: "7.3 Phân Bổ Nguồn Lực",
    section7_3_p1: "Nguồn lực phát triển sẽ được phân bổ theo ưu tiên giai đoạn, với linh hoạt điều chỉnh dựa trên phản hồi thị trường và cơ hội chiến lược:",
    section7_table19_title: "Bảng 19: Kế Hoạch Mở Rộng Đội Ngũ",
    section7_table19_headers: ["Chức Năng", "Giai Đoạn 1", "Giai Đoạn 2", "Giai Đoạn 3", "Giai Đoạn 4"],
    section7_table19_total: "Tổng Nhân Sự",
    // Section 8 translations
    section8_1: "8.1 Cấu Trúc Công Ty",
    section8_1_p1: "Metti Group Holdings Inc. được thành lập tại California, Hoa Kỳ, hoạt động theo các quy định liên bang và tiểu bang hiện hành. Cấu trúc công ty được thiết kế để hỗ trợ hoạt động quốc tế trong khi duy trì tuân thủ quy định.",
    section8_1_list: [
      { bold: "Khu Vực Pháp Lý:", text: " California, Hoa Kỳ (đăng ký Delaware/California)" },
      { bold: "Tổ Chức Phát Hành Token:", text: " Metti Group Holdings Inc." },
      { bold: "Đơn Vị Vận Hành Nền Tảng:", text: " Metti Art (tên thương mại)" },
      { bold: "Cố Vấn Pháp Lý:", text: " Đã tham gia tại các khu vực pháp lý Mỹ, Anh, Singapore, Việt Nam" }
    ],
    section8_2: "8.2 Phân Loại Pháp Lý Token",
    section8_2_p1: "Token Metti Art được cấu trúc như quyền tham gia lợi nhuận, không phải công cụ vốn chủ sở hữu hoặc chứng khoán. Phân loại này dựa trên các đặc điểm sau:",
    section8_2_list: [
      { bold: "Không có quyền sở hữu:", text: " Token không mang lại quyền sở hữu công ty, quyền biểu quyết hoặc tham gia quản trị" },
      { bold: "Không có quyền mua lại:", text: " Token không thể mua lại đổi lấy tài sản công ty" },
      { bold: "Chia sẻ lợi nhuận theo hợp đồng:", text: " Chủ sở hữu token nhận phân phối dựa trên hiệu suất nền tảng, không phải lợi nhuận công ty" },
      { bold: "Không kỳ vọng quản lý:", text: " Chủ sở hữu token không dựa vào nỗ lực của ban quản lý để tăng giá trị token" }
    ],
    section8_2_disclaimer: "Phân loại quy định có thể khác nhau theo khu vực pháp lý. Người mua tiềm năng nên tìm kiếm tư vấn pháp lý độc lập về phân loại và xử lý token trong khu vực pháp lý của họ.",
    section8_3: "8.3 Tuân Thủ Quy Định",
    section8_3_1: "8.3.1 Chống Rửa Tiền (AML)",
    section8_3_1_p1: "Nền tảng thực hiện các quy trình AML toàn diện theo hướng dẫn FATF và yêu cầu Đạo luật Bí mật Ngân hàng Hoa Kỳ (BSA):",
    section8_3_1_list: ["Xác minh KYC cho tất cả người dùng có khả năng giao dịch", "Giám sát giao dịch với phát hiện hoạt động đáng ngờ tự động", "Sàng lọc cấm vận đối với danh sách OFAC, LHQ, EU và SDN hợp nhất", "Lưu giữ hồ sơ tối thiểu 7 năm", "Cán bộ Tuân thủ AML được chỉ định"],
    section8_3_2: "8.3.2 Bảo Vệ Dữ Liệu",
    section8_3_2_p1: "Metti Art tuân thủ các quy định bảo vệ dữ liệu hiện hành bao gồm:",
    section8_3_2_list: ["Đạo luật Quyền Riêng tư Người Tiêu dùng California (CCPA) và Đạo luật Quyền Riêng tư California (CPRA)", "Tuân thủ GDPR cho người dùng Châu Âu", "Tuân thủ Luật An ninh mạng Việt Nam", "Lộ trình chứng nhận SOC 2 Type II cho khách hàng doanh nghiệp"],
    section8_3_3: "8.3.3 Bảo Vệ Người Tiêu Dùng",
    section8_3_3_p1: "Hoạt động nền tảng tuân thủ các yêu cầu bảo vệ người tiêu dùng bao gồm:",
    section8_3_3_list: ["Điều khoản dịch vụ và thỏa thuận người dùng rõ ràng", "Công bố phí minh bạch", "Quy trình giải quyết tranh chấp", "Bảo vệ ký quỹ cho tất cả giao dịch"],
    section8_4: "8.4 Hạn Chế Khu Vực Pháp Lý",
    section8_4_p1: "Bán token và truy cập nền tảng bị hạn chế ở một số khu vực pháp lý nơi có sự không chắc chắn hoặc cấm về quy định:",
    section8_table20_title: "Bảng 20: Khả Dụng Theo Khu Vực Pháp Lý",
    section8_table20_headers: ["Khu Vực Pháp Lý", "Bán Token", "Truy Cập Nền Tảng", "Ghi Chú"],
    section8_table20_legend: "Chú thích: ● Có sẵn | ◐ Hạn chế | ○ Không có sẵn",
    section8_5: "8.5 Khung Quản Trị",
    section8_5_p1: "Mặc dù chủ sở hữu token không có quyền biểu quyết, Metti Art cam kết quản trị minh bạch thông qua:",
    section8_5_list: [
      { bold: "Báo Cáo Hàng Quý:", text: " Công bố số liệu tài chính và hoạt động" },
      { bold: "Minh Bạch Phân Phối:", text: " Xác minh on-chain cho tất cả phân phối lợi nhuận" },
      { bold: "Hội Đồng Cố Vấn:", text: " Chuyên gia ngành cung cấp hướng dẫn chiến lược" },
      { bold: "Phản Hồi Cộng Đồng:", text: " Khảo sát thường xuyên và cơ chế phản hồi cho chủ sở hữu token" }
    ],
    references: "Tài Liệu Tham Khảo",
    legalDisclaimer: "Tuyên Bố Pháp Lý",
    disclaimerP1: "Sách trắng này chỉ được cung cấp cho mục đích thông tin và không cấu thành đề nghị bán hoặc chào mời đề nghị mua bất kỳ chứng khoán hoặc token nào. Thông tin trong tài liệu này có thể thay đổi mà không cần thông báo và có thể không đầy đủ hoặc bị rút gọn.",
    disclaimerP2: "Các nhà đầu tư tiềm năng nên tự tiến hành thẩm định và tham khảo ý kiến của các cố vấn pháp lý, tài chính và thuế có trình độ trước khi đưa ra bất kỳ quyết định đầu tư nào. Hiệu suất trong quá khứ không phải là chỉ báo cho kết quả trong tương lai.",
    footer: "Một Sáng Kiến của Metti Group Holdings",
    copyright: "© 2026 Metti Group Holdings Inc. Bảo lưu mọi quyền.",
    confidential: "Bảo Mật — Chỉ Phân Phối Cho Người Được Ủy Quyền"
  }
};

export default function WhitePaper() {
  const [language, setLanguage] = useState<Language>('en');
  const t = translations[language];
  
  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      
      <article className="container mx-auto px-4 py-8 max-w-4xl text-base md:text-lg">
        {/* Navigation */}
        <div className="flex items-center justify-between mb-8 print:hidden">
          <Link href="/nft-offering">
            <Button variant="ghost" size="sm" data-testid="button-back-to-offering">
              <ArrowLeft className="w-4 h-4 mr-2" />
              {t.backToOffering}
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <div 
              className="inline-flex items-center bg-muted rounded-full p-1" 
              data-testid="language-toggle"
            >
              <button
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  language === 'en' 
                    ? 'bg-background text-foreground shadow-sm' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                onClick={() => setLanguage('en')}
                data-testid="button-language-en"
              >
                English
              </button>
              <button
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  language === 'vi' 
                    ? 'bg-background text-foreground shadow-sm' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                onClick={() => setLanguage('vi')}
                data-testid="button-language-vi"
              >
                Tiếng Việt
              </button>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              data-testid="button-download-pdf"
              onClick={() => window.print()}
            >
              <Download className="w-4 h-4 mr-2" />
              {t.downloadPdf}
            </Button>
          </div>
        </div>

        {/* Title Page */}
        <header className="text-center mb-16 py-16 border-b-2 border-foreground/20">
          <p className="text-base uppercase tracking-widest text-muted-foreground mb-6">
            {t.whitePaperVersion}
          </p>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-foreground leading-tight">
            {t.title}
          </h1>
          <p className="text-xl text-muted-foreground mb-8 font-serif italic">
            {t.subtitle}
          </p>
          <div className="text-base text-muted-foreground space-y-1">
            <p>{t.company}</p>
            <p>{t.date}</p>
          </div>
        </header>

        {/* Abstract */}
        <section className="mb-12">
          <h2 className="text-xl font-bold uppercase tracking-wide mb-4 text-foreground border-b pb-2">
            {t.abstract}
          </h2>
          <div className="text-muted-foreground leading-relaxed space-y-4 text-justify font-serif text-base md:text-lg">
            <p>
              {t.abstractP1}
            </p>
            <p>
              {t.abstractP2}
            </p>
            <p>
              <strong>{t.keywords}</strong> {t.keywordsList}
            </p>
          </div>
        </section>

        <Separator className="my-10" />

        {/* Table of Contents */}
        <section className="mb-12">
          <h2 className="text-xl font-bold uppercase tracking-wide mb-4 text-foreground border-b pb-2">
            {t.tableOfContents}
          </h2>
          <nav className="text-base space-y-2 font-serif">
            <div className="flex justify-between">
              <a href="#section-1" className="hover:text-primary font-semibold">{t.section1Title}</a>
              <span className="text-muted-foreground">3</span>
            </div>
            <div className="flex justify-between">
              <a href="#section-2" className="hover:text-primary font-semibold">{t.section2Title}</a>
              <span className="text-muted-foreground">4</span>
            </div>
            <div className="flex justify-between pl-6">
              <span className="text-muted-foreground">2.4 Market Segment Deep Dive (Fine Art, Antiques, Collectibles, Luxury, Jewelry)</span>
              <span className="text-muted-foreground">5</span>
            </div>
            <div className="flex justify-between pl-6">
              <span className="text-muted-foreground">2.6 First-Mover Advantage: AI Authentication as Market Catalyst</span>
              <span className="text-muted-foreground">6</span>
            </div>
            <div className="flex justify-between pl-6">
              <span className="text-muted-foreground">2.7 The Seamless Journey: From Photo to Sale (Inventory, POS, Private Collections)</span>
              <span className="text-muted-foreground">7</span>
            </div>
            <div className="flex justify-between">
              <a href="#section-3" className="hover:text-primary font-semibold">{t.section3Title}</a>
              <span className="text-muted-foreground">8</span>
            </div>
            <div className="flex justify-between pl-6">
              <span className="text-muted-foreground">3.2 Three-Tier AI Identification System</span>
              <span className="text-muted-foreground">9</span>
            </div>
            <div className="flex justify-between pl-6">
              <span className="text-muted-foreground">3.4 Luxury Brand Authentication Module (15 Brands, 89.7% Accuracy)</span>
              <span className="text-muted-foreground">10</span>
            </div>
            <div className="flex justify-between">
              <a href="#section-4" className="hover:text-primary font-semibold">{t.section4Title}</a>
              <span className="text-muted-foreground">13</span>
            </div>
            <div className="flex justify-between pl-6">
              <span className="text-muted-foreground">4.3 Detailed Use of Proceeds ($2M Allocation)</span>
              <span className="text-muted-foreground">14</span>
            </div>
            <div className="flex justify-between">
              <a href="#section-5" className="hover:text-primary font-semibold">{t.section5Title}</a>
              <span className="text-muted-foreground">17</span>
            </div>
            <div className="flex justify-between pl-6">
              <span className="text-muted-foreground">5.3 Profit Distribution Mechanics and Worked Examples</span>
              <span className="text-muted-foreground">19</span>
            </div>
            <div className="flex justify-between">
              <a href="#section-6" className="hover:text-primary font-semibold">{t.section6Title}</a>
              <span className="text-muted-foreground">21</span>
            </div>
            <div className="flex justify-between">
              <a href="#section-7" className="hover:text-primary font-semibold">{t.section7Title}</a>
              <span className="text-muted-foreground">23</span>
            </div>
            <div className="flex justify-between">
              <a href="#section-8" className="hover:text-primary font-semibold">{t.section8Title}</a>
              <span className="text-muted-foreground">25</span>
            </div>
            <div className="flex justify-between">
              <a href="#section-9" className="hover:text-primary font-semibold">{t.section9Title}</a>
              <span className="text-muted-foreground">28</span>
            </div>
            <div className="flex justify-between">
              <a href="#references" className="hover:text-primary font-semibold">{t.references}</a>
              <span className="text-muted-foreground">32</span>
            </div>
          </nav>
        </section>

        <Separator className="my-10" />

        {/* Section 1: Introduction */}
        <section id="section-1" className="mb-12">
          <h2 className="text-xl font-bold mb-6 text-foreground">
            {t.section1Title}
          </h2>
          
          <div className="text-muted-foreground leading-relaxed space-y-4 text-justify font-serif">
            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section1_1}</h3>
            <p>
              {t.section1_1_p1}<sup>[1][2]</sup>
            </p>
            <p>
              {t.section1_1_p2}
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              <li><strong>{t.dealers}</strong> {t.dealersDesc}</li>
              <li><strong>{t.collectors}</strong> {t.collectorsDesc}</li>
              <li><strong>{t.estate}</strong> {t.estateDesc}</li>
              <li><strong>{t.insurance}</strong> {t.insuranceDesc}</li>
            </ul>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section1_2}</h3>
            <p>
              {t.section1_2_p1}
            </p>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section1_3}</h3>
            <p>
              The market analysis and financial projections presented in this paper derive from:
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              <li>Primary research: Interviews with 47 antique dealers across the United States, Vietnam, and Europe</li>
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
            {t.section2Title}
          </h2>
          
          <div className="text-muted-foreground leading-relaxed space-y-4 text-justify font-serif">
            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section2_1}</h3>
            <p>
              {t.section2_1_p1}
            </p>

            {/* Market Size Table */}
            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">{t.section2_table1_title}</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">{t.section2_table1_headers[0]}</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">{t.section2_table1_headers[1]}</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">{t.section2_table1_headers[2]}</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">{t.section2_table1_headers[3]}</th>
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
              <p className="text-sm text-muted-foreground mt-2 italic">{t.section2_table1_sources}</p>
            </div>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section2_2}</h3>
            <p>
              {t.section2_2_p1}
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">{t.section2_table2_title}</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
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

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section2_3}</h3>
            <p>
              {t.section2_3_p1}
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">{t.section2_table3_title}</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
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
                    <td className="border border-foreground/20 px-3 py-2">Conservative (0.5%)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$10M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$50M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$200M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$500M</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Base Case (1.0%)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$2M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$20M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$100M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$400M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1B</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Optimistic (2.0%)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$4M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$40M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$200M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$800M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$2B</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-sm text-muted-foreground mt-2 italic">{t.section2_table3_note}</p>
            </div>

            <h3 className="text-xl font-semibold text-foreground mt-10 mb-4">{t.section2_4}</h3>
            <p>
              {t.section2_4_intro}
            </p>

            <h4 className="text-lg font-semibold text-foreground mt-8 mb-3">{t.section2_4_1_title}</h4>
            <div className="my-6 p-6 bg-muted/10 rounded-lg border border-foreground/10">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="font-semibold text-foreground mb-2">{t.section2_4_1_market_chars}</p>
                  <ul className="list-disc pl-5 space-y-1 text-base">
                    {t.section2_4_1_market_chars_list.map((item: string, i: number) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">{t.section2_4_1_pain_points}</p>
                  <ul className="list-disc pl-5 space-y-1 text-base">
                    {t.section2_4_1_pain_points_list.map((item: string, i: number) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-foreground/10">
                <p className="font-semibold text-foreground mb-2">{t.section2_4_1_solutions}</p>
                <ul className="list-disc pl-5 space-y-1 text-base">
                  {t.section2_4_1_solutions_list.map((item: {bold: string, text: string}, i: number) => (
                    <li key={i}><strong>{item.bold}</strong>{item.text}</li>
                  ))}
                </ul>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-8 mb-3">{t.section2_4_2_title}</h4>
            <div className="my-6 p-6 bg-muted/10 rounded-lg border border-foreground/10">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="font-semibold text-foreground mb-2">{t.section2_4_1_market_chars}</p>
                  <ul className="list-disc pl-5 space-y-1 text-base">
                    {t.section2_4_2_market_chars_list.map((item: string, i: number) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">{t.section2_4_1_pain_points}</p>
                  <ul className="list-disc pl-5 space-y-1 text-base">
                    {t.section2_4_2_pain_points_list.map((item: string, i: number) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-foreground/10">
                <p className="font-semibold text-foreground mb-2">{t.section2_4_1_solutions}</p>
                <ul className="list-disc pl-5 space-y-1 text-base">
                  {t.section2_4_2_solutions_list.map((item: {bold: string, text: string}, i: number) => (
                    <li key={i}><strong>{item.bold}</strong>{item.text}</li>
                  ))}
                </ul>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-8 mb-3">{t.section2_4_3_title}</h4>
            <div className="my-6 p-6 bg-muted/10 rounded-lg border border-foreground/10">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="font-semibold text-foreground mb-2">{t.section2_4_1_market_chars}</p>
                  <ul className="list-disc pl-5 space-y-1 text-base">
                    {t.section2_4_3_market_chars_list.map((item: string, i: number) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">{t.section2_4_1_pain_points}</p>
                  <ul className="list-disc pl-5 space-y-1 text-base">
                    {t.section2_4_3_pain_points_list.map((item: string, i: number) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-foreground/10">
                <p className="font-semibold text-foreground mb-2">{t.section2_4_1_solutions}</p>
                <ul className="list-disc pl-5 space-y-1 text-base">
                  {t.section2_4_3_solutions_list.map((item: {bold: string, text: string}, i: number) => (
                    <li key={i}><strong>{item.bold}</strong>{item.text}</li>
                  ))}
                </ul>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-8 mb-3">{t.section2_4_4_title}</h4>
            <div className="my-6 p-6 bg-muted/10 rounded-lg border border-foreground/10">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="font-semibold text-foreground mb-2">{t.section2_4_1_market_chars}</p>
                  <ul className="list-disc pl-5 space-y-1 text-base">
                    {t.section2_4_4_market_chars_list.map((item: string, i: number) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">{t.section2_4_1_pain_points}</p>
                  <ul className="list-disc pl-5 space-y-1 text-base">
                    {t.section2_4_4_pain_points_list.map((item: string, i: number) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-foreground/10">
                <p className="font-semibold text-foreground mb-2">{t.section2_4_1_solutions}</p>
                <ul className="list-disc pl-5 space-y-1 text-base">
                  {t.section2_4_4_solutions_list.map((item: {bold: string, text: string}, i: number) => (
                    <li key={i}><strong>{item.bold}</strong>{item.text}</li>
                  ))}
                </ul>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-8 mb-3">{t.section2_4_5_title}</h4>
            <div className="my-6 p-6 bg-muted/10 rounded-lg border border-foreground/10">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="font-semibold text-foreground mb-2">{t.section2_4_1_market_chars}</p>
                  <ul className="list-disc pl-5 space-y-1 text-base">
                    {t.section2_4_5_market_chars_list.map((item: string, i: number) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">{t.section2_4_1_pain_points}</p>
                  <ul className="list-disc pl-5 space-y-1 text-base">
                    {t.section2_4_5_pain_points_list.map((item: string, i: number) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-foreground/10">
                <p className="font-semibold text-foreground mb-2">{t.section2_4_1_solutions}</p>
                <ul className="list-disc pl-5 space-y-1 text-base">
                  {t.section2_4_5_solutions_list.map((item: {bold: string, text: string}, i: number) => (
                    <li key={i}><strong>{item.bold}</strong>{item.text}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">{t.section2_table4_title}</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    {t.section2_table4_headers.map((header: string, i: number) => (
                      <th key={i} className={`border border-foreground/20 px-4 py-3 font-semibold ${i === 1 || i === 2 ? 'text-right' : 'text-left'}`}>{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    {t.section2_table4_fine_art.map((cell: string, i: number) => (
                      <td key={i} className={`border border-foreground/20 px-4 py-3 ${i === 0 ? 'font-semibold' : ''} ${i === 1 || i === 2 ? 'text-right' : ''}`}>{cell}</td>
                    ))}
                  </tr>
                  <tr className="bg-muted/10">
                    {t.section2_table4_antiques.map((cell: string, i: number) => (
                      <td key={i} className={`border border-foreground/20 px-4 py-3 ${i === 0 ? 'font-semibold' : ''} ${i === 1 || i === 2 ? 'text-right' : ''}`}>{cell}</td>
                    ))}
                  </tr>
                  <tr>
                    {t.section2_table4_collectibles.map((cell: string, i: number) => (
                      <td key={i} className={`border border-foreground/20 px-4 py-3 ${i === 0 ? 'font-semibold' : ''} ${i === 1 || i === 2 ? 'text-right' : ''}`}>{cell}</td>
                    ))}
                  </tr>
                  <tr className="bg-muted/10">
                    {t.section2_table4_luxury.map((cell: string, i: number) => (
                      <td key={i} className={`border border-foreground/20 px-4 py-3 ${i === 0 ? 'font-semibold' : ''} ${i === 1 || i === 2 ? 'text-right' : ''}`}>{cell}</td>
                    ))}
                  </tr>
                  <tr>
                    {t.section2_table4_jewelry.map((cell: string, i: number) => (
                      <td key={i} className={`border border-foreground/20 px-4 py-3 ${i === 0 ? 'font-semibold' : ''} ${i === 1 || i === 2 ? 'text-right' : ''}`}>{cell}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl font-semibold text-foreground mt-10 mb-4">{t.section2_5_title}</h3>
            <p>
              {t.section2_5_intro}
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">Table 4: Competitive Feature Comparison Matrix</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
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
                    <td className="border border-foreground/20 px-3 py-2 text-center">○</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">○</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Instant Valuation</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">●</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">○</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">○</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">○</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">○</td>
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
              <p className="text-sm text-muted-foreground mt-2 italic">Legend: ● Full feature | ◐ Partial feature | ○ Not available</p>
            </div>

            <h3 className="text-xl font-semibold text-foreground mt-10 mb-4">{t.section2_6_title}</h3>
            <p>
              {t.section2_6_intro}
            </p>

            <div className="my-6 p-6 bg-muted/10 rounded-lg border border-foreground/10">
              <p className="font-semibold text-foreground mb-3">{t.section2_6_barrier_title}</p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="font-semibold text-foreground mb-2">{t.section2_6_barrier_title}</p>
                  <ul className="list-disc pl-5 space-y-1 text-base">
                    {t.section2_6_barrier_list.map((item: string, i: number) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">{t.section2_6_solution_title}</p>
                  <ul className="list-disc pl-5 space-y-1 text-base">
                    {t.section2_6_solution_list.map((item: {bold: string, text: string}, i: number) => (
                      <li key={i}><strong>{item.bold}</strong>{item.text}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <p className="mt-4">
              {t.section2_6_network_effect.split(t.section2_6_virtuous_cycle)[0]}<strong>{t.section2_6_virtuous_cycle}</strong>{t.section2_6_network_effect.split(t.section2_6_virtuous_cycle)[1]}
            </p>

            <h3 className="text-xl font-semibold text-foreground mt-10 mb-4">{t.section2_7_title}</h3>
            <p>
              {t.section2_7_intro.split(t.section2_7_ai_principle)[0]}<strong>{t.section2_7_ai_principle}</strong>{t.section2_7_intro.split(t.section2_7_ai_principle)[1]}
            </p>

            <div className="my-8 p-6 bg-primary/5 border border-primary/20 rounded-lg">
              <p className="text-xl font-bold text-foreground mb-4 text-center">{t.section2_7_promise_title}</p>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div className="p-4">
                  <div className="text-4xl font-bold text-primary mb-2">{t.section2_7_step1_number}</div>
                  <p className="font-semibold text-lg text-foreground mb-2">{t.section2_7_step1_title}</p>
                  <p className="text-base text-muted-foreground">
                    {t.section2_7_step1_desc}
                  </p>
                </div>
                <div className="p-4">
                  <div className="text-4xl font-bold text-primary mb-2">{t.section2_7_step2_number}</div>
                  <p className="font-semibold text-lg text-foreground mb-2">{t.section2_7_step2_title}</p>
                  <p className="text-base text-muted-foreground">
                    {t.section2_7_step2_desc}
                  </p>
                </div>
                <div className="p-4">
                  <div className="text-4xl font-bold text-primary mb-2">{t.section2_7_step3_number}</div>
                  <p className="font-semibold text-lg text-foreground mb-2">{t.section2_7_step3_title}</p>
                  <p className="text-base text-muted-foreground">
                    {t.section2_7_step3_desc}
                  </p>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-primary/20 text-center">
                <p className="text-base text-muted-foreground italic">
                  {t.section2_7_promise_footer}
                </p>
              </div>
            </div>

            <div className="my-6 p-6 bg-muted/20 rounded-lg border border-foreground/10">
              <p className="text-base font-semibold text-foreground mb-4">Figure 3: User Journey Flow</p>
              <pre className="text-sm overflow-x-auto text-muted-foreground">
{`┌─────────────────────────────────────────────────────────────────────────────┐
│  STEP 1: CAPTURE                                                             │
│  ───────────────                                                             │
│  User takes photo of item with smartphone or uploads existing image          │
│  • Mobile app (iOS/Android via Capacitor)                                    │
│  • Web upload                                                                │
│  • Bulk import for dealers (up to 100 items at once)                        │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│  STEP 2: AI IDENTIFICATION (Automatic)                                       │
│  ─────────────────────────────────────                                       │
│  Three-tier AI processes the image within seconds                           │
│  • Category, era, origin, materials identified                              │
│  • Description auto-generated                                               │
│  • Price range suggested with confidence score                              │
│  • Authentication status assigned                                           │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│  STEP 3: ADD TO PERSONAL INVENTORY                                           │
│  ─────────────────────────────────                                           │
│  Item automatically saved to user's private inventory                       │
│  • Cataloged with all AI-generated data                                     │
│  • Viewable only by owner (default status: NOT FOR SALE)                    │
│  • Searchable within personal collection                                    │
│  • Insurance-ready documentation generated                                  │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                        ┌───────────┴───────────┐
                        ▼                       ▼
┌───────────────────────────────┐   ┌───────────────────────────────┐
│  OPTION A: KEEP PRIVATE        │   │  OPTION B: LIST FOR SALE       │
│  ──────────────────────        │   │  ────────────────────────      │
│  • Manage personal collection  │   │  • One-click: "Make Available" │
│  • Track value over time       │   │  • Choose: Fixed / Auction     │
│  • Share portfolio (optional)  │   │  • Set price or reserve        │
│  • Mark as "Possibly Available"│   │  • Goes live immediately       │
│    for inquiries               │   │                                │
└───────────────────────────────┘   └───────────────────────────────┘`}
              </pre>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-8 mb-3">2.7.1 Inventory Management for Every User Type</h4>
            <p className="mb-4">
              Metti Art provides differentiated inventory management experiences based on user needs:
            </p>

            <div className="my-6 overflow-x-auto">
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">User Type</th>
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">Inventory Features</th>
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">Key Benefit</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Private Collector</td>
                    <td className="border border-foreground/20 px-4 py-3">Personal catalog, value tracking, insurance documentation, shareable portfolio, "Available on Request" status</td>
                    <td className="border border-foreground/20 px-4 py-3">Showcase collection to other collectors, receive offers without listing publicly</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Casual Seller</td>
                    <td className="border border-foreground/20 px-4 py-3">Simple inventory, one-click listing, AI-suggested pricing, transaction history</td>
                    <td className="border border-foreground/20 px-4 py-3">Sell occasional items without learning complex systems</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Antique Dealer</td>
                    <td className="border border-foreground/20 px-4 py-3">Shop inventory management, bulk import, POS integration, cost tracking, profit margins</td>
                    <td className="border border-foreground/20 px-4 py-3">Bridge online and in-person sales with unified inventory</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Estate Professional</td>
                    <td className="border border-foreground/20 px-4 py-3">Batch processing, rapid cataloging, valuation reports, multi-client management</td>
                    <td className="border border-foreground/20 px-4 py-3">Process entire estates in hours instead of weeks</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-8 mb-3">2.7.2 Private Collections: The Hidden Market</h4>
            <p className="mb-4">
              A significant untapped opportunity exists in private collections that are invisible to the market. Serious collectors accumulate portfolios worth hundreds of thousands to millions of dollars, but these items remain undiscoverable because owners have no easy way to catalog, value, or selectively expose them. Metti Art unlocks this hidden inventory:
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              <li><strong>Portfolio Visibility (Optional):</strong> Collectors can choose to make their cataloged collections visible to other verified collectors without formally listing items for sale</li>
              <li><strong>"Available on Request" Status:</strong> Items marked as potentially available generate inquiry buttons, allowing interested buyers to reach out without the collector committing to a public listing</li>
              <li><strong>Wishlist Matching:</strong> Buyers can create wishlists of items they're seeking. The platform automatically notifies them when matching items appear—not just in public listings, but in private collections marked as "Available on Request"</li>
              <li><strong>Expanded Discoverability:</strong> Users searching for specific items see results from public auction listings AND private collections, dramatically increasing the likelihood of finding rare pieces</li>
            </ul>

            <div className="my-6 p-4 bg-primary/5 border-l-4 border-primary rounded-r-lg">
              <p className="text-base">
                <strong>Market Impact:</strong> Industry estimates suggest private collections represent 3-5x the value of items actively listed on public marketplaces. By providing tools for collectors to catalog and selectively expose their holdings, Metti Art gains access to inventory that no competitor can reach—because it was never listed anywhere before.
              </p>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-8 mb-3">2.7.3 Point of Sale (POS) Integration</h4>
            <p className="mb-4">
              For dealers with physical locations, the integrated POS system bridges online and offline sales:
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              <li><strong>Unified Inventory:</strong> Items cataloged for online sale appear in POS; items sold in-person automatically delist online</li>
              <li><strong>In-Store Identification:</strong> Use the mobile app to identify items brought in by walk-in customers, provide instant valuations, and make purchase offers</li>
              <li><strong>Multi-Payment Support:</strong> Cash, card, and digital payments processed through the platform</li>
              <li><strong>Receipt Generation:</strong> Professional receipts with authentication certificates and item documentation</li>
              <li><strong>Sales Analytics:</strong> Track in-store vs. online performance, identify best-selling categories, optimize pricing</li>
            </ul>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">2.8 Market Entry Strategy</h3>
            <p>
              Our go-to-market strategy prioritizes high-value, underserved segments where AI authentication delivers maximum differentiation:
            </p>
            <ol className="list-decimal pl-6 space-y-2 my-4">
              <li><strong>Phase 1 (Months 1-12):</strong> Antique dealers in the United States and Southeast Asia—fragmented market with limited technology adoption and high authentication costs</li>
              <li><strong>Phase 2 (Months 12-24):</strong> Expansion to European markets (UK, France, Germany) with established antique trading traditions</li>
              <li><strong>Phase 3 (Months 24-36):</strong> North American market entry focusing on estate sales and collector communities</li>
            </ol>
          </div>
        </section>

        <Separator className="my-10" />

        {/* Section 3: Technology */}
        <section id="section-3" className="mb-12">
          <h2 className="text-xl font-bold mb-6 text-foreground">
            {t.section3Title}
          </h2>
          
          <div className="text-muted-foreground leading-relaxed space-y-4 text-justify font-serif">
            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section3_1}</h3>
            <p>
              {t.section3_1_p1}
            </p>
            <ol className="list-decimal pl-6 space-y-2 my-4">
              <li><strong>{t.section3_subsystem1}</strong> {t.section3_subsystem1_desc}</li>
              <li><strong>{t.section3_subsystem2}</strong> {t.section3_subsystem2_desc}</li>
              <li><strong>{t.section3_subsystem3}</strong> {t.section3_subsystem3_desc}</li>
              <li><strong>{t.section3_subsystem4}</strong> {t.section3_subsystem4_desc}</li>
            </ol>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section3_2_title}</h3>
            <p>
              {t.section3_2_p1}
            </p>

            <div className="my-6 p-6 bg-muted/20 rounded-lg border border-foreground/10">
              <p className="text-base font-semibold text-foreground mb-4">{t.section3_figure1_title}</p>
              <pre className="text-sm overflow-x-auto text-muted-foreground">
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

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section3_3_title}</h3>
            <p>
              {t.section3_3_training_p1}
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              {t.section3_3_training_list.map((item: string, i: number) => (
                <li key={i}>{item}</li>
              ))}
            </ul>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">{t.section3_table5_title}</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">{t.section3_table5_headers[0]}</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">{t.section3_table5_headers[1]}</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">{t.section3_table5_headers[2]}</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">{t.section3_table5_headers[3]}</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">{t.section3_table5_headers[4]}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">{t.section3_table5_metric1}</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">94.2%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">87.6%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">91.8%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">92.3%</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">{t.section3_table5_metric2}</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">78.4%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">82.1%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">89.3%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">86.5%</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">{t.section3_table5_metric3}</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">N/A</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">N/A</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">73.2%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">73.2%</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">{t.section3_table5_metric4}</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">180ms</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">2.1s</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">3.8s</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">4.2s</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">{t.section3_table5_metric5}</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$0.002</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$0.008</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$0.035</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$0.045</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-sm text-muted-foreground mt-2 italic">{t.section3_table5_note}</p>
            </div>

            <h3 className="text-xl font-semibold text-foreground mt-10 mb-4">{t.section3_4_title}</h3>
            <p>
              {t.section3_4_p1}
            </p>

            <h4 className="text-lg font-semibold text-foreground mt-8 mb-3">{t.section3_4_1_title}</h4>
            <p className="mb-4">
              {t.section3_4_1_intro}
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              {t.section3_4_1_list.map((item: {bold: string, text: string}, i: number) => (
                <li key={i}><strong>{item.bold}</strong>{item.text}</li>
              ))}
            </ul>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">{t.section3_table5a_title}</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">{t.section3_table5a_headers[0]}</th>
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">{t.section3_table5a_headers[1]}</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">{t.section3_table5a_headers[2]}</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">{t.section3_table5a_headers[3]}</th>
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">{t.section3_table5a_headers[4]}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Hermès</td>
                    <td className="border border-foreground/20 px-4 py-3">Handbags</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">94.2%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">12,400</td>
                    <td className="border border-foreground/20 px-4 py-3">Stitching angle, sangles, date stamps</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Louis Vuitton</td>
                    <td className="border border-foreground/20 px-4 py-3">Handbags/Luggage</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">91.8%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">18,200</td>
                    <td className="border border-foreground/20 px-4 py-3">Monogram alignment, date codes, hardware</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Chanel</td>
                    <td className="border border-foreground/20 px-4 py-3">Handbags</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">90.5%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">14,600</td>
                    <td className="border border-foreground/20 px-4 py-3">Quilting, CC lock, authenticity cards</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Gucci</td>
                    <td className="border border-foreground/20 px-4 py-3">Handbags/Accessories</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">88.9%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">11,800</td>
                    <td className="border border-foreground/20 px-4 py-3">GG pattern, serial numbers, hardware</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Rolex</td>
                    <td className="border border-foreground/20 px-4 py-3">Watches</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">92.1%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">9,400</td>
                    <td className="border border-foreground/20 px-4 py-3">Dial printing, crown, cyclops lens</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Patek Philippe</td>
                    <td className="border border-foreground/20 px-4 py-3">Watches</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">91.4%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">6,200</td>
                    <td className="border border-foreground/20 px-4 py-3">Dial finishing, case proportions, hallmarks</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Cartier</td>
                    <td className="border border-foreground/20 px-4 py-3">Jewelry/Watches</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">89.3%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">7,800</td>
                    <td className="border border-foreground/20 px-4 py-3">Font consistency, screws, serial engravings</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Prada</td>
                    <td className="border border-foreground/20 px-4 py-3">Handbags</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">87.6%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">8,400</td>
                    <td className="border border-foreground/20 px-4 py-3">Triangle logo, zipper pulls, interior tags</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Dior</td>
                    <td className="border border-foreground/20 px-4 py-3">Handbags</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">88.2%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">7,200</td>
                    <td className="border border-foreground/20 px-4 py-3">Cannage pattern, charms, date codes</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Audemars Piguet</td>
                    <td className="border border-foreground/20 px-4 py-3">Watches</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">90.8%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">4,800</td>
                    <td className="border border-foreground/20 px-4 py-3">Tapisserie dial, bezel screws, finishing</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Omega</td>
                    <td className="border border-foreground/20 px-4 py-3">Watches</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">88.4%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">5,600</td>
                    <td className="border border-foreground/20 px-4 py-3">Dial text, caseback, bracelet links</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Balenciaga</td>
                    <td className="border border-foreground/20 px-4 py-3">Handbags/Sneakers</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">86.7%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">6,400</td>
                    <td className="border border-foreground/20 px-4 py-3">Mirror stud placement, leather grain</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Bottega Veneta</td>
                    <td className="border border-foreground/20 px-4 py-3">Handbags</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">87.9%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">5,200</td>
                    <td className="border border-foreground/20 px-4 py-3">Intrecciato weave, interior stamps</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Fendi</td>
                    <td className="border border-foreground/20 px-4 py-3">Handbags</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">87.1%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">6,100</td>
                    <td className="border border-foreground/20 px-4 py-3">FF pattern alignment, serial hologram</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Burberry</td>
                    <td className="border border-foreground/20 px-4 py-3">Handbags/Accessories</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">86.3%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">8,800</td>
                    <td className="border border-foreground/20 px-4 py-3">Nova check alignment, knights logo</td>
                  </tr>
                  <tr className="bg-muted/30 font-semibold">
                    <td className="border border-foreground/20 px-4 py-3">{t.section3_table5a_weighted}</td>
                    <td className="border border-foreground/20 px-4 py-3">{t.section3_table5a_all_categories}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">89.7%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">132,900</td>
                    <td className="border border-foreground/20 px-4 py-3">{t.section3_table5a_combined}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-8 mb-3">{t.section3_4_2_title}</h4>
            <p className="mb-4">
              {t.section3_4_2_p1}
            </p>

            <div className="my-6 p-6 bg-muted/20 rounded-lg border border-foreground/10">
              <p className="text-base font-semibold text-foreground mb-4">{t.section3_figure2_title}</p>
              <pre className="text-sm overflow-x-auto text-muted-foreground">
{`┌─────────────────────────────────────────────────────────────────────────────┐
│  STEP 1: BRAND & MODEL IDENTIFICATION                                        │
│  ─────────────────────────────────────                                        │
│  • Identifies brand from logo, patterns, hardware                            │
│  • Matches to specific product model/year where possible                     │
│  • Routes to brand-specific authentication model                             │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│  STEP 2: MICRO-DETAIL EXTRACTION                                             │
│  ─────────────────────────────────                                            │
│  • High-resolution analysis of 12-18 authentication points per brand         │
│  • Stitching patterns, logo placement, hardware finish, materials            │
│  • Font analysis, serial number format validation                            │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│  STEP 3: COUNTERFEIT PATTERN MATCHING                                        │
│  ─────────────────────────────────────                                        │
│  • Compares against database of 45,000+ confirmed counterfeit images         │
│  • Identifies known counterfeit "tells" (common manufacturing errors)        │
│  • Era-appropriate detail verification (e.g., correct date code format)      │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│  STEP 4: CONFIDENCE SCORING                                                   │
│  ─────────────────────────────────                                            │
│  • AUTHENTIC: >92% confidence across all authentication points               │
│  • LIKELY AUTHENTIC: 75-92% confidence (minor concerns flagged)              │
│  • SUSPICIOUS: 50-75% confidence (specific issues identified)                │
│  • LIKELY COUNTERFEIT: <50% confidence (counterfeit indicators present)      │
└─────────────────────────────────────────────────────────────────────────────┘`}
              </pre>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-8 mb-3">{t.section3_4_3_title}</h4>
            <p className="mb-4">
              {t.section3_4_3_p1}
            </p>
            <div className="my-6 overflow-x-auto">
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">{t.section3_table5b_headers[0]}</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">{t.section3_table5b_headers[1]}</th>
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">{t.section3_table5b_headers[2]}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">{t.section3_table5b_source1}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">42,000</td>
                    <td className="border border-foreground/20 px-4 py-3">{t.section3_table5b_method1}</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3">{t.section3_table5b_source2}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">18,000</td>
                    <td className="border border-foreground/20 px-4 py-3">{t.section3_table5b_method2}</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">{t.section3_table5b_source3}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">27,900</td>
                    <td className="border border-foreground/20 px-4 py-3">{t.section3_table5b_method3}</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3">{t.section3_table5b_source4}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">28,000</td>
                    <td className="border border-foreground/20 px-4 py-3">{t.section3_table5b_method4}</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">{t.section3_table5b_source5}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">17,000</td>
                    <td className="border border-foreground/20 px-4 py-3">{t.section3_table5b_method5}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-8 mb-3">{t.section3_4_4_title}</h4>
            <p className="mb-4">
              {t.section3_4_4_p1}
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              {t.section3_4_4_list.map((item: {bold: string, text: string}, i: number) => (
                <li key={i}><strong>{item.bold}</strong>{item.text}</li>
              ))}
            </ul>
          </div>
        </section>

        <Separator className="my-10" />

        {/* Section 4: Token Economics */}
        <section id="section-4" className="mb-12">
          <h2 className="text-xl font-bold mb-6 text-foreground">
            {t.section4Title}
          </h2>
          
          <div className="text-muted-foreground leading-relaxed space-y-4 text-justify font-serif">
            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section4_1}</h3>
            <p>
              {t.section4_1_p1}
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">{t.section4_table6_title}</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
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
                    <td className="border border-foreground/20 px-3 py-2 text-right">2,000,000</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">15.0%</td>
                    <td className="border border-foreground/20 px-3 py-2">Immediate</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Team & Founders</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">2,666,666</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">20.0%</td>
                    <td className="border border-foreground/20 px-3 py-2">4-year vesting, 1-year cliff</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Development Fund</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">2,000,000</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">15.0%</td>
                    <td className="border border-foreground/20 px-3 py-2">3-year linear release</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Strategic Partners</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">1,333,334</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">10.0%</td>
                    <td className="border border-foreground/20 px-3 py-2">2-year vesting</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Platform Treasury</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">5,333,334</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">40.0%</td>
                    <td className="border border-foreground/20 px-3 py-2">Controlled release</td>
                  </tr>
                  <tr className="bg-muted/30 font-semibold">
                    <td className="border border-foreground/20 px-3 py-2">Total Supply</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">13,333,334</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">100.0%</td>
                    <td className="border border-foreground/20 px-3 py-2">Fixed supply (no minting)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section4_2}</h3>
            <p>
              {t.section4_2_p1}
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">{t.section4_table7_title}</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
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
                    <td className="border border-foreground/20 px-3 py-2 text-right">666,666</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$400,000</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$400,000</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Round 2 (Private)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1.00</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">666,667</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$666,667</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1,066,667</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Round 3 (Public)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1.40</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">666,667</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$933,334</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$2,000,000</td>
                  </tr>
                  <tr className="bg-muted/30 font-semibold">
                    <td className="border border-foreground/20 px-3 py-2">Total</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1.00 avg</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">2,000,000</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$2,000,000</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$2,000,000</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl font-semibold text-foreground mt-8 mb-4">{t.section4_3}</h3>
            <p>
              {t.section4_3_intro}
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">{t.section4_table8_title}</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">Category</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">Allocation</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">Amount</th>
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">Strategic Rationale</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">{t.section4_table8_row1[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8_row1[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8_row1[2]}</td>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8_row1[3]}</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">{t.section4_table8_row2[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8_row2[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8_row2[2]}</td>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8_row2[3]}</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">{t.section4_table8_row3[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8_row3[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8_row3[2]}</td>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8_row3[3]}</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">{t.section4_table8_row4[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8_row4[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8_row4[2]}</td>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8_row4[3]}</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">{t.section4_table8_row5[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8_row5[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8_row5[2]}</td>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8_row5[3]}</td>
                  </tr>
                  <tr className="bg-muted/30 font-semibold">
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8_row6[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8_row6[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8_row6[2]}</td>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8_row6[3]}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section4_3_1}</h4>
            <p className="mb-4">
              <strong>{t.section4_3_1_why}</strong> {t.section4_3_1_p1}
            </p>
            <div className="my-6 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">{t.section4_table8a_title}</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">{t.section4_table8a_headers[0]}</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">{t.section4_table8a_headers[1]}</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">{t.section4_table8a_headers[2]}</th>
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">{t.section4_table8a_headers[3]}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8a_row1[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8a_row1[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8a_row1[2]}</td>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8a_row1[3]}</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8a_row2[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8a_row2[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8a_row2[2]}</td>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8a_row2[3]}</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8a_row3[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8a_row3[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8a_row3[2]}</td>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8a_row3[3]}</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8a_row4[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8a_row4[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8a_row4[2]}</td>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8a_row4[3]}</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8a_row5[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8a_row5[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8a_row5[2]}</td>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8a_row5[3]}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section4_3_2}</h4>
            <p className="mb-4">
              <strong>{t.section4_3_2_why}</strong> {t.section4_3_2_p1}
            </p>
            <div className="my-6 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">{t.section4_table8b_title}</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">Line Item</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">Amount</th>
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">Details</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8b_row1[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8b_row1[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8b_row1[2]}</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8b_row2[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8b_row2[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8b_row2[2]}</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8b_row3[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8b_row3[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8b_row3[2]}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section4_3_3}</h4>
            <p className="mb-4">
              <strong>{t.section4_3_3_why}</strong> {t.section4_3_3_p1}
            </p>
            <div className="my-6 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">{t.section4_table8c_title}</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">Line Item</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">Amount</th>
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">Details</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8c_row1[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8c_row1[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8c_row1[2]}</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8c_row2[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8c_row2[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8c_row2[2]}</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8c_row3[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8c_row3[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8c_row3[2]}</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8c_row4[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8c_row4[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8c_row4[2]}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section4_3_4}</h4>
            <p className="mb-4">
              <strong>{t.section4_3_4_why}</strong> {t.section4_3_4_p1}
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              {t.section4_3_4_list.map((item: {bold: string, text: string}, i: number) => (
                <li key={i}><strong>{item.bold}</strong>{item.text}</li>
              ))}
            </ul>

            <h4 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section4_3_5}</h4>
            <p className="mb-4">
              {t.section4_3_5_p1}
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              {t.section4_3_5_list.map((item: {bold: string, text: string}, i: number) => (
                <li key={i}><strong>{item.bold}</strong>{item.text}</li>
              ))}
            </ul>

            <h4 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section4_3_6}</h4>
            <p className="mb-4">
              {t.section4_3_6_p1}
            </p>
            <div className="my-6 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">{t.section4_table8d_title}</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">{t.section4_table8d_headers[0]}</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">{t.section4_table8d_headers[1]}</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">{t.section4_table8d_headers[2]}</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">{t.section4_table8d_headers[3]}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8d_row1[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8d_row1[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8d_row1[2]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8d_row1[3]}</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8d_row2[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8d_row2[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8d_row2[2]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8d_row2[3]}</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8d_row3[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8d_row3[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8d_row3[2]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8d_row3[3]}</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8d_row4[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8d_row4[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8d_row4[2]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8d_row4[3]}</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8d_row5[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8d_row5[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8d_row5[2]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8d_row5[3]}</td>
                  </tr>
                  <tr className="bg-muted/30 font-semibold">
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8d_total[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8d_total[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8d_total[2]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8d_total[3]}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section4_3_7}</h4>
            <p className="mb-4">
              {t.section4_3_7_p1}
            </p>
            <p className="mb-4">
              <strong>{t.section4_3_7_why}</strong> {t.section4_3_7_why_text}
            </p>
            <div className="my-6 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">{t.section4_table8e_title}</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">{t.section4_table8e_headers[0]}</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">{t.section4_table8e_headers[1]}</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">{t.section4_table8e_headers[2]}</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">{t.section4_table8e_headers[3]}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8e_row1[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8e_row1[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8e_row1[2]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8e_row1[3]}</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8e_row2[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8e_row2[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8e_row2[2]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8e_row2[3]}</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8e_row3[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8e_row3[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8e_row3[2]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8e_row3[3]}</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8e_row4[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8e_row4[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8e_row4[2]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8e_row4[3]}</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8e_row5[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8e_row5[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8e_row5[2]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8e_row5[3]}</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8e_row6[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8e_row6[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8e_row6[2]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8e_row6[3]}</td>
                  </tr>
                  <tr className="bg-muted/30 font-semibold">
                    <td className="border border-foreground/20 px-4 py-3">{t.section4_table8e_total[0]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8e_total[1]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8e_total[2]}</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">{t.section4_table8e_total[3]}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mb-4">
              <strong>{t.section4_3_7_milestones}</strong>
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              {t.section4_3_7_milestones_list.map((item: {bold: string, text: string}, i: number) => (
                <li key={i}><strong>{item.bold}</strong>{item.text}</li>
              ))}
            </ul>
            <p className="mb-4">
              <strong>{t.section4_3_7_breakeven}</strong> {t.section4_3_7_breakeven_text}
            </p>
            <h4 className="text-base font-semibold text-foreground mt-4 mb-2">{t.section4_3_7_seriesb}</h4>
            <p>
              {t.section4_3_7_seriesb_text}
            </p>

            <h4 className="text-base font-semibold text-foreground mt-4 mb-2">{t.section4_3_7_ipo}</h4>
            <p>
              {t.section4_3_7_ipo_text}
            </p>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section4_4}</h3>
            <p>
              {t.section4_4_p1}
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">{t.section4_table9_title}</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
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
                    <td className="border border-foreground/20 px-3 py-2">GMV</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$20M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$185M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$769M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$2.3B</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$5.8B</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Take Rate</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">13%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">13%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">13%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">13%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">13%</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Gross Revenue</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$2.6M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$24M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$100M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$300M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$750M</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Operating Costs</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1.3M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$10M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$40M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$105M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$263M</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2 font-semibold">Net Revenue</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$1.3M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$14M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$60M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$195M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$487M</td>
                  </tr>
                  <tr className="bg-muted/30">
                    <td className="border border-foreground/20 px-3 py-2 font-semibold">Token Holder Pool (15% of Net)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$195K</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$2.1M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$9M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$29.25M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$73.05M</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-sm text-muted-foreground mt-2 italic">Note: Projections are estimates and actual results may vary materially. See Risk Factors (Section 6).</p>
            </div>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section4_5}</h3>
            <p>
              {t.section4_5_p1}
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">{t.section4_table10_title}</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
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
                    <td className="border border-foreground/20 px-3 py-2 text-right">$4,500/yr</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$36,525/yr</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$56,797</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Round 2 ($1.00)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1,000</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$4,500/yr</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$36,525/yr</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$56,797</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Round 3 ($1.40)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1,400</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$4,500/yr</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$36,525/yr</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$56,797</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-sm text-muted-foreground mt-2 italic">Calculation: (Annual Pool ÷ 2,000,000 public sale tokens) × 1,000 tokens. Cumulative includes all distributions Years 1-5.</p>
            </div>
          </div>
        </section>

        <Separator className="my-10" />

        {/* Section 5: Revenue Model and Profit Distribution */}
        <section id="section-5" className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-foreground">
            {t.section5Title}
          </h2>
          
          <div className="text-muted-foreground leading-relaxed space-y-4 text-justify font-serif text-base md:text-lg">
            <h3 className="text-xl font-semibold text-foreground mt-8 mb-4">{t.section5_1}</h3>
            <p>
              {t.section5_1_p1}
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">{t.section5_table11_title}</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">Revenue Stream</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">Rate</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">Y3 Share</th>
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">Competitive Benchmark</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Fixed-Price Commissions</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">8-10%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">42%</td>
                    <td className="border border-foreground/20 px-4 py-3">1stDibs: 15-20%, eBay: 12.9%</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Auction Commissions</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">12-15%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">28%</td>
                    <td className="border border-foreground/20 px-4 py-3">Christie's: 25%, Sotheby's: 20-25%</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Fractional Asset Fees</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">2.5% + 1%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">15%</td>
                    <td className="border border-foreground/20 px-4 py-3">Masterworks: 1.5% + 20% profits</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">AI Identification</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$2.99-9.99</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">8%</td>
                    <td className="border border-foreground/20 px-4 py-3">Expert appraisal: $150-500</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Dealer Subscriptions</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$49-199/mo</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">5%</td>
                    <td className="border border-foreground/20 px-4 py-3">Ruby Lane: $69/mo, 1stDibs: $250+/mo</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Featured Listings</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$9.99-49.99</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">2%</td>
                    <td className="border border-foreground/20 px-4 py-3">eBay: $0.35-4.95/listing</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section5_1_1}</h4>
            <p className="mb-4">
              <strong>{t.section5_1_1_fixed}</strong> {t.section5_1_1_fixed_text}
            </p>
            <p className="mb-4">
              <strong>{t.section5_1_1_auction}</strong> {t.section5_1_1_auction_text}
            </p>
            <p className="mb-4">
              <strong>{t.section5_1_1_fractional}</strong> {t.section5_1_1_fractional_text}
            </p>

            <h4 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section5_1_2}</h4>
            <p className="mb-4">
              {t.section5_1_2_p1}
            </p>
            <p className="mb-4">
              {t.section5_1_2_p2}
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              {t.section5_1_2_list.map((item: {bold: string, text: string}, i: number) => (
                <li key={i}><strong>{item.bold}</strong>{item.text}</li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold text-foreground mt-8 mb-4">{t.section5_2}</h3>
            <p>
              {t.section5_2_intro}
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">Table 12: Unit Economics by Transaction Type</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">Metric</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">Fixed-Price</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">Auction</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">Fractional</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">Average Transaction Value</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$850</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$2,400</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$15,000</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3">Platform Take Rate</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">10%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">12%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">2.5%</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">Gross Revenue per Transaction</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$85</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$288</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$375</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3">Payment Processing (2.9% + $0.30)</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">($25)</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">($70)</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">($435)</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">AI Processing Cost</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">($0.05)</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">($0.05)</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">($0.15)</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3">Customer Support Allocation</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">($8)</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">($15)</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">($45)</td>
                  </tr>
                  <tr className="bg-muted/30 font-semibold">
                    <td className="border border-foreground/20 px-4 py-3">Contribution Margin</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$51.95</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$202.95</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">($105.15)</td>
                  </tr>
                  <tr className="bg-muted/30 font-semibold">
                    <td className="border border-foreground/20 px-4 py-3">Contribution Margin %</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">61.1%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">70.5%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">-28.0%*</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-base text-muted-foreground mt-2 italic">*Fractional assets generate ongoing 1% secondary trading fees, achieving positive LTV within 6 months of issuance</p>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section5_2_1}</h4>
            <p className="mb-4">
              <strong>{t.section5_2_1_payment}</strong> {t.section5_2_1_payment_text}
            </p>
            <p className="mb-4">
              <strong>{t.section5_2_1_ai}</strong> {t.section5_2_1_ai_text}
            </p>
            <p className="mb-4">
              <strong>{t.section5_2_1_fractional}</strong> {t.section5_2_1_fractional_text}
            </p>

            <h3 className="text-xl font-semibold text-foreground mt-8 mb-4">{t.section5_3}</h3>
            <p>
              {t.section5_3_intro}
            </p>

            <h4 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section5_3_1}</h4>
            <p className="mb-4">
              {t.section5_3_1_p1}
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              {t.section5_3_1_list.map((item: {bold: string, text: string}, i: number) => (
                <li key={i}><strong>{item.bold}</strong>{item.text}</li>
              ))}
            </ul>
            <p className="mb-4">
              {t.section5_3_1_conclusion}
            </p>

            <h4 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section5_3_2}</h4>
            <div className="my-6 p-6 bg-muted/20 rounded-lg border border-foreground/10">
              <p className="font-semibold text-foreground mb-4">{t.section5_3_2_title}</p>
              <div className="font-mono text-base space-y-3">
                {t.section5_3_2_steps.map((step: {step: string, title: string, desc: string}, i: number) => (
                  <div key={i}>
                    <p><strong>{step.step}</strong> {step.title}</p>
                    <p className="pl-4 text-muted-foreground">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section5_3_3}</h4>
            <div className="my-6 p-6 bg-muted/20 rounded-lg border border-foreground/10">
              <p className="font-semibold text-foreground mb-4">{t.section5_3_3_title}</p>
              <table className="w-full text-base">
                <tbody>
                  <tr>
                    <td className="py-1">Quarterly Gross Revenue</td>
                    <td className="py-1 text-right font-mono">$3,250,000</td>
                  </tr>
                  <tr>
                    <td className="py-1">Less: Operating Costs (60%)</td>
                    <td className="py-1 text-right font-mono">($1,950,000)</td>
                  </tr>
                  <tr>
                    <td className="py-1">Less: Quarterly Reserve (5%)</td>
                    <td className="py-1 text-right font-mono">($162,500)</td>
                  </tr>
                  <tr className="border-t border-foreground/20">
                    <td className="py-1 font-semibold">Net Distributable Amount</td>
                    <td className="py-1 text-right font-mono font-semibold">$1,137,500</td>
                  </tr>
                  <tr>
                    <td className="py-1">Token Holder Pool (15%)</td>
                    <td className="py-1 text-right font-mono">$487,500</td>
                  </tr>
                  <tr>
                    <td className="py-1">Per Token Distribution</td>
                    <td className="py-1 text-right font-mono">$0.0366</td>
                  </tr>
                  <tr className="border-t border-foreground/20">
                    <td className="py-1 font-semibold">Holder with 1,000 tokens receives</td>
                    <td className="py-1 text-right font-mono font-semibold">$36.56</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="text-base font-semibold text-foreground mt-4 mb-2">5.3.2 Distribution Timeline</h4>
            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">Table 13: Quarterly Distribution Schedule</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Quarter</th>
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Snapshot Date</th>
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Calculation Period</th>
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Distribution Date</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Q1</td>
                    <td className="border border-foreground/20 px-3 py-2">March 31</td>
                    <td className="border border-foreground/20 px-3 py-2">Jan 1 - Mar 31</td>
                    <td className="border border-foreground/20 px-3 py-2">April 15</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Q2</td>
                    <td className="border border-foreground/20 px-3 py-2">June 30</td>
                    <td className="border border-foreground/20 px-3 py-2">Apr 1 - Jun 30</td>
                    <td className="border border-foreground/20 px-3 py-2">July 15</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Q3</td>
                    <td className="border border-foreground/20 px-3 py-2">September 30</td>
                    <td className="border border-foreground/20 px-3 py-2">Jul 1 - Sep 30</td>
                    <td className="border border-foreground/20 px-3 py-2">October 15</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Q4</td>
                    <td className="border border-foreground/20 px-3 py-2">December 31</td>
                    <td className="border border-foreground/20 px-3 py-2">Oct 1 - Dec 31</td>
                    <td className="border border-foreground/20 px-3 py-2">January 15</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="text-base font-semibold text-foreground mt-4 mb-2">5.3.3 Scenario Analysis: Token Holder Returns</h4>
            <p>
              The following analysis models potential returns across conservative, base, and optimistic scenarios, incorporating sensitivity to market conditions and platform growth:
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">Table 14: Annual Distribution Scenarios (Per 1,000 Tokens Held)</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Year</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Conservative</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Base Case</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Optimistic</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Year 1</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$48.75</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$97.50</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$195</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Year 2</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$525</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1,050</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$2,100</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Year 3</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$2,250</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$4,500</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$9,000</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Year 4</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$7,313</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$14,625</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$29,250</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Year 5</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$18,263</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$36,525</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$73,050</td>
                  </tr>
                  <tr className="bg-muted/30 font-semibold">
                    <td className="border border-foreground/20 px-3 py-2">5-Year Cumulative</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$28,399</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$56,797</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$113,595</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-sm text-muted-foreground mt-2 italic">Based on 2,000,000 public sale tokens. Conservative = 50% of base case; Optimistic = 200% of base case.</p>
            </div>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">5.4 Comparison to Traditional Investments</h3>
            <p>
              To contextualize potential returns, we compare Metti Art Tokens to traditional investment alternatives with similar risk profiles:
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">Table 15: Investment Comparison Matrix</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Investment Type</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Typical Yield</th>
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Liquidity</th>
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Risk Level</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Metti Art Tokens (Base Case Y5)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">3,653%</td>
                    <td className="border border-foreground/20 px-3 py-2">Medium</td>
                    <td className="border border-foreground/20 px-3 py-2">High</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">S&P 500 Index</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">10-12%</td>
                    <td className="border border-foreground/20 px-3 py-2">High</td>
                    <td className="border border-foreground/20 px-3 py-2">Medium</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Real Estate REITs</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">8-12%</td>
                    <td className="border border-foreground/20 px-3 py-2">Medium</td>
                    <td className="border border-foreground/20 px-3 py-2">Medium</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Private Equity (Art Funds)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">15-20%</td>
                    <td className="border border-foreground/20 px-3 py-2">Low</td>
                    <td className="border border-foreground/20 px-3 py-2">High</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">High-Yield Bonds</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">6-8%</td>
                    <td className="border border-foreground/20 px-3 py-2">Medium</td>
                    <td className="border border-foreground/20 px-3 py-2">Medium-High</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-sm text-muted-foreground mt-2 italic">Metti Art Token yield calculated as: (Y5 Distribution ÷ Round 2 Price) = ($36,525 ÷ $1,000) = 3,653%</p>
            </div>
          </div>
        </section>

        <section id="section-6" className="mb-12">
          <h2 className="text-xl font-bold mb-6 text-foreground">
            {t.section6Title}
          </h2>
          
          <div className="text-muted-foreground leading-relaxed space-y-4 text-justify font-serif">
            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section6_1}</h3>
            <p>
              This section presents a comprehensive risk analysis using a probability-impact matrix methodology. Risks are categorized across six dimensions: market, technology, regulatory, operational, financial, and competitive.
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">{t.section6_table16_title}</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Risk Category</th>
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Specific Risk</th>
                    <th className="border border-foreground/20 px-3 py-2 text-center font-semibold">Probability</th>
                    <th className="border border-foreground/20 px-3 py-2 text-center font-semibold">Impact</th>
                    <th className="border border-foreground/20 px-3 py-2 text-center font-semibold">Score</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2" rowSpan={2}>Market</td>
                    <td className="border border-foreground/20 px-3 py-2">Economic downturn reducing discretionary spending</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">Medium</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">High</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">12</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Slower-than-projected market adoption</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">Medium</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">High</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">12</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2" rowSpan={2}>Technology</td>
                    <td className="border border-foreground/20 px-3 py-2">AI accuracy degradation on new item types</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">Low</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">High</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">8</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Third-party API dependency failure</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">Low</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">Medium</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">6</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2" rowSpan={2}>Regulatory</td>
                    <td className="border border-foreground/20 px-3 py-2">Token classification as security</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">Medium</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">High</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">12</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Cross-border compliance requirements</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">High</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">Medium</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">12</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2" rowSpan={2}>Operational</td>
                    <td className="border border-foreground/20 px-3 py-2">Key personnel departure</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">Low</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">High</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">8</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Fraud/counterfeit items on platform</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">Medium</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">High</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">12</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Financial</td>
                    <td className="border border-foreground/20 px-3 py-2">Token sale undersubscription</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">Medium</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">High</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">12</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Competitive</td>
                    <td className="border border-foreground/20 px-3 py-2">Major platform enters market</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">Low</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">High</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">8</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-sm text-muted-foreground mt-2 italic">Score = Probability (1-4) × Impact (1-4). Scores 12+ require active mitigation strategies.</p>
            </div>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section6_2}</h3>
            
            <h4 className="text-base font-semibold text-foreground mt-4 mb-2">{t.section6_2_1}</h4>
            <ul className="list-disc pl-6 space-y-2 my-4">
              {t.section6_2_1_list.map((item: {bold: string, text: string}, i: number) => (
                <li key={i}><strong>{item.bold}</strong>{item.text}</li>
              ))}
            </ul>

            <h4 className="text-base font-semibold text-foreground mt-4 mb-2">{t.section6_2_2}</h4>
            <ul className="list-disc pl-6 space-y-2 my-4">
              {t.section6_2_2_list.map((item: {bold: string, text: string}, i: number) => (
                <li key={i}><strong>{item.bold}</strong>{item.text}</li>
              ))}
            </ul>

            <h4 className="text-base font-semibold text-foreground mt-4 mb-2">{t.section6_2_3}</h4>
            <ul className="list-disc pl-6 space-y-2 my-4">
              {t.section6_2_3_list.map((item: {bold: string, text: string}, i: number) => (
                <li key={i}><strong>{item.bold}</strong>{item.text}</li>
              ))}
            </ul>

            <h4 className="text-base font-semibold text-foreground mt-4 mb-2">{t.section6_2_4}</h4>
            <ul className="list-disc pl-6 space-y-2 my-4">
              {t.section6_2_4_list.map((item: {bold: string, text: string}, i: number) => (
                <li key={i}><strong>{item.bold}</strong>{item.text}</li>
              ))}
            </ul>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section6_3}</h3>
            <p>
              {t.section6_3_intro}
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">{t.section6_table17_title}</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Variable</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">-30%</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">-15%</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Base</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">+15%</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">+30%</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">GMV Growth Rate</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$25,568</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$31,046</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$36,525</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$42,004</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$47,483</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Take Rate</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$25,568</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$31,046</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$36,525</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$42,004</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$47,483</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Operating Margin</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$21,915</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$29,220</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$36,525</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$43,830</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$51,135</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-sm text-muted-foreground mt-2 italic">Values represent annual distribution per 1,000 tokens in Year 5</p>
            </div>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">6.4 Worst-Case Scenario Analysis</h3>
            <p>
              In a worst-case scenario combining multiple adverse factors (50% reduction in projected GMV, 20% lower take rates, 30% higher operating costs), Year 5 token holder distributions would be approximately $10,227 per 1,000 tokens—representing a 1,023% return on Round 2 purchase price. While significantly below base case projections, this scenario still provides positive returns to token holders, demonstrating the platform's robust business model.
            </p>
          </div>
        </section>

        <section id="section-7" className="mb-12">
          <h2 className="text-xl font-bold mb-6 text-foreground">
            {t.section7Title}
          </h2>
          
          <div className="text-muted-foreground leading-relaxed space-y-4 text-justify font-serif">
            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section7_1}</h3>
            <p>
              {t.section7_1_p1}
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">{t.section7_table18_title}</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Phase</th>
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Timeline</th>
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Key Deliverables</th>
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Success Metrics</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2 font-semibold">Phase 1: Foundation</td>
                    <td className="border border-foreground/20 px-3 py-2">Q1-Q2 2026</td>
                    <td className="border border-foreground/20 px-3 py-2">
                      <ul className="list-disc pl-4 space-y-1">
                        <li>Token sale completion</li>
                        <li>Core platform launch</li>
                        <li>AI system deployment</li>
                        <li>Fixed-price marketplace</li>
                      </ul>
                    </td>
                    <td className="border border-foreground/20 px-3 py-2">
                      <ul className="list-disc pl-4 space-y-1">
                        <li>$2M raised</li>
                        <li>5,000 registered users</li>
                        <li>10,000 AI identifications</li>
                      </ul>
                    </td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2 font-semibold">Phase 2: Expansion</td>
                    <td className="border border-foreground/20 px-3 py-2">Q3-Q4 2026</td>
                    <td className="border border-foreground/20 px-3 py-2">
                      <ul className="list-disc pl-4 space-y-1">
                        <li>Live auction system</li>
                        <li>Mobile apps (iOS/Android)</li>
                        <li>Dealer Pro subscriptions</li>
                        <li>First quarterly distribution</li>
                      </ul>
                    </td>
                    <td className="border border-foreground/20 px-3 py-2">
                      <ul className="list-disc pl-4 space-y-1">
                        <li>$20M GMV</li>
                        <li>15,000 users</li>
                        <li>100 dealer subscriptions</li>
                      </ul>
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2 font-semibold">Phase 3: Fractional</td>
                    <td className="border border-foreground/20 px-3 py-2">Q1-Q2 2027</td>
                    <td className="border border-foreground/20 px-3 py-2">
                      <ul className="list-disc pl-4 space-y-1">
                        <li>Fractional ownership launch</li>
                        <li>Secondary trading market</li>
                        <li>European market entry</li>
                        <li>Advanced analytics dashboard</li>
                      </ul>
                    </td>
                    <td className="border border-foreground/20 px-3 py-2">
                      <ul className="list-disc pl-4 space-y-1">
                        <li>$100M GMV</li>
                        <li>50,000 users</li>
                        <li>$25M fractional assets</li>
                      </ul>
                    </td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2 font-semibold">Phase 4: Scale</td>
                    <td className="border border-foreground/20 px-3 py-2">Q3-Q4 2027</td>
                    <td className="border border-foreground/20 px-3 py-2">
                      <ul className="list-disc pl-4 space-y-1">
                        <li>North American launch</li>
                        <li>API partner program</li>
                        <li>White-label solutions</li>
                        <li>Insurance integrations</li>
                      </ul>
                    </td>
                    <td className="border border-foreground/20 px-3 py-2">
                      <ul className="list-disc pl-4 space-y-1">
                        <li>$185M GMV</li>
                        <li>100,000 users</li>
                        <li>Profitability achieved</li>
                      </ul>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section7_2}</h3>
            
            <div className="my-6 p-6 bg-muted/20 rounded-lg border border-foreground/10">
              <p className="text-base font-semibold text-foreground mb-4">{t.section7_figure4_title}</p>
              <pre className="text-sm overflow-x-auto text-muted-foreground">
{`2026                                    2027
Q1      Q2      Q3      Q4      Q1      Q2      Q3      Q4
├───────┼───────┼───────┼───────┼───────┼───────┼───────┼───────┤

Token Sale & Distribution
████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░

Core Platform (Web)
████████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░

AI System v1.0
████████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░

Fixed-Price Marketplace
        ████████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░

Mobile Apps (Capacitor)
                ████████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░

Live Auction System
                ████████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░

AI System v2.0 (Enhanced)
                        ████████████████░░░░░░░░░░░░░░░░░░░░░░

Fractional Ownership
                                ████████████████░░░░░░░░░░░░░░

Secondary Trading Market
                                        ████████████████░░░░░░

API Partner Program
                                                ████████████████

Legend: ████ = Active Development  ░░░░ = Maintenance/Enhancement`}
              </pre>
            </div>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section7_3}</h3>
            <p>
              {t.section7_3_intro}
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">{t.section7_table19_title}</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Function</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Phase 1</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Phase 2</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Phase 3</th>
                    <th className="border border-foreground/20 px-3 py-2 text-right font-semibold">Phase 4</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Engineering</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">4</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">6</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">10</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">15</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">AI/ML</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">2</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">3</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">4</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">5</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Product/Design</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">2</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">3</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">4</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">5</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Marketing/Growth</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">2</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">4</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">6</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">8</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Operations/Support</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">2</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">4</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">8</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">12</td>
                  </tr>
                  <tr className="bg-muted/30 font-semibold">
                    <td className="border border-foreground/20 px-3 py-2">Total Headcount</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">12</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">20</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">32</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">45</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <Separator className="my-10" />

        <section id="section-8" className="mb-12">
          <h2 className="text-xl font-bold mb-6 text-foreground">
            {t.section8Title}
          </h2>
          
          <div className="text-muted-foreground leading-relaxed space-y-4 text-justify font-serif">
            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section8_1}</h3>
            <p>
              {t.section8_1_p1}
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              {t.section8_1_list.map((item: {bold: string, text: string}, i: number) => (
                <li key={i}><strong>{item.bold}</strong>{item.text}</li>
              ))}
            </ul>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section8_2}</h3>
            <p>
              {t.section8_2_p1}
            </p>
            <ol className="list-decimal pl-6 space-y-2 my-4">
              {t.section8_2_list.map((item: {bold: string, text: string}, i: number) => (
                <li key={i}><strong>{item.bold}</strong>{item.text}</li>
              ))}
            </ol>
            <p>
              <em>{t.section8_2_disclaimer}</em>
            </p>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section8_3}</h3>
            
            <h4 className="text-base font-semibold text-foreground mt-4 mb-2">{t.section8_3_1}</h4>
            <p>
              {t.section8_3_1_p1}
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              {t.section8_3_1_list.map((item: string, i: number) => (
                <li key={i}>{item}</li>
              ))}
            </ul>

            <h4 className="text-base font-semibold text-foreground mt-4 mb-2">{t.section8_3_2}</h4>
            <p>
              {t.section8_3_2_p1}
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              {t.section8_3_2_list.map((item: string, i: number) => (
                <li key={i}>{item}</li>
              ))}
            </ul>

            <h4 className="text-base font-semibold text-foreground mt-4 mb-2">{t.section8_3_3}</h4>
            <p>
              {t.section8_3_3_p1}
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              {t.section8_3_3_list.map((item: string, i: number) => (
                <li key={i}>{item}</li>
              ))}
            </ul>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section8_4}</h3>
            <p>
              {t.section8_4_p1}
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">{t.section8_table20_title}</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Jurisdiction</th>
                    <th className="border border-foreground/20 px-3 py-2 text-center font-semibold">Token Sale</th>
                    <th className="border border-foreground/20 px-3 py-2 text-center font-semibold">Platform Access</th>
                    <th className="border border-foreground/20 px-3 py-2 text-left font-semibold">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">United States (California)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">●</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">●</td>
                    <td className="border border-foreground/20 px-3 py-2">Primary jurisdiction</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Vietnam</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">●</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">●</td>
                    <td className="border border-foreground/20 px-3 py-2">Local entity planned</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Singapore</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">●</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">●</td>
                    <td className="border border-foreground/20 px-3 py-2">MAS notification filed</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">United Kingdom</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">◐</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">●</td>
                    <td className="border border-foreground/20 px-3 py-2">Accredited investors only</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">European Union</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">◐</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">●</td>
                    <td className="border border-foreground/20 px-3 py-2">MiCA compliance pending</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">United States</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">○</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">●</td>
                    <td className="border border-foreground/20 px-3 py-2">Platform only, no token sales</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">China</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">○</td>
                    <td className="border border-foreground/20 px-3 py-2 text-center">○</td>
                    <td className="border border-foreground/20 px-3 py-2">Restricted</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-sm text-muted-foreground mt-2 italic">Legend: ● Available | ◐ Restricted | ○ Not Available</p>
            </div>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section8_5}</h3>
            <p>
              {t.section8_5_p1}
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              {t.section8_5_list.map((item: {bold: string, text: string}, i: number) => (
                <li key={i}><strong>{item.bold}</strong>{item.text}</li>
              ))}
            </ul>
          </div>
        </section>

        <Separator className="my-10" />

        {/* Section 9: Competitive Strategy */}
        <section id="section-9" className="mb-12">
          <h2 className="text-xl font-bold mb-6 text-foreground">
            {t.section9Title}
          </h2>
          
          <div className="text-muted-foreground leading-relaxed space-y-4 text-justify font-serif">
            <p>{t.section9_intro}</p>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section9_1}</h3>
            <p>{t.section9_1_p1}</p>
            <p>{t.section9_1_p2}</p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              {t.section9_1_list.map((item: string, i: number) => (
                <li key={i}><strong>{item.split(':')[0]}:</strong>{item.split(':').slice(1).join(':')}</li>
              ))}
            </ul>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section9_2}</h3>
            <p>{t.section9_2_p1}</p>
            <div className="my-6 overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-muted/30">
                    {t.section9_2_table[0].map((header: string, i: number) => (
                      <th key={i} className="border border-foreground/20 px-3 py-2 text-left font-semibold">{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {t.section9_2_table.slice(1).map((row: string[], i: number) => (
                    <tr key={i} className={i % 2 === 1 ? "bg-muted/10" : ""}>
                      {row.map((cell: string, j: number) => (
                        <td key={j} className="border border-foreground/20 px-3 py-2">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>{t.section9_2_p2}</p>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section9_3}</h3>
            <p>{t.section9_3_p1}</p>
            <p>{t.section9_3_p2}</p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              {t.section9_3_list.map((item: string, i: number) => (
                <li key={i}><strong>{item.split(':')[0]}:</strong>{item.split(':').slice(1).join(':')}</li>
              ))}
            </ul>
            <p>{t.section9_3_p3}</p>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section9_4}</h3>
            <p>{t.section9_4_p1}</p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              {t.section9_4_list.map((item: string, i: number) => (
                <li key={i}><strong>{item.split(':')[0]}:</strong>{item.split(':').slice(1).join(':')}</li>
              ))}
            </ul>
            <p>{t.section9_4_p2}</p>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">{t.section9_5}</h3>
            <p>{t.section9_5_p1}</p>
            <div className="my-6 overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-muted/30">
                    {t.section9_5_phases[0].map((header: string, i: number) => (
                      <th key={i} className="border border-foreground/20 px-3 py-2 text-left font-semibold">{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {t.section9_5_phases.slice(1).map((row: string[], i: number) => (
                    <tr key={i} className={i % 2 === 1 ? "bg-muted/10" : ""}>
                      {row.map((cell: string, j: number) => (
                        <td key={j} className="border border-foreground/20 px-3 py-2">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <Separator className="my-10" />

        {/* References */}
        <section id="references" className="mb-12">
          <h2 className="text-xl font-bold mb-6 text-foreground">
            {t.references}
          </h2>
          <div className="text-base text-muted-foreground space-y-2 font-serif">
            <p>[1] Art Basel & UBS. (2025). <em>The Art Market 2025</em>. Art Basel.</p>
            <p>[2] International Foundation for Art Research. (2024). <em>Art Fraud and Forgery: A Global Perspective</em>. IFAR Journal.</p>
            <p>[3] Deloitte. (2024). <em>Art & Finance Report 2024</em>. Deloitte Luxembourg & ArtTactic.</p>
            <p>[4] Hiscox. (2025). <em>Online Art Trade Report 2025</em>. Hiscox Ltd.</p>
            <p>[5] McAndrew, C. (2024). <em>The Economics of the Art Market</em>. Arts Economics Ltd.</p>
          </div>
        </section>

        {/* Legal Disclaimer */}
        <section className="mb-12 p-6 bg-muted/20 rounded-lg border border-foreground/10">
          <h3 className="text-base font-bold uppercase tracking-wide mb-4 text-foreground">{t.legalDisclaimer}</h3>
          <div className="text-sm text-muted-foreground space-y-2 font-serif">
            <p>
              {t.disclaimerP1}
            </p>
            <p>
              {t.disclaimerP2}
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-base text-muted-foreground pt-8 border-t">
          <p className="mb-4">
            <strong>Metti Art</strong> — {t.footer}
          </p>
          <p className="mb-6">
            {t.copyright}
          </p>
          <Link href="/nft-offering">
            <Button variant="outline" data-testid="button-view-token-offering">
              <ExternalLink className="w-4 h-4 mr-2" />
              {t.backToOffering}
            </Button>
          </Link>
        </footer>
      </article>
    </div>
  );
}
