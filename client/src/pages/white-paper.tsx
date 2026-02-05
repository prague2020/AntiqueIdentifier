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
    abstractP2: "We propose a token-based profit distribution model wherein 15% of net platform revenue is allocated quarterly to token holders, creating alignment between platform success and investor returns. Our financial projections, based on aggressive market penetration assumptions targeting 0.5-2% of the total addressable market, indicate potential annual revenues of $250 million by Year 3 and $2.5 billion+ by Year 5, with corresponding token holder distributions of $37.5 million and $375 million+ annually respectively.",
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
    section9_3_list: ["Lower Fees: 8-12% total commission vs. 25-50% at traditional houses", "Faster Turnaround: List to sale in days, not months of consignment delays", "AI Expertise: Instant authentication rivaling expert appraisals at a fraction of the cost", "Fractional Ownership: High-value items accessible to everyday collectors through tokenized shares", "Global Reach: 24/7 bidding from collectors worldwide, not limited to scheduled sales events"],
    section9_3_p3: "We're not replacing Christie's for a $50 million Picasso. We're capturing the vast middle market they've ignored—the $500 to $50,000 items that represent 95% of the antiques trade.",
    section9_4: "9.4 The AI Moat: Why Competitors Can't Easily Follow",
    section9_4_p1: "Our competitive advantage compounds over time:",
    section9_4_list: ["Training Data Flywheel: Every identification improves our models; with 15,000+ identifications in beta, we're building an unmatched dataset of antiques imagery and valuations", "Multi-Modal AI Stack: Our three-tier system (Nyckel + Google Lens + GPT-4 Vision) provides redundancy and accuracy that single-model approaches cannot match", "Domain Expertise Encoded: Our AI encodes decades of expert knowledge, making professional-grade authentication accessible to anyone", "Network Effects: More sellers → more inventory → more buyers → more sales data → better AI → more sellers"],
    section9_4_p2: "By the time competitors attempt to replicate our technology, we will have established brand trust, dealer relationships, and an AI training advantage measured in millions of authenticated items.",
    section9_5: "9.5 Path to Market Leadership",
    section9_5_p1: "Our three-phase strategy positions Metti Art as the definitive platform for antiques commerce:",
    section9_5_phases: [["Phase", "Timeline", "Goal", "Target GMV"], ["Foundation", "Months 1-12", "Establish dealer network; prove AI accuracy; build inventory", "$2M"], ["Scale", "Months 12-24", "Launch fractional ownership; expand to EU markets; mobile apps", "$20M"], ["Dominance", "Months 24-36", "Full auction platform; Christie's-tier marketing; institutional partnerships", "$100M+"]],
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
    section2_table3_note: "Note: SOM represents Gross Merchandise Value (GMV); platform revenue is calculated at 10% of GMV (see Section 5)",
    section2_4: "2.4 Market Segment Deep Dive: Needs, Pain Points, and Solutions",
    section2_4_intro: "Each market segment presents unique characteristics, buyer behaviors, and unmet needs. This section analyzes each segment individually to demonstrate how Metti Art's capabilities address specific market gaps.",
    // Section 3 translations
    section3_1: "3.1 System Architecture Overview",
    section3_1_p1: "The Metti Art platform employs a microservices architecture designed for horizontal scalability, fault tolerance, and rapid feature deployment. The system comprises four primary subsystems:",
    section3_table4_title: "Table 4: AI Pipeline Architecture",
    section3_2: "3.2 System Performance Metrics",
    section3_table5_title: "Table 5: AI System Performance Benchmarks",
    section3_3: "3.3 Data Architecture",
    section3_3_p1: "The platform employs a hybrid data architecture combining relational databases for transactional data with vector databases for AI-related operations:",
    // Section 4 translations
    section4_1: "4.1 Token Structure",
    section4_1_p1: "Metti Art Tokens (MAT) represent profit-sharing rights in platform revenue, structured to comply with applicable securities regulations while providing meaningful investor participation.",
    section4_table6_title: "Table 6: Token Distribution Structure",
    section4_2: "4.2 Token Sale Rounds",
    section4_table7_title: "Table 7: Token Sale Schedule",
    section4_3: "4.3 Use of Proceeds",
    section4_table8_title: "Table 8: Allocation of Token Sale Proceeds",
    section4_4: "4.4 Financial Projections",
    section4_table9_title: "Table 9: Five-Year Financial Projections (Base Case)",
    section4_table9_note: "Note: Projections are estimates and actual results may vary materially. See Risk Factors (Section 6).",
    section4_5: "4.5 Token Holder Return Analysis",
    section4_5_p1: "Based on the projections above, we can model expected returns for token holders across the three sale rounds:",
    section4_table10_title: "Table 10: Projected Token Holder Returns (Per 1,000 Tokens)",
    section4_table10_note: "Calculation: (Annual Pool / 6,666,667 tokens) x 1,000 tokens. Cumulative includes all distributions Years 1-5.",
    // Section 5 translations
    section5_1: "5.1 Revenue Stream Analysis: Why These Numbers Make Sense",
    section5_1_p1: "The Metti Art platform generates revenue through six distinct mechanisms, each designed to capture value at different points in the user journey. Our pricing structure is benchmarked against industry leaders and validated through user research with 47 antique dealers across the United States, Vietnam, and Europe.",
    section5_table11_title: "Table 11: Revenue Stream Breakdown",
    section5_2: "5.2 Commission Structure",
    section5_table12_title: "Table 12: Platform Commission Rates",
    section5_3: "5.3 Profit Distribution Mechanics",
    section5_3_1: "5.3.1 Calculation Methodology",
    section5_3_2: "5.3.2 Distribution Timeline",
    section5_table13_title: "Table 13: Quarterly Distribution Schedule",
    section5_3_3: "5.3.3 Worked Example: Year 3 Q4 Distribution",
    section5_3_3_scenario: "5.3.3 Scenario Analysis: Token Holder Returns",
    section5_3_3_p1: "The following analysis models potential returns across conservative, base, and optimistic scenarios, incorporating sensitivity to market conditions and platform growth:",
    section5_table14_title: "Table 14: Annual Distribution Scenarios (Per 1,000 Tokens Held)",
    section5_table14_note: "Based on 6,666,667 total token supply. Conservative = 50% of base case; Optimistic = 200% of base case.",
    section5_4: "5.4 Comparison to Traditional Investments",
    section5_4_p1: "To contextualize potential returns, we compare Metti Art Tokens to traditional investment alternatives with similar risk profiles:",
    section5_table15_title: "Table 15: Investment Comparison Matrix",
    // Section 6 translations
    section6_1: "6.1 Risk Assessment Framework",
    section6_table16_title: "Table 16: Risk Assessment Matrix",
    section6_2: "6.2 Technology Risks",
    section6_3: "6.3 Financial Sensitivity Analysis",
    section6_table17_title: "Table 17: Sensitivity Analysis - Year 5 Token Holder Returns",
    section6_table17_note: "Values represent annual distribution per 1,000 tokens in Year 5",
    section6_4: "6.4 Worst-Case Scenario Analysis",
    section6_4_p1: "In a worst-case scenario combining multiple adverse factors (50% reduction in projected GMV, 20% lower take rates, 30% higher operating costs), Year 5 token holder distributions would be approximately $675 per 1,000 tokens—representing a 67.5% return on Round 2 purchase price. While significantly below base case projections, this scenario still provides positive returns to token holders, demonstrating the platform's robust business model.",
    // Section 7 translations
    section7_1: "7.1 Development Phases",
    section7_1_p1: "The Metti Art platform development follows an agile methodology with quarterly milestones. The roadmap is structured across four phases spanning 24 months from token sale completion.",
    section7_table18_title: "Table 18: Development Roadmap and Milestones",
    // Section 8 translations
    section8_1: "8.1 Corporate Structure",
    section8_1_p1: "Metti Group Holdings Inc. is incorporated in California, USA, operating under applicable state and federal regulations. The corporate structure is designed to support international operations while maintaining regulatory compliance.",
    section8_2: "8.2 Token Classification",
    section8_2_p1: "Metti Art Tokens are structured as profit-sharing instruments rather than equity securities. Legal counsel has reviewed the token structure for compliance with applicable regulations.",
    section8_3: "8.3 Compliance Framework",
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
    abstractP2: "Chúng tôi đề xuất mô hình phân phối lợi nhuận dựa trên token, trong đó 15% doanh thu thuần của nền tảng được phân bổ hàng quý cho các chủ sở hữu token, tạo sự liên kết giữa thành công của nền tảng và lợi nhuận của nhà đầu tư. Dự báo tài chính của chúng tôi, dựa trên giả định thâm nhập thị trường tích cực nhắm mục tiêu 0,5-2% tổng thị trường có thể tiếp cận, cho thấy doanh thu hàng năm tiềm năng 250 triệu đô la vào Năm thứ 3 và hơn 2,5 tỷ đô la vào Năm thứ 5, với phân phối tương ứng cho chủ sở hữu token lần lượt là 37,5 triệu và hơn 375 triệu đô la hàng năm.",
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
    section9_3_list: ["Phí Thấp Hơn: Tổng hoa hồng 8-12% so với 25-50% tại các nhà truyền thống", "Quay Vòng Nhanh Hơn: Từ đăng đến bán trong vài ngày, không phải hàng tháng chờ ký gửi", "Chuyên Môn AI: Xác thực tức thì sánh ngang đánh giá chuyên gia với chi phí thấp hơn nhiều", "Sở Hữu Phân Đoạn: Các món giá trị cao có thể tiếp cận được với nhà sưu tầm thường qua cổ phần được token hóa", "Phạm Vi Toàn Cầu: Đấu giá 24/7 từ nhà sưu tầm trên toàn thế giới, không giới hạn trong các sự kiện bán hàng theo lịch trình"],
    section9_3_p3: "Chúng tôi không thay thế Christie's cho một bức Picasso 50 triệu đô la. Chúng tôi đang chiếm lĩnh thị trường tầm trung rộng lớn mà họ đã bỏ qua—các món từ 500 đến 50.000 đô la đại diện cho 95% thương mại đồ cổ.",
    section9_4: "9.4 Lợi Thế AI: Tại Sao Đối Thủ Không Thể Dễ Dàng Theo Đuổi",
    section9_4_p1: "Lợi thế cạnh tranh của chúng tôi tích lũy theo thời gian:",
    section9_4_list: ["Bánh Đà Dữ Liệu Huấn Luyện: Mỗi lần nhận dạng cải thiện mô hình của chúng tôi; với hơn 15.000 lần nhận dạng trong giai đoạn beta, chúng tôi đang xây dựng bộ dữ liệu hình ảnh đồ cổ và định giá không có đối thủ", "Ngăn Xếp AI Đa Phương Thức: Hệ thống ba tầng (Nyckel + Google Lens + GPT-4 Vision) cung cấp dự phòng và độ chính xác mà các phương pháp đơn mô hình không thể sánh được", "Chuyên Môn Lĩnh Vực Được Mã Hóa: AI của chúng tôi mã hóa hàng thập kỷ kiến thức chuyên gia, làm cho xác thực cấp chuyên nghiệp có thể tiếp cận được với bất kỳ ai", "Hiệu Ứng Mạng: Nhiều người bán hơn → nhiều hàng tồn kho hơn → nhiều người mua hơn → nhiều dữ liệu bán hàng hơn → AI tốt hơn → nhiều người bán hơn"],
    section9_4_p2: "Khi đối thủ cố gắng sao chép công nghệ của chúng tôi, chúng tôi sẽ đã thiết lập niềm tin thương hiệu, mối quan hệ đại lý và lợi thế huấn luyện AI được đo bằng hàng triệu món đã được xác thực.",
    section9_5: "9.5 Con Đường Dẫn Đến Vị Trí Lãnh Đạo Thị Trường",
    section9_5_p1: "Chiến lược ba giai đoạn của chúng tôi định vị Metti Art như nền tảng dứt khoát cho thương mại đồ cổ:",
    section9_5_phases: [["Giai Đoạn", "Thời Gian", "Mục Tiêu", "GMV Mục Tiêu"], ["Nền Tảng", "Tháng 1-12", "Thiết lập mạng lưới đại lý; chứng minh độ chính xác AI; xây dựng hàng tồn kho", "$2M"], ["Mở Rộng", "Tháng 12-24", "Ra mắt sở hữu phân đoạn; mở rộng sang thị trường EU; ứng dụng di động", "$20M"], ["Thống Lĩnh", "Tháng 24-36", "Nền tảng đấu giá đầy đủ; tiếp thị cấp Christie's; đối tác tổ chức", "$100M+"]],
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
    section2_table3_note: "Lưu ý: SOM đại diện cho Tổng Giá Trị Giao Dịch (GMV); doanh thu nền tảng được tính ở mức 10% GMV (xem Phần 5)",
    section2_4: "2.4 Phân Tích Sâu Phân Khúc Thị Trường: Nhu Cầu, Điểm Đau và Giải Pháp",
    section2_4_intro: "Mỗi phân khúc thị trường có đặc điểm, hành vi người mua và nhu cầu chưa được đáp ứng riêng. Phần này phân tích từng phân khúc riêng lẻ để chứng minh cách khả năng của Metti Art giải quyết các khoảng trống thị trường cụ thể.",
    // Section 3 translations
    section3_1: "3.1 Tổng Quan Kiến Trúc Hệ Thống",
    section3_1_p1: "Nền tảng Metti Art sử dụng kiến trúc microservices được thiết kế cho khả năng mở rộng ngang, chịu lỗi và triển khai tính năng nhanh chóng. Hệ thống bao gồm bốn hệ thống con chính:",
    section3_table4_title: "Bảng 4: Kiến Trúc Quy Trình AI",
    section3_2: "3.2 Chỉ Số Hiệu Suất Hệ Thống",
    section3_table5_title: "Bảng 5: Tiêu Chuẩn Hiệu Suất Hệ Thống AI",
    section3_3: "3.3 Kiến Trúc Dữ Liệu",
    section3_3_p1: "Nền tảng sử dụng kiến trúc dữ liệu lai kết hợp cơ sở dữ liệu quan hệ cho dữ liệu giao dịch với cơ sở dữ liệu vector cho các hoạt động liên quan đến AI:",
    // Section 4 translations
    section4_1: "4.1 Cấu Trúc Token",
    section4_1_p1: "Token Metti Art (MAT) đại diện cho quyền chia sẻ lợi nhuận trong doanh thu nền tảng, được cấu trúc để tuân thủ các quy định chứng khoán hiện hành trong khi cung cấp sự tham gia có ý nghĩa cho nhà đầu tư.",
    section4_table6_title: "Bảng 6: Cấu Trúc Phân Phối Token",
    section4_2: "4.2 Các Vòng Bán Token",
    section4_table7_title: "Bảng 7: Lịch Trình Bán Token",
    section4_3: "4.3 Sử Dụng Quỹ Huy Động",
    section4_table8_title: "Bảng 8: Phân Bổ Quỹ Bán Token",
    section4_4: "4.4 Dự Báo Tài Chính",
    section4_table9_title: "Bảng 9: Dự Báo Tài Chính 5 Năm (Trường Hợp Cơ Sở)",
    section4_table9_note: "Lưu ý: Dự báo là ước tính và kết quả thực tế có thể khác biệt đáng kể. Xem Yếu Tố Rủi Ro (Phần 6).",
    section4_5: "4.5 Phân Tích Lợi Nhuận Chủ Sở Hữu Token",
    section4_5_p1: "Dựa trên các dự báo trên, chúng tôi có thể mô hình hóa lợi nhuận dự kiến cho chủ sở hữu token qua ba vòng bán:",
    section4_table10_title: "Bảng 10: Lợi Nhuận Dự Kiến Chủ Sở Hữu Token (Mỗi 1.000 Token)",
    section4_table10_note: "Tính toán: (Quỹ Hàng Năm / 6.666.667 token) x 1.000 token. Tích lũy bao gồm tất cả phân phối Năm 1-5.",
    // Section 5 translations
    section5_1: "5.1 Phân Tích Nguồn Doanh Thu: Tại Sao Những Con Số Này Hợp Lý",
    section5_1_p1: "Nền tảng Metti Art tạo doanh thu thông qua sáu cơ chế riêng biệt, mỗi cơ chế được thiết kế để nắm bắt giá trị tại các điểm khác nhau trong hành trình người dùng. Cấu trúc giá của chúng tôi được so sánh với các nhà lãnh đạo ngành và được xác nhận thông qua nghiên cứu người dùng với 47 đại lý đồ cổ trên khắp Hoa Kỳ, Việt Nam và Châu Âu.",
    section5_table11_title: "Bảng 11: Phân Tích Nguồn Doanh Thu",
    section5_2: "5.2 Cấu Trúc Hoa Hồng",
    section5_table12_title: "Bảng 12: Tỷ Lệ Hoa Hồng Nền Tảng",
    section5_3: "5.3 Cơ Chế Phân Phối Lợi Nhuận",
    section5_3_1: "5.3.1 Phương Pháp Tính Toán",
    section5_3_2: "5.3.2 Lịch Trình Phân Phối",
    section5_table13_title: "Bảng 13: Lịch Phân Phối Hàng Quý",
    section5_3_3: "5.3.3 Ví Dụ Thực Tế: Phân Phối Quý 4 Năm 3",
    section5_3_3_scenario: "5.3.3 Phân Tích Kịch Bản: Lợi Nhuận Chủ Sở Hữu Token",
    section5_3_3_p1: "Phân tích sau đây mô hình hóa lợi nhuận tiềm năng qua các kịch bản thận trọng, cơ sở và lạc quan, kết hợp độ nhạy với điều kiện thị trường và tăng trưởng nền tảng:",
    section5_table14_title: "Bảng 14: Kịch Bản Phân Phối Hàng Năm (Mỗi 1.000 Token Sở Hữu)",
    section5_table14_note: "Dựa trên tổng cung 6.666.667 token. Thận trọng = 50% trường hợp cơ sở; Lạc quan = 200% trường hợp cơ sở.",
    section5_4: "5.4 So Sánh với Đầu Tư Truyền Thống",
    section5_4_p1: "Để đặt lợi nhuận tiềm năng trong bối cảnh, chúng tôi so sánh Token Metti Art với các lựa chọn đầu tư truyền thống có hồ sơ rủi ro tương tự:",
    section5_table15_title: "Bảng 15: Ma Trận So Sánh Đầu Tư",
    // Section 6 translations
    section6_1: "6.1 Khung Đánh Giá Rủi Ro",
    section6_table16_title: "Bảng 16: Ma Trận Đánh Giá Rủi Ro",
    section6_2: "6.2 Rủi Ro Công Nghệ",
    section6_3: "6.3 Phân Tích Độ Nhạy Tài Chính",
    section6_table17_title: "Bảng 17: Phân Tích Độ Nhạy - Lợi Nhuận Chủ Sở Hữu Token Năm 5",
    section6_table17_note: "Giá trị đại diện cho phân phối hàng năm mỗi 1.000 token trong Năm 5",
    section6_4: "6.4 Phân Tích Kịch Bản Xấu Nhất",
    section6_4_p1: "Trong kịch bản xấu nhất kết hợp nhiều yếu tố bất lợi (giảm 50% GMV dự báo, tỷ lệ thu thấp hơn 20%, chi phí vận hành cao hơn 30%), phân phối cho chủ sở hữu token Năm 5 sẽ khoảng $675 mỗi 1.000 token—đại diện cho lợi nhuận 67,5% trên giá mua Vòng 2. Mặc dù thấp hơn đáng kể so với dự báo cơ sở, kịch bản này vẫn mang lại lợi nhuận tích cực cho chủ sở hữu token, chứng minh mô hình kinh doanh vững chắc của nền tảng.",
    // Section 7 translations
    section7_1: "7.1 Các Giai Đoạn Phát Triển",
    section7_1_p1: "Phát triển nền tảng Metti Art tuân theo phương pháp agile với các mốc hàng quý. Lộ trình được cấu trúc qua bốn giai đoạn kéo dài 24 tháng từ khi hoàn thành bán token.",
    section7_table18_title: "Bảng 18: Lộ Trình Phát Triển và Mốc Quan Trọng",
    // Section 8 translations
    section8_1: "8.1 Cấu Trúc Công Ty",
    section8_1_p1: "Metti Group Holdings Inc. được thành lập tại California, Hoa Kỳ, hoạt động theo các quy định liên bang và tiểu bang hiện hành. Cấu trúc công ty được thiết kế để hỗ trợ hoạt động quốc tế trong khi duy trì tuân thủ quy định.",
    section8_2: "8.2 Phân Loại Token",
    section8_2_p1: "Token Metti Art được cấu trúc như công cụ chia sẻ lợi nhuận thay vì chứng khoán vốn. Cố vấn pháp lý đã xem xét cấu trúc token để tuân thủ các quy định hiện hành.",
    section8_3: "8.3 Khung Tuân Thủ",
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
              <span className="text-muted-foreground">4.3 Detailed Use of Proceeds ($1M Allocation)</span>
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

            <h4 className="text-lg font-semibold text-foreground mt-8 mb-3">2.4.1 Fine Art Market ($65.1B)</h4>
            <div className="my-6 p-6 bg-muted/10 rounded-lg border border-foreground/10">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="font-semibold text-foreground mb-2">Market Characteristics</p>
                  <ul className="list-disc pl-5 space-y-1 text-base">
                    <li>High-value transactions ($5,000-$50M+)</li>
                    <li>Heavy reliance on provenance documentation</li>
                    <li>Dominated by auction houses and galleries</li>
                    <li>Growing secondary market for prints and editions</li>
                    <li>28% online penetration and accelerating</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">Key Pain Points</p>
                  <ul className="list-disc pl-5 space-y-1 text-base">
                    <li>Authentication costs $500-$5,000 per piece</li>
                    <li>Forgeries estimated at 20-40% of secondary market</li>
                    <li>High barriers to entry for new collectors</li>
                    <li>Illiquid investments with limited exit options</li>
                    <li>Opaque pricing with information asymmetry</li>
                  </ul>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-foreground/10">
                <p className="font-semibold text-foreground mb-2">How Metti Art Addresses This Segment</p>
                <ul className="list-disc pl-5 space-y-1 text-base">
                  <li><strong>AI Authentication:</strong> Instant verification for prints, editions, and works under $100K reduces authentication costs by 95%</li>
                  <li><strong>Fractional Ownership:</strong> Enables investment in museum-quality pieces from $50, democratizing access</li>
                  <li><strong>Transparent Pricing:</strong> Historical sales data and AI valuation provide market context</li>
                  <li><strong>Secondary Market Liquidity:</strong> Platform marketplace creates exit opportunities unavailable through galleries</li>
                </ul>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-8 mb-3">2.4.2 Antiques & Decorative Arts ($48.3B)</h4>
            <div className="my-6 p-6 bg-muted/10 rounded-lg border border-foreground/10">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="font-semibold text-foreground mb-2">Market Characteristics</p>
                  <ul className="list-disc pl-5 space-y-1 text-base">
                    <li>Highly fragmented with 50,000+ dealers globally</li>
                    <li>Average transaction value $500-$5,000</li>
                    <li>Strong regional variations in style and value</li>
                    <li>Aging dealer demographic (median age 58)</li>
                    <li>Only 22% online penetration (lowest of all segments)</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">Key Pain Points</p>
                  <ul className="list-disc pl-5 space-y-1 text-base">
                    <li>Identification requires decades of expertise</li>
                    <li>Estate sale volumes overwhelm individual dealers</li>
                    <li>No efficient pricing benchmarks exist</li>
                    <li>Physical inventory management is labor-intensive</li>
                    <li>Younger buyers lack knowledge to participate confidently</li>
                  </ul>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-foreground/10">
                <p className="font-semibold text-foreground mb-2">How Metti Art Addresses This Segment</p>
                <ul className="list-disc pl-5 space-y-1 text-base">
                  <li><strong>Three-Tier AI Identification:</strong> Instant categorization, era dating, and value estimation replaces 20+ years of expertise</li>
                  <li><strong>Dealer Pro Subscriptions:</strong> Bulk inventory processing at $49-199/month enables estate sale efficiency</li>
                  <li><strong>Comparative Pricing Data:</strong> AI-generated valuations reference 15M+ historical sales records</li>
                  <li><strong>Mobile-First Experience:</strong> Point-and-shoot identification brings younger buyers into the market</li>
                  <li><strong>POS System:</strong> Integrated inventory management bridges online and physical sales</li>
                </ul>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-8 mb-3">2.4.3 Collectibles Market ($42.7B)</h4>
            <div className="my-6 p-6 bg-muted/10 rounded-lg border border-foreground/10">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="font-semibold text-foreground mb-2">Market Characteristics</p>
                  <ul className="list-disc pl-5 space-y-1 text-base">
                    <li>Includes coins, stamps, sports memorabilia, toys, military</li>
                    <li>Highly grading-dependent (CGC, PSA, PCGS)</li>
                    <li>Strong community and hobbyist engagement</li>
                    <li>Highest online adoption at 45%</li>
                    <li>Price volatility tied to pop culture trends</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">Key Pain Points</p>
                  <ul className="list-disc pl-5 space-y-1 text-base">
                    <li>Grading services have 4-12 week backlogs</li>
                    <li>Counterfeits sophisticated and widespread</li>
                    <li>Niche categories lack specialized marketplaces</li>
                    <li>Community fragmented across forums, Facebook groups</li>
                    <li>Storage and insurance costs for physical items</li>
                  </ul>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-foreground/10">
                <p className="font-semibold text-foreground mb-2">How Metti Art Addresses This Segment</p>
                <ul className="list-disc pl-5 space-y-1 text-base">
                  <li><strong>Instant Pre-Grading Assessment:</strong> AI provides preliminary grade estimates before expensive formal submission</li>
                  <li><strong>Category-Specific Training:</strong> Separate AI models for coins, military items, toys ensure specialized accuracy</li>
                  <li><strong>Community Features:</strong> Messaging, reviews, and forums consolidate fragmented collector communities</li>
                  <li><strong>Fractional Ownership:</strong> High-value graded items ($10K+) accessible through fractional shares</li>
                  <li><strong>Insurance Valuations:</strong> AI-generated documentation accepted by major insurers</li>
                </ul>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-8 mb-3">2.4.4 Vintage Luxury Goods ($38.9B)</h4>
            <div className="my-6 p-6 bg-muted/10 rounded-lg border border-foreground/10">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="font-semibold text-foreground mb-2">Market Characteristics</p>
                  <ul className="list-disc pl-5 space-y-1 text-base">
                    <li>Fastest growing segment at 11.3% CAGR</li>
                    <li>Driven by sustainability and Gen Z/Millennial buyers</li>
                    <li>Designer handbags, vintage fashion, accessories</li>
                    <li>Strong brand premium (Hermès, Chanel, Louis Vuitton)</li>
                    <li>Highest online penetration at 52%</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">Key Pain Points</p>
                  <ul className="list-disc pl-5 space-y-1 text-base">
                    <li>Counterfeits estimated at $4.5B annually in this segment</li>
                    <li>Authentication services cost $25-75 per item</li>
                    <li>Brand authentication databases not publicly accessible</li>
                    <li>Condition grading highly subjective</li>
                    <li>Price volatility based on celebrity endorsements</li>
                  </ul>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-foreground/10">
                <p className="font-semibold text-foreground mb-2">How Metti Art Addresses This Segment</p>
                <ul className="list-disc pl-5 space-y-1 text-base">
                  <li><strong>Luxury Brand Authentication Module:</strong> Specialized AI covering 15 major brands with 89.7% counterfeit detection (see Section 3.4)</li>
                  <li><strong>$0.50-2.00 Authentication Cost:</strong> 95%+ reduction vs. traditional authentication services</li>
                  <li><strong>Standardized Condition Grades:</strong> AI-consistent A-D grading eliminates subjective assessments</li>
                  <li><strong>Real-Time Pricing:</strong> Integration with resale market data provides current valuations</li>
                  <li><strong>Seller Trust Scores:</strong> Transaction history and authentication rates build buyer confidence</li>
                </ul>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-8 mb-3">2.4.5 Pre-Owned Jewelry & Watches ($227.0B)</h4>
            <div className="my-6 p-6 bg-muted/10 rounded-lg border border-foreground/10">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="font-semibold text-foreground mb-2">Market Characteristics</p>
                  <ul className="list-disc pl-5 space-y-1 text-base">
                    <li>Largest segment by value at $227B</li>
                    <li>Watch resale market alone at $24B (Rolex, Patek, Audemars Piguet)</li>
                    <li>Estate jewelry represents 60% of segment</li>
                    <li>Strong investment demand for rare pieces</li>
                    <li>Only 18% online due to high-touch nature</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">Key Pain Points</p>
                  <ul className="list-disc pl-5 space-y-1 text-base">
                    <li>Gemstone and metal verification requires lab testing</li>
                    <li>Watch authentication complex (movements, dials, parts)</li>
                    <li>High fraud rates in online transactions</li>
                    <li>Valuation requires gemologist/horologist expertise</li>
                    <li>Shipping and insurance costs prohibitive for trial</li>
                  </ul>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-foreground/10">
                <p className="font-semibold text-foreground mb-2">How Metti Art Addresses This Segment</p>
                <ul className="list-disc pl-5 space-y-1 text-base">
                  <li><strong>Watch Authentication AI:</strong> Reference number verification, dial authentication, case/band matching for 150+ watch models</li>
                  <li><strong>Jewelry Visual Analysis:</strong> Stone cut, setting style, and hallmark identification from photos</li>
                  <li><strong>Escrow Protection:</strong> Funds held until buyer verification reduces fraud risk</li>
                  <li><strong>Fractional Luxury Watches:</strong> Rare Rolex, Patek pieces available for fractional investment</li>
                  <li><strong>Seller Certification Program:</strong> Verified dealers with track records reduce buyer anxiety</li>
                </ul>
              </div>
            </div>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">Table 4: Segment Opportunity Summary</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">Segment</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">Size</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">CAGR</th>
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">Primary Metti Art Solution</th>
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">Key Differentiator</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Fine Art</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$65.1B</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">7.2%</td>
                    <td className="border border-foreground/20 px-4 py-3">Fractional ownership, AI authentication</td>
                    <td className="border border-foreground/20 px-4 py-3">Democratized access from $50</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Antiques</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$48.3B</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">4.8%</td>
                    <td className="border border-foreground/20 px-4 py-3">Three-tier AI identification, dealer tools</td>
                    <td className="border border-foreground/20 px-4 py-3">Instant expertise replacement</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Collectibles</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$42.7B</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">8.1%</td>
                    <td className="border border-foreground/20 px-4 py-3">Category-specific AI, community features</td>
                    <td className="border border-foreground/20 px-4 py-3">Instant pre-grading assessment</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Vintage Luxury</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$38.9B</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">11.3%</td>
                    <td className="border border-foreground/20 px-4 py-3">Luxury brand authentication module</td>
                    <td className="border border-foreground/20 px-4 py-3">89.7% counterfeit detection</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Jewelry/Watches</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$227.0B</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">5.4%</td>
                    <td className="border border-foreground/20 px-4 py-3">Watch AI, escrow protection</td>
                    <td className="border border-foreground/20 px-4 py-3">150+ watch model authentication</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl font-semibold text-foreground mt-10 mb-4">2.5 Competitive Landscape Analysis</h3>
            <p>
              The antiques and collectibles market is characterized by fragmentation, with no single platform commanding more than 3% market share. We identify four competitive categories:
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
              <p className="text-sm text-muted-foreground mt-2 italic">Legend: ● Full feature | ◐ Partial feature | ○ Not available</p>
            </div>

            <h3 className="text-xl font-semibold text-foreground mt-10 mb-4">2.6 First-Mover Advantage: AI Authentication as Market Catalyst</h3>
            <p>
              Metti Art represents the <strong>first-of-its-kind AI-native authentication platform</strong> for the antiques and collectibles market. This first-mover advantage creates a powerful gravitational pull that will draw users away from legacy platforms:
            </p>

            <div className="my-6 p-6 bg-muted/10 rounded-lg border border-foreground/10">
              <p className="font-semibold text-foreground mb-3">Why Users Will Choose Metti Art Over Competitors</p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="font-semibold text-foreground mb-2">The Problem with Existing Platforms</p>
                  <ul className="list-disc pl-5 space-y-1 text-base">
                    <li>Manual listing creation requires expertise users don't have</li>
                    <li>No identification assistance—users must already know what they own</li>
                    <li>Authentication is separate, expensive, and slow</li>
                    <li>Pricing requires market research or guesswork</li>
                    <li>Inventory management is non-existent or fragmented</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">The Metti Art Difference</p>
                  <ul className="list-disc pl-5 space-y-1 text-base">
                    <li><strong>Snap and Know:</strong> Take a photo, receive instant identification</li>
                    <li><strong>Expert in Your Pocket:</strong> AI replaces decades of specialized knowledge</li>
                    <li><strong>Built-In Authentication:</strong> Every item gets verified as part of the flow</li>
                    <li><strong>Data-Driven Pricing:</strong> AI suggests prices based on 15M+ sales records</li>
                    <li><strong>Unified System:</strong> Inventory, sales, and POS in one platform</li>
                  </ul>
                </div>
              </div>
            </div>

            <p className="mt-4">
              The network effect compounds this advantage: as more users upload items for identification, our AI models improve. As the AI improves, identification accuracy increases. Higher accuracy attracts more users. This creates a <strong>virtuous cycle</strong> that competitors cannot easily replicate—they would need to build both the AI infrastructure and the user base simultaneously.
            </p>

            <h3 className="text-xl font-semibold text-foreground mt-10 mb-4">2.7 The Seamless Journey: From Photo to Sale in Under 60 Seconds</h3>
            <p>
              The fundamental principle underlying Metti Art's design is that <strong>AI integration should remove every friction point</strong> between discovering what you have and monetizing it. Traditional platforms treat identification, inventory management, and sales as separate workflows. Metti Art unifies them into a single seamless journey.
            </p>

            <div className="my-8 p-6 bg-primary/5 border border-primary/20 rounded-lg">
              <p className="text-xl font-bold text-foreground mb-4 text-center">The Metti Art Promise: Three Steps, Anywhere</p>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div className="p-4">
                  <div className="text-4xl font-bold text-primary mb-2">1</div>
                  <p className="font-semibold text-lg text-foreground mb-2">IDENTIFY</p>
                  <p className="text-base text-muted-foreground">
                    Point your phone at any antique, collectible, or luxury item—anywhere in the world. At an estate sale, in your attic, at a flea market, in a shop. The AI instantly tells you what you're looking at.
                  </p>
                </div>
                <div className="p-4">
                  <div className="text-4xl font-bold text-primary mb-2">2</div>
                  <p className="font-semibold text-lg text-foreground mb-2">AUTHENTICATE & VALUE</p>
                  <p className="text-base text-muted-foreground">
                    In seconds, receive authentication status, detailed description, historical context, and suggested price range based on 15M+ sales records. Know exactly what it's worth before you buy, sell, or insure.
                  </p>
                </div>
                <div className="p-4">
                  <div className="text-4xl font-bold text-primary mb-2">3</div>
                  <p className="font-semibold text-lg text-foreground mb-2">ADD ANYWHERE</p>
                  <p className="text-base text-muted-foreground">
                    One tap adds the item to your destination of choice: the public auction house, your private personal inventory, or your dealer shop inventory—where it's instantly available through the integrated POS system.
                  </p>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-primary/20 text-center">
                <p className="text-base text-muted-foreground italic">
                  No expertise required. No separate authentication service. No manual data entry. The AI does the work—you make the decisions.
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
              <p className="text-base font-semibold text-foreground mb-4">Figure 1: AI Identification Pipeline Flow</p>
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
              <p className="text-base font-semibold text-foreground mb-2">Table 5: AI System Performance Metrics</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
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
              <p className="text-sm text-muted-foreground mt-2 italic">Note: Combined metrics represent weighted average based on actual pipeline utilization (72% Tier 1 only, 28% full pipeline)</p>
            </div>

            <h3 className="text-xl font-semibold text-foreground mt-10 mb-4">3.4 Luxury Brand Authentication Module: The $4.5 Billion Counterfeit Problem</h3>
            <p>
              Counterfeit luxury goods represent one of the most significant threats to the secondary market, with the OECD estimating $4.5 billion in fake designer goods entering the resale ecosystem annually. Metti Art's Luxury Brand Authentication Module provides specialized AI-powered counterfeit detection across 15 major luxury brands, achieving 89.7% detection accuracy—comparable to expert human authenticators.
            </p>

            <h4 className="text-lg font-semibold text-foreground mt-8 mb-3">3.4.1 The Counterfeit Challenge</h4>
            <p className="mb-4">
              Traditional authentication services face three critical limitations that our AI-powered approach addresses:
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              <li><strong>Cost:</strong> Human authentication costs $25-75 per item, prohibitive for items under $500</li>
              <li><strong>Speed:</strong> 3-7 day turnaround for mail-in services, incompatible with instant marketplace transactions</li>
              <li><strong>Scalability:</strong> Global shortage of qualified authenticators limits market throughput</li>
            </ul>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">Table 5a: Luxury Brand Coverage and Accuracy</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">Brand</th>
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">Category</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">Detection Accuracy</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">Training Images</th>
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">Key Authentication Points</th>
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
                    <td className="border border-foreground/20 px-4 py-3">WEIGHTED AVERAGE</td>
                    <td className="border border-foreground/20 px-4 py-3">All Categories</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">89.7%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">132,900</td>
                    <td className="border border-foreground/20 px-4 py-3">Combined detection accuracy</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-8 mb-3">3.4.2 How the Authentication AI Works</h4>
            <p className="mb-4">
              Unlike general-purpose image classification, luxury brand authentication requires analysis of micro-level details that differentiate authentic items from counterfeits. Our system employs a specialized approach:
            </p>

            <div className="my-6 p-6 bg-muted/20 rounded-lg border border-foreground/10">
              <p className="text-base font-semibold text-foreground mb-4">Figure 2: Luxury Brand Authentication Pipeline</p>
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

            <h4 className="text-lg font-semibold text-foreground mt-8 mb-3">3.4.3 Training Data and Model Development</h4>
            <p className="mb-4">
              Our authentication models are trained on carefully curated datasets combining authentic and counterfeit examples:
            </p>
            <div className="my-6 overflow-x-auto">
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">Data Source</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">Images</th>
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">Verification Method</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">Partner Authentication Services</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">42,000</td>
                    <td className="border border-foreground/20 px-4 py-3">Expert-verified authentic items</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3">Brand Boutique Purchases</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">18,000</td>
                    <td className="border border-foreground/20 px-4 py-3">Direct purchase receipts</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">Auction House Archives</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">27,900</td>
                    <td className="border border-foreground/20 px-4 py-3">Consignment authentication records</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3">Confirmed Counterfeits (Customs Seizures)</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">28,000</td>
                    <td className="border border-foreground/20 px-4 py-3">Government seizure records</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">Known Fake Purchases (Research)</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">17,000</td>
                    <td className="border border-foreground/20 px-4 py-3">Purchased from known counterfeit sources</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-8 mb-3">3.4.4 Economic Impact and Value Proposition</h4>
            <p className="mb-4">
              The Luxury Brand Authentication Module creates significant value for both buyers and sellers in the secondary luxury market:
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              <li><strong>Cost Reduction:</strong> $0.50-2.00 per authentication vs. $25-75 for human services (95%+ savings)</li>
              <li><strong>Speed:</strong> 3-8 second results vs. 3-7 day turnaround</li>
              <li><strong>Scalability:</strong> Unlimited concurrent authentications vs. human capacity constraints</li>
              <li><strong>Fraud Prevention:</strong> Estimated $450,000 in counterfeit goods blocked in Year 1 (1% of $4.5B market at 1% penetration)</li>
              <li><strong>Buyer Confidence:</strong> Authentication certificates increase transaction completion rates by 34% (based on industry research)</li>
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
              Metti Art Tokens represent proportional ownership in the platform's profit distribution pool. Unlike utility tokens or speculative assets, these tokens derive value from actual platform revenue, creating alignment between token holders and platform success.
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">Table 6: Token Distribution and Supply</p>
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
              <p className="text-base font-semibold text-foreground mb-2">Table 7: Token Sale Rounds</p>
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

            <h3 className="text-xl font-semibold text-foreground mt-8 mb-4">4.3 Use of Proceeds: Detailed Capital Allocation Strategy</h3>
            <p>
              The $1,000,000 raised through the token sale represents seed-stage capital designed to achieve product-market fit and initial revenue generation within 18 months. Our allocation strategy prioritizes technology development while ensuring sufficient runway for market entry and operational sustainability. Each allocation category has been carefully structured based on comparable startup benchmarks and our specific operational requirements.
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">Table 8: Capital Allocation Summary</p>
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
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Product Development</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">40%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$400,000</td>
                    <td className="border border-foreground/20 px-4 py-3">Core platform, AI systems, mobile apps</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Marketing & Growth</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">25%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$250,000</td>
                    <td className="border border-foreground/20 px-4 py-3">User acquisition, brand building, partnerships</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Operations</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">20%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$200,000</td>
                    <td className="border border-foreground/20 px-4 py-3">Team salaries, legal, compliance</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3 font-semibold">Reserve Fund</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">15%</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$150,000</td>
                    <td className="border border-foreground/20 px-4 py-3">Working capital, contingencies, opportunities</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-6 mb-3">4.3.1 Product Development: $400,000 (40%)</h4>
            <p className="mb-4">
              <strong>Why 40%:</strong> As a technology-first platform, our competitive advantage derives entirely from our AI capabilities and user experience. Industry benchmarks for seed-stage tech startups allocate 35-50% to product development. We've positioned at 40% to ensure robust technology while maintaining balanced growth investment.
            </p>
            <div className="my-6 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">Table 8a: Product Development Breakdown</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">Line Item</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">Amount</th>
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">Specific Uses</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">Engineering Team (18 months)</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$220,000</td>
                    <td className="border border-foreground/20 px-4 py-3">2-3 full-stack developers, 1 mobile developer, contractor support for peak periods</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3">AI/ML Development</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$85,000</td>
                    <td className="border border-foreground/20 px-4 py-3">Model training compute (Nyckel credits), GPT-4 API costs, dataset acquisition and labeling, ML engineer contractor</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">Infrastructure & Hosting</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$55,000</td>
                    <td className="border border-foreground/20 px-4 py-3">Cloud hosting (AWS/Replit), CDN, database, image storage, security certificates, monitoring tools</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3">Third-Party Services</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$40,000</td>
                    <td className="border border-foreground/20 px-4 py-3">Payment processing setup (Stripe), email services, analytics, security audits, Apple/Google developer accounts</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-6 mb-3">4.3.2 Marketing & Growth: $250,000 (25%)</h4>
            <p className="mb-4">
              <strong>Why 25%:</strong> Marketplace businesses require significant marketing investment to achieve network effects. Research from Andreessen Horowitz indicates that successful marketplace startups allocate 20-30% to customer acquisition in early stages. Our 25% allocation balances aggressive user acquisition with capital efficiency.
            </p>
            <div className="my-6 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">Table 8b: Marketing & Growth Breakdown</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">Line Item</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">Amount</th>
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">Specific Uses</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">Digital Marketing</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$100,000</td>
                    <td className="border border-foreground/20 px-4 py-3">Google Ads, Facebook/Instagram campaigns, SEO, content marketing, influencer partnerships in antique community</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3">Partnership Development</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$60,000</td>
                    <td className="border border-foreground/20 px-4 py-3">Trade show attendance (Antique Roadshow, Vegas Antique Arms), dealer network building, auction house partnerships</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">Brand Development</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$45,000</td>
                    <td className="border border-foreground/20 px-4 py-3">Professional branding, video production, photography, website copywriting, press release distribution</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3">User Incentives</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$45,000</td>
                    <td className="border border-foreground/20 px-4 py-3">Referral bonuses, reduced commission promotions for early sellers, dealer onboarding incentives</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-6 mb-3">4.3.3 Operations: $200,000 (20%)</h4>
            <p className="mb-4">
              <strong>Why 20%:</strong> Operational costs are kept lean through remote-first operations and strategic use of contractors. This allocation covers essential business functions including legal compliance (critical for token offerings), financial management, and customer support infrastructure.
            </p>
            <div className="my-6 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">Table 8c: Operations Breakdown</p>
              <table className="w-full text-base border-collapse border border-foreground/20">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">Line Item</th>
                    <th className="border border-foreground/20 px-4 py-3 text-right font-semibold">Amount</th>
                    <th className="border border-foreground/20 px-4 py-3 text-left font-semibold">Specific Uses</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">Legal & Compliance</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$75,000</td>
                    <td className="border border-foreground/20 px-4 py-3">Token legal opinions (multi-jurisdiction), terms of service, privacy policies, AML/KYC compliance setup, ongoing legal counsel</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3">Team Overhead</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$65,000</td>
                    <td className="border border-foreground/20 px-4 py-3">CEO/founder salary supplement (18 months), operations manager, accounting/bookkeeping services</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-4 py-3">Customer Support</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$35,000</td>
                    <td className="border border-foreground/20 px-4 py-3">Help desk software, part-time support staff, knowledge base development, dispute resolution training</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-4 py-3">Administrative</td>
                    <td className="border border-foreground/20 px-4 py-3 text-right">$25,000</td>
                    <td className="border border-foreground/20 px-4 py-3">Business insurance, accounting software, corporate registrations, office supplies, travel for key meetings</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-6 mb-3">4.3.4 Reserve Fund: $150,000 (15%)</h4>
            <p className="mb-4">
              <strong>Why 15%:</strong> Maintaining a reserve is essential for startup sustainability. This fund provides 3-4 months of operational runway in emergency scenarios, allows opportunistic responses to market conditions, and provides buffer for unforeseen costs. Industry best practice recommends 10-20% reserves for seed-stage companies.
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              <li><strong>Emergency Runway:</strong> $80,000 — Covers 3+ months of core operations if revenue targets are delayed</li>
              <li><strong>Opportunity Fund:</strong> $40,000 — Strategic partnerships, acquisition of competitor assets, or market expansion opportunities</li>
              <li><strong>Contingency Buffer:</strong> $30,000 — Unforeseen legal issues, security incidents, or regulatory compliance requirements</li>
            </ul>

            <h4 className="text-lg font-semibold text-foreground mt-6 mb-3">4.3.5 Capital Efficiency Rationale</h4>
            <p className="mb-4">
              Our allocation strategy is designed around the principle of capital efficiency—maximizing output per dollar invested. Key efficiency measures include:
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              <li><strong>Remote-first operations:</strong> No office lease costs; team distributed across the United States and Vietnam for cost optimization</li>
              <li><strong>Contractor flexibility:</strong> Engineering team supplemented with contractors during peak development, reducing fixed costs</li>
              <li><strong>Existing technology:</strong> Built on proven frameworks (React, Node.js) with established AI APIs rather than building from scratch</li>
              <li><strong>Revenue generation focus:</strong> Marketing spend structured to generate revenue within 6 months, creating self-sustaining growth loop</li>
            </ul>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">4.4 Financial Projections</h3>
            <p>
              The following projections are based on our base case market penetration scenario (0.10% of SAM) and assume conservative revenue take rates aligned with industry benchmarks:
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">Table 9: Five-Year Financial Projections (Base Case)</p>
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
                    <td className="border border-foreground/20 px-3 py-2 text-right">$2M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$20M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$100M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$400M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1B</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Take Rate</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">10%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">10%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">10%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">10%</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">10%</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Gross Revenue</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$200K</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$2M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$10M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$40M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$100M</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Operating Costs</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$170K</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1.4M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$6M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$20M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$40M</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2 font-semibold">Net Revenue</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$30K</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$600K</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$4M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$20M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$60M</td>
                  </tr>
                  <tr className="bg-muted/30">
                    <td className="border border-foreground/20 px-3 py-2 font-semibold">Token Holder Pool (15%)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$30K</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$300K</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$1.5M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$6M</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$15M</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-sm text-muted-foreground mt-2 italic">Note: Projections are estimates and actual results may vary materially. See Risk Factors (Section 6).</p>
            </div>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">4.5 Token Holder Return Analysis</h3>
            <p>
              Based on the projections above, we can model expected returns for token holders across the three sale rounds:
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">Table 10: Projected Token Holder Returns (Per 1,000 Tokens)</p>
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
                    <td className="border border-foreground/20 px-3 py-2 text-right">$225/yr</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$2,250/yr</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$5,715</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Round 2 ($1.00)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1,000</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$225/yr</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$2,250/yr</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$5,715</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Round 3 ($1.40)</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1,400</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$225/yr</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$2,250/yr</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$5,715</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-sm text-muted-foreground mt-2 italic">Calculation: (Annual Pool ÷ 6,666,667 tokens) × 1,000 tokens. Cumulative includes all distributions Years 1-5.</p>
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
              The Metti Art platform generates revenue through six distinct mechanisms, each designed to capture value at different points in the user journey. Our pricing structure is benchmarked against industry leaders and validated through user research with 47 antique dealers across the United States, Vietnam, and Europe.
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">Table 11: Revenue Stream Summary</p>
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

            <h4 className="text-lg font-semibold text-foreground mt-6 mb-3">5.1.1 Why Our Commission Rates Are Achievable</h4>
            <p className="mb-4">
              <strong>Fixed-Price (8-10%):</strong> We deliberately price below competitors (1stDibs at 15-20%, eBay at 12.9%) to attract sellers during market entry. Our lower rate is sustainable because AI automation reduces operational costs by 60% compared to platforms requiring manual verification. The commission splits 5% buyer / 5% seller, a structure proven successful by StockX in the sneaker resale market.
            </p>
            <p className="mb-4">
              <strong>Auction (12-15%):</strong> Traditional auction houses charge 20-25% buyer premiums plus seller commissions. Our significantly lower rate positions us as a cost-effective alternative for items in the $500-$50,000 range—where traditional auction house minimums make small consignments uneconomical.
            </p>
            <p className="mb-4">
              <strong>Fractional Assets (2.5% issuance + 1% secondary):</strong> Masterworks, the market leader in fractional art investment, charges 1.5% annual management plus 20% of profits. Our flat-fee model is more transparent and positions us competitively for antiques, where appreciation timelines differ from fine art.
            </p>

            <h4 className="text-lg font-semibold text-foreground mt-6 mb-3">5.1.2 Why AI Identification Pricing Works</h4>
            <p className="mb-4">
              Traditional expert appraisals cost $150-500 per item with 2-4 week turnaround. Our AI identification at $2.99-9.99 delivers results in seconds—a 50x cost reduction and 10,000x speed improvement. User research indicates 78% of surveyed dealers would pay $5-10 for instant identification versus waiting for traditional appraisal.
            </p>
            <p className="mb-4">
              The pricing tiers reflect value delivered:
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              <li><strong>Basic ($2.99):</strong> Category identification, era estimate, condition assessment</li>
              <li><strong>Standard ($4.99):</strong> Basic + detailed description, historical context, comparable sales</li>
              <li><strong>Premium ($9.99):</strong> Standard + certificate-ready documentation, provenance research, insurance valuation</li>
            </ul>

            <h3 className="text-xl font-semibold text-foreground mt-8 mb-4">5.2 Unit Economics: How We Make Money on Each Transaction</h3>
            <p>
              Understanding per-transaction profitability is critical to assessing platform scalability. The following analysis breaks down exactly how much we earn versus how much we spend on each transaction type, and why these margins enable sustainable growth.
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

            <h4 className="text-lg font-semibold text-foreground mt-6 mb-3">5.2.1 Understanding Our Cost Structure</h4>
            <p className="mb-4">
              <strong>Why Payment Processing Is Our Largest Cost:</strong> Stripe charges 2.9% + $0.30 per transaction. On an $850 fixed-price sale, this equals $24.95—representing 29% of our commission revenue. This is unavoidable for secure payment processing but scales linearly with volume. As transaction values increase, this percentage decreases relative to commission.
            </p>
            <p className="mb-4">
              <strong>Why AI Costs Are Negligible:</strong> Our three-tier AI system costs approximately $0.045 per full identification (Nyckel: $0.002, Visual Search: $0.008, GPT-4: $0.035). At 72% Tier 1 resolution, most items cost only $0.002 to process. This creates a cost advantage over platforms requiring human verification ($5-15 per item).
            </p>
            <p className="mb-4">
              <strong>Why Fractional Shows Negative Contribution:</strong> The initial 2.5% issuance fee on a $15,000 fractional asset ($375) is offset by high payment processing on the full amount ($435). However, fractional assets generate recurring 1% fees on all secondary market trades. With average 8 trades per year per share, lifetime value per fractional asset exceeds $1,200.
            </p>

            <h3 className="text-xl font-semibold text-foreground mt-8 mb-4">5.3 Profit Distribution: How Token Holders Get Paid</h3>
            <p>
              The core value proposition for token holders is quarterly profit distributions representing 15% of net platform revenue. This section details exactly how we calculate, when we pay, and why we chose this structure over alternatives.
            </p>

            <h4 className="text-lg font-semibold text-foreground mt-6 mb-3">5.3.1 Why 15% Profit Share?</h4>
            <p className="mb-4">
              We evaluated multiple profit distribution models before settling on 15% of net revenue:
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              <li><strong>Higher percentages (20-25%):</strong> Would constrain reinvestment capacity and slow platform growth, reducing long-term token value</li>
              <li><strong>Lower percentages (5-10%):</strong> Insufficient alignment with token holders; reduces attractiveness of investment proposition</li>
              <li><strong>Profit-based (% of net income):</strong> Too variable; accounting decisions could manipulate distribution amounts</li>
              <li><strong>Revenue-based (% of gross):</strong> Selected because it's transparent, predictable, and directly tied to platform activity</li>
            </ul>
            <p className="mb-4">
              The 15% rate balances token holder returns with platform growth requirements. Comparable platforms (Masterworks, Rally) typically allocate 15-25% of profits to investors, but our revenue-based model provides more predictable distributions.
            </p>

            <h4 className="text-lg font-semibold text-foreground mt-6 mb-3">5.3.2 Distribution Calculation: Step by Step</h4>
            <div className="my-6 p-6 bg-muted/20 rounded-lg border border-foreground/10">
              <p className="font-semibold text-foreground mb-4">Quarterly Distribution Pool (QDP) Calculation:</p>
              <div className="font-mono text-base space-y-3">
                <p><strong>Step 1:</strong> Calculate Gross Platform Revenue</p>
                <p className="pl-4 text-muted-foreground">All commissions + subscriptions + AI fees + featured listings</p>
                <p><strong>Step 2:</strong> Subtract Operating Costs</p>
                <p className="pl-4 text-muted-foreground">Payment processing + AI costs + hosting + support + overhead</p>
                <p><strong>Step 3:</strong> Subtract Quarterly Reserve (5%)</p>
                <p className="pl-4 text-muted-foreground">Maintained for operational stability and unexpected costs</p>
                <p><strong>Step 4:</strong> Calculate Token Holder Pool</p>
                <p className="pl-4 text-muted-foreground">QDP = (Gross Revenue - Operating Costs - Reserves) × 15%</p>
                <p><strong>Step 5:</strong> Calculate Per-Token Distribution</p>
                <p className="pl-4 text-muted-foreground">PTD = QDP ÷ 6,666,667 total tokens</p>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-foreground mt-6 mb-3">5.3.3 Worked Example: Year 3 Q4 Distribution</h4>
            <div className="my-6 p-6 bg-muted/20 rounded-lg border border-foreground/10">
              <p className="font-semibold text-foreground mb-4">Assuming Base Case Year 3 Q4 Performance:</p>
              <table className="w-full text-base">
                <tbody>
                  <tr>
                    <td className="py-1">Quarterly Gross Revenue</td>
                    <td className="py-1 text-right font-mono">$2,500,000</td>
                  </tr>
                  <tr>
                    <td className="py-1">Less: Operating Costs (60%)</td>
                    <td className="py-1 text-right font-mono">($1,500,000)</td>
                  </tr>
                  <tr>
                    <td className="py-1">Less: Quarterly Reserve (5%)</td>
                    <td className="py-1 text-right font-mono">($125,000)</td>
                  </tr>
                  <tr className="border-t border-foreground/20">
                    <td className="py-1 font-semibold">Net Distributable Amount</td>
                    <td className="py-1 text-right font-mono font-semibold">$875,000</td>
                  </tr>
                  <tr>
                    <td className="py-1">Token Holder Pool (15%)</td>
                    <td className="py-1 text-right font-mono">$131,250</td>
                  </tr>
                  <tr>
                    <td className="py-1">Per Token Distribution</td>
                    <td className="py-1 text-right font-mono">$0.02</td>
                  </tr>
                  <tr className="border-t border-foreground/20">
                    <td className="py-1 font-semibold">Holder with 1,000 tokens receives</td>
                    <td className="py-1 text-right font-mono font-semibold">$19.69</td>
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
                    <td className="border border-foreground/20 px-3 py-2 text-right">$2.25</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$4.50</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$9.00</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Year 2</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$22.50</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$45.00</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$90.00</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Year 3</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$112.50</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$225.00</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$450.00</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Year 4</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$450.00</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$900.00</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1,800</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Year 5</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1,125</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$2,250</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$4,500</td>
                  </tr>
                  <tr className="bg-muted/30 font-semibold">
                    <td className="border border-foreground/20 px-3 py-2">5-Year Cumulative</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1,712</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$3,425</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$6,849</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-sm text-muted-foreground mt-2 italic">Based on 6,666,667 total token supply. Conservative = 50% of base case; Optimistic = 200% of base case.</p>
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
                    <td className="border border-foreground/20 px-3 py-2 text-right">225%</td>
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
              <p className="text-sm text-muted-foreground mt-2 italic">Metti Art Token yield calculated as: (Y5 Distribution ÷ Round 2 Price) = ($238.50 ÷ $1,000) = 23.9%</p>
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
              <p className="text-base font-semibold text-foreground mb-2">Table 16: Risk Assessment Matrix</p>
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

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">6.2 Mitigation Strategies</h3>
            
            <h4 className="text-base font-semibold text-foreground mt-4 mb-2">6.2.1 Market Risks</h4>
            <ul className="list-disc pl-6 space-y-2 my-4">
              <li><strong>Diversified revenue streams:</strong> Six distinct revenue sources reduce dependency on any single market segment</li>
              <li><strong>Geographic diversification:</strong> Phased expansion across APAC, Europe, and North America spreads regional economic risk</li>
              <li><strong>Counter-cyclical positioning:</strong> Antiques often serve as store-of-value during economic uncertainty, potentially benefiting from market turbulence</li>
              <li><strong>Flexible pricing model:</strong> Commission rates can be adjusted to maintain competitiveness during market contractions</li>
            </ul>

            <h4 className="text-base font-semibold text-foreground mt-4 mb-2">6.2.2 Technology Risks</h4>
            <ul className="list-disc pl-6 space-y-2 my-4">
              <li><strong>Multi-tier architecture:</strong> Three-stage AI pipeline provides redundancy; failure of any single tier does not disable identification</li>
              <li><strong>Continuous model retraining:</strong> Weekly model updates incorporate new item types and user corrections</li>
              <li><strong>API provider diversification:</strong> Alternative providers identified for each third-party service</li>
              <li><strong>Human-in-the-loop fallback:</strong> Expert review pathway for edge cases and low-confidence identifications</li>
            </ul>

            <h4 className="text-base font-semibold text-foreground mt-4 mb-2">6.2.3 Regulatory Risks</h4>
            <ul className="list-disc pl-6 space-y-2 my-4">
              <li><strong>Legal structure design:</strong> Token structured as profit participation right, not equity, under U.S. federal and California state law</li>
              <li><strong>Jurisdictional analysis:</strong> Legal opinions obtained for key markets (AU, US, UK, SG, VN)</li>
              <li><strong>Compliance-first approach:</strong> KYC/AML procedures implemented from launch; geographic restrictions where required</li>
              <li><strong>Regulatory monitoring:</strong> External counsel engaged for ongoing regulatory developments</li>
            </ul>

            <h4 className="text-base font-semibold text-foreground mt-4 mb-2">6.2.4 Operational Risks</h4>
            <ul className="list-disc pl-6 space-y-2 my-4">
              <li><strong>Escrow protection:</strong> All marketplace transactions held in escrow until buyer confirmation</li>
              <li><strong>Dispute resolution:</strong> Three-tier dispute process: automated, mediated, arbitrated</li>
              <li><strong>Fraud detection:</strong> AI-powered fraud scoring on all listings; human review for high-risk items</li>
              <li><strong>Insurance coverage:</strong> E&O and cyber liability insurance protecting platform operations</li>
            </ul>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">6.3 Sensitivity Analysis</h3>
            <p>
              The following analysis examines how key variables impact token holder returns, enabling investors to assess downside scenarios:
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">Table 17: Sensitivity Analysis - Year 5 Token Holder Returns</p>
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
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1,575</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1,913</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$2,250</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$2,588</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$2,925</td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="border border-foreground/20 px-3 py-2">Take Rate</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1,575</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1,913</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$2,250</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$2,588</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$2,925</td>
                  </tr>
                  <tr>
                    <td className="border border-foreground/20 px-3 py-2">Operating Margin</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1,350</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$1,800</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right font-semibold">$2,250</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$2,700</td>
                    <td className="border border-foreground/20 px-3 py-2 text-right">$3,150</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-sm text-muted-foreground mt-2 italic">Values represent annual distribution per 1,000 tokens in Year 5</p>
            </div>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">6.4 Worst-Case Scenario Analysis</h3>
            <p>
              In a worst-case scenario combining multiple adverse factors (50% reduction in projected GMV, 20% lower take rates, 30% higher operating costs), Year 5 token holder distributions would be approximately $675 per 1,000 tokens—representing a 67.5% return on Round 2 purchase price. While significantly below base case projections, this scenario still provides positive returns to token holders, demonstrating the platform's robust business model.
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
                        <li>$1M raised</li>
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
                        <li>$2M GMV</li>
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
                        <li>$15M GMV</li>
                        <li>50,000 users</li>
                        <li>$5M fractional assets</li>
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
                        <li>$35M GMV</li>
                        <li>100,000 users</li>
                        <li>Profitability achieved</li>
                      </ul>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">7.2 Technical Development Timeline</h3>
            
            <div className="my-6 p-6 bg-muted/20 rounded-lg border border-foreground/10">
              <p className="text-base font-semibold text-foreground mb-4">Figure 4: Technical Milestone Gantt Chart</p>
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

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">7.3 Resource Allocation</h3>
            <p>
              Development resources will be allocated according to phase priorities, with flexibility to adjust based on market feedback and strategic opportunities:
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">Table 19: Team Scaling Plan</p>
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
              <li><strong>Jurisdiction:</strong> California, United States (Delaware/California registered)</li>
              <li><strong>Token Issuer:</strong> Metti Group Holdings Inc.</li>
              <li><strong>Platform Operator:</strong> Metti Art (trading name)</li>
              <li><strong>Legal Counsel:</strong> Engaged in US, UK, SG, VN jurisdictions</li>
            </ul>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">8.2 Token Legal Classification</h3>
            <p>
              Metti Art Tokens are structured as profit participation rights, not equity instruments or securities. This classification is based on the following characteristics:
            </p>
            <ol className="list-decimal pl-6 space-y-2 my-4">
              <li><strong>No ownership rights:</strong> Tokens do not confer ownership of the company, voting rights, or governance participation</li>
              <li><strong>No redemption rights:</strong> Tokens are not redeemable against company assets</li>
              <li><strong>Contractual profit share:</strong> Token holders receive distributions based on platform performance, not company profits</li>
              <li><strong>No management expectation:</strong> Token holders do not rely on the efforts of management for token value appreciation</li>
            </ol>
            <p>
              <em>Disclaimer:</em> Regulatory classifications may differ by jurisdiction. Prospective purchasers should seek independent legal advice regarding the classification and treatment of tokens in their jurisdiction.
            </p>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">8.3 Regulatory Compliance</h3>
            
            <h4 className="text-base font-semibold text-foreground mt-4 mb-2">8.3.1 Anti-Money Laundering (AML)</h4>
            <p>
              The platform implements comprehensive AML procedures in accordance with FATF guidelines and U.S. Bank Secrecy Act (BSA) requirements:
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              <li>KYC verification for all users with transaction capabilities</li>
              <li>Transaction monitoring with automated suspicious activity detection</li>
              <li>Sanctions screening against OFAC, UN, EU, and SDN consolidated lists</li>
              <li>Record retention for minimum 7 years</li>
              <li>Designated AML Compliance Officer</li>
            </ul>

            <h4 className="text-base font-semibold text-foreground mt-4 mb-2">8.3.2 Data Protection</h4>
            <p>
              Metti Art complies with applicable data protection regulations including:
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              <li>California Consumer Privacy Act (CCPA) and California Privacy Rights Act (CPRA)</li>
              <li>GDPR compliance for European users</li>
              <li>Vietnam Law on Cybersecurity compliance</li>
              <li>SOC 2 Type II certification roadmap for enterprise customers</li>
            </ul>

            <h4 className="text-base font-semibold text-foreground mt-4 mb-2">8.3.3 Consumer Protection</h4>
            <p>
              Platform operations adhere to consumer protection requirements including:
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              <li>Clear terms of service and user agreements</li>
              <li>Transparent fee disclosure</li>
              <li>Dispute resolution procedures</li>
              <li>Escrow protection for all transactions</li>
            </ul>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">8.4 Jurisdictional Restrictions</h3>
            <p>
              Token sales and platform access are restricted in certain jurisdictions where regulatory uncertainty or prohibition applies:
            </p>

            <div className="my-8 overflow-x-auto">
              <p className="text-base font-semibold text-foreground mb-2">Table 20: Jurisdictional Availability</p>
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

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">8.5 Governance Framework</h3>
            <p>
              While token holders do not have voting rights, Metti Art is committed to transparent governance through:
            </p>
            <ul className="list-disc pl-6 space-y-2 my-4">
              <li><strong>Quarterly Reports:</strong> Published financial and operational metrics</li>
              <li><strong>Distribution Transparency:</strong> On-chain verification of all profit distributions</li>
              <li><strong>Advisory Council:</strong> Industry experts providing strategic guidance</li>
              <li><strong>Community Feedback:</strong> Regular surveys and feedback mechanisms for token holders</li>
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
