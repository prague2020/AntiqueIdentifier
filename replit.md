# Metti Group Digital Platforms

## Overview

A dual-platform ecosystem comprising:

**Metti Art**: An AI-powered antique marketplace for buying, selling, and inventory management. It features a three-tier AI identification system (Nyckel AI, Google Lens, GPT-4) for automatic identification, description, and price estimation of antiques. Users can manage personal inventory and list items for sale via fixed-price or auction, with integrated Stripe payments and automatic commission handling.

**Metti Group Holdings**: A corporate gateway for a multinational technology corporation, providing access to an internal ONFA (Omnichain NFT Fractional Assets) secondary marketplace where users can list and trade NFTs they own. It emphasizes sustainable development, strategic innovation, and global connection.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

The frontend is built with React and TypeScript using Vite, leveraging shadcn/ui components (New York style) based on Radix UI, adhering to Material Design principles. Styling uses Tailwind CSS with custom design tokens, supporting light/dark modes and an "antique blue" primary color. State management utilizes TanStack Query for server state and local component state, with custom hooks. Wouter handles client-side routing with authentication protection. Form handling is managed by React Hook Form with Zod validation.

### Backend Architecture

The backend uses Express.js on Node.js with TypeScript, providing a RESTful API. It includes Replit Auth integration, an `EnhancedSearchService` for orchestrating the three-tier AI identification pipeline (Nyckel, Google Lens, GPT-4), and data import functionalities. Request processing involves Express middleware, Multer for image uploads (10MB limit), and session-based authentication via Passport.js and Replit OpenID Connect. Centralized error handling standardizes API responses.

### Data Storage

PostgreSQL, accessed via Neon's serverless driver, is used with Drizzle ORM for a schema-first approach. The schema includes tables for users, sessions, antiques, pricing history, search history, user inventory, listings (fixed-price, auction), bids, transactions (with commission tracking), messages, admin settings, and POS sales. Drizzle relations define entity connections, and Zod schemas are generated from Drizzle for runtime validation.

### System Design Choices

The core system design revolves around the three-tier AI identification system for robust antique data enrichment. Users can manage identified items in a personal inventory and convert them into marketplace listings.

**Marketplace Features:**
- **Fixed-Price Listings**: Buy Now functionality with configurable platform commissions.
- **Auction Listings**: Real-time bidding, countdown timers, configurable commissions, and optional reserve fees. Features a classical auction catalog view with detailed descriptions and filtering options.
- **Fractional Asset Marketplace**: Investment platform for shared ownership of high-value items, supporting both cash-based (e.g., museum-quality antiques) and NFT-based assets (e.g., real estate, art using OFT standard). Includes configurable package sizes, holder perks, and a dedicated secondary market for peer-to-peer share trading via a portfolio management system.
- **ONFA Exchange (Blockchain NFT Marketplace)**: NFT marketplace integrated with the ONFA blockchain. Users connect via ONFA Pass to manage their assets. Features include:
  - Browse NFT listings from the ONFA blockchain "For Sale" list
  - View NFTs by unique serial numbers (format: ONFA-YYYY-NNN-XXXX)
  - Connect with ONFA Pass authentication to access owned assets
  - List owned NFTs for sale (fixed price or auction)
  - Buy NFTs directly or place bids on auctions
  - Cancel/end listings at any time
  - API service layer (server/onfa-api.ts) with mock data ready for real ONFA API integration
  - API documentation page (/onfa-api-docs) for ONFA team to implement their endpoints
- **Payment Flow**: Integrated Stripe for checkout sessions, webhook processing, and commission calculation.
- **Search & Browse**: Advanced search with text, category, price, and listing type filters, multiple sort options, and pagination.
- **Watchlist/Favorites**: Users can save and view listings, with watch counts displayed.
- **Featured Listings**: Admin-managed premium listings displayed in a custom carousel.

**Communication System:**
- **Buyer/Seller Messaging**: In-platform messaging with threading, unread counts, auto-scroll, and listing context.
- **Notifications System**: Real-time notification bell with unread counts and comprehensive notification types.

**Admin Panel:**
- **Configurable Settings**: Dynamic commission rates and reserve fees.
- **Admin Access Control**: Role-based access with protected routes.
- **Authentication Review Queue** (`/admin/auth-review`): Two-tab admin interface:
  - **Human Queue**: Shows all paid ($50) human authentication requests with item photos, brand/product info, and verdict controls (Authentic/Fake/Inconclusive). Pending requests are highlighted; completed requests are archived below.
  - **AI Override**: Lists all AI authentication sessions. Admins can expand any session to override the AI verdict with their own assessment and notes.
- **Stripe Webhook**: When a `human_authentication` Stripe checkout completes, the payment is automatically saved to the `human_auth_requests` table for the review queue.

**Dealer Features:**
- **Point of Sale (POS) System**: In-person sales tracking with inventory quick-select, multiple payment methods, customer info capture, and automatic receipt generation.
- **Sales Analytics**: Real-time dashboard for sales metrics and history.

**Account Types:**
- **Individual Accounts**: Full buying, selling, inventory, and messaging access.
- **Dealer Accounts**: All individual features plus POS system and enhanced sales tracking.

**Social Features & Trust Building:**
- **Reviews & Ratings**: 5-star system for completed transactions with seller responses.
- **Make Offer/Negotiation**: Dialog for fixed-price listings with offer expiration and accept/decline workflow.
- **Image Galleries**: Multi-image support, zoom viewer, thumbnail navigation, and full-screen browsing.
- **Listing Analytics**: View count tracking and seller dashboard analytics.

**Production Deployment:**
- **Auto-Recovery System**: On server startup, automatically cleans up sessions, validates data integrity (ensuring valid prices for listings), and auto-seeds demo data if the database is empty or corrupted. Non-fatal error handling prevents server crashes during these operations.

## External Dependencies

*   **Primary Image Recognition**: Nyckel API (function: 966ipc2u57dqbcv0).
*   **Fallback Visual Search**: Google Lens via SerpApi.
*   **AI Analysis & Enrichment**: OpenAI GPT-4 (via Replit AI Integrations).
*   **Authentication Provider**: Passport Local Strategy with PostgreSQL session storage.
*   **Database Service**: Neon PostgreSQL.
*   **CDN/External Assets**: Google Fonts, Unsplash.
*   **Data Import Service**: Smithsonian Open Access API.
*   **Payment Processing**: Stripe.