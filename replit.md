# Antique Marketplace Application

## Overview

An AI-powered antique marketplace enabling buying, selling, and inventory management for individual collectors and professional dealers. The platform features a three-tier AI identification system (Nyckel AI, Google Lens, GPT-4) to automatically identify, describe, and estimate prices for antiques. Users can upload an antique photo, have it identified, save it to a personal inventory, and then list it for sale (fixed-price or auction) with integrated Stripe payment processing and automatic commission handling. The marketplace aims to simplify the process of valuing and trading antiques, serving both personal collectors and offering professional inventory and POS tools for dealers.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

The frontend is built with React and TypeScript, using Vite. It leverages shadcn/ui components (New York style) based on Radix UI, adhering to Material Design principles for data-heavy applications with a focus on clear hierarchy and trust. Styling is managed with Tailwind CSS, custom design tokens, and supports light/dark modes with an "antique blue" primary color. State management uses TanStack Query for server state and local component state, with custom hooks for reusable logic. Wouter handles lightweight client-side routing with authentication protection. Form handling uses React Hook Form with Zod validation.

### Backend Architecture

The backend utilizes Express.js on Node.js with TypeScript, providing a RESTful API. Key endpoints include `/api/auth/*` (Replit Auth), `/api/search/identify` for the enhanced identification, and `/api/import/*` for data import. An `EnhancedSearchService` orchestrates the Nyckel, Google Lens, and GPT-4 identification pipeline, falling back to Google Lens if Nyckel confidence is low and using GPT-4 for structured data generation. Request processing includes Express middleware, Multer for file uploads (10MB limit, image-only), and session-based authentication via Passport.js and Replit OpenID Connect. Centralized error handling standardizes API responses.

### Data Storage

The application uses PostgreSQL, accessed via Neon's serverless driver, with Drizzle ORM for a schema-first approach. The schema includes tables for `users` (extended for account types, Stripe, and admin role), `sessions`, `antiques` (main catalog with detailed AI-generated fields), `ant_prices`, `hist_auctions`, and `search_history`. Marketplace tables include `user_inventory`, `listings` (fixed-price/auction), `bids`, `transactions` (with commission tracking), `messages` (buyer/seller communication), `admin_settings` (configurable platform settings), and `pos_sales` (dealer in-person sales). Drizzle relations define connections between these entities, enabling comprehensive data loading. The schema is shared between client and server for type consistency, and Zod schemas are generated from Drizzle for runtime validation.

### System Design Choices

The three-tier identification system (Nyckel AI, Google Lens, GPT-4) is central, providing robust antique identification and data enrichment. Users can save identified items to a personal inventory, which can then be converted into marketplace listings (fixed-price or auction).

**Marketplace Features:**
- **Fixed-Price Listings**: Buy Now functionality with 2.5% platform commission (configurable via admin panel)
- **Auction Listings**: Real-time bidding system with countdown timers, 10% commission (configurable), and optional $50 reserve fee when reserve price equals market price
- **Classical Auction Catalog**: Professional auction catalog view with lot numbers, detailed item descriptions, high-quality images, estimated values, and auction end dates. Grid layout with filtering by category and price range. Located at `/auction-catalog` with 8 demo auction lots.
- **Fractional Asset Marketplace**: Investment platform for shared ownership of high-value items with dual asset types:
  - **Cash-Based Assets**: Traditional fractional ownership of museum-quality antiques (Fabergé eggs, Ming Dynasty artifacts, Tiffany lamps, etc.)
  - **NFT-Based Assets**: Blockchain-secured fractional ownership using OFT (Omnichain Fungible Token) standard for real estate and art. Features configurable package sizes (5k, 10k, 25k, 50k shares), holder perks, and digital ownership rights
  - Located at `/fractional` with filtering tabs (All Assets, Cash, NFT) and dedicated detail pages (`/fractional/:id`) for NFT package selection
  - NFT assets display purple Zap icon badge, cash assets show Coins icon badge
  - Demo data includes 5 cash assets and 4 NFT assets (Manhattan penthouse, Banksy art, Malibu villa, Ferrari 250 GTO)
- **Secondary Market for Fractional Shares**: Peer-to-peer trading platform for fractional asset shares:
  - **Portfolio Page** (`/portfolio`): View all owned fractional shares, see purchase price vs current value, list shares for sale with custom pricing
  - **Secondary Market Page** (`/secondary-market`): Browse available share listings from other users, purchase shares with Stripe integration
  - **Resell Listings**: Active/sold status tracking, seller information display, price comparison with original asset price
  - **Transaction Flow**: Stripe checkout for share purchases, automatic portfolio updates, listing status management
  - 5 backend API endpoints: create resell listing, get market listings, buy resale shares, view portfolio, cancel listing
- **Auction Payment Flow**: Winners see checkout button when auction ends, real-time status polling (5s intervals), separate line items for bid amount and reserve fee, webhook-based transaction processing
- **Stripe Integration**: Checkout sessions for both fixed-price and auctions, webhook processing for payment events, commission calculation and deduction, metadata tracking for transaction details
- **Search & Browse**: Advanced search with text query, category filtering, price range filters, listing type filters, multiple sort options (price, date, ending soon, most watched), pagination with URL state management
- **Watchlist/Favorites**: Users can save listings to watchlist, view all watched items on dedicated page, see watch count on listings, heart icon toggle button
- **Featured Listings**: Admin can feature premium listings with expiration dates, featured items displayed in carousel on browse page, custom scroll-based carousel (no external dependencies)

**Communication System:**
- **Buyer/Seller Messaging**: In-platform messaging system with conversation threading, unread message counts with 30-second auto-refresh, message history with auto-scroll, optional listing context for inquiries
- **Message Features**: 6 API endpoints for conversations/messages, auto-read marking when viewing conversations, unread badge in header navigation, message sender buttons on listing detail pages

**Admin Panel:**
- **Configurable Settings**: Dynamic commission rates for fixed-price (default 2.5%) and auctions (default 10%), adjustable reserve fee amount (default $50), settings stored in database and loaded at runtime
- **Admin Access Control**: Role-based access with isAdmin flag on users table, protected routes requiring admin privileges, bootstrap endpoint for creating first admin user

**Dealer Features:**
- **Point of Sale (POS) System**: In-person sales tracking separate from online marketplace, inventory item quick-select with manual entry option, multiple payment methods (cash, card, check, other), optional customer information capture, automatic receipt number generation (POS-YYYYMMDD-NNN format)
- **Sales Analytics**: Real-time statistics dashboard showing today/week/month/all-time metrics, count and total revenue tracking, recent sales history with 20-item limit
- **Receipt Generation**: Printable receipts with all sale details, receipt modal with window.print() integration, professional receipt formatting

**Account Types:**
- **Individual Accounts**: Full marketplace access for buying and selling, personal inventory management, messaging capabilities
- **Dealer Accounts**: All individual features plus POS system access, enhanced sales tracking and analytics, professional tools for antique shows and shops

**Social Features & Trust Building:**
- **Reviews & Ratings**: 5-star rating system for completed transactions, optional title and detailed comment, seller response capability, verified purchase badges, average rating display
- **Notifications System**: Real-time notification bell in header with unread count, comprehensive notification types (bids, offers, messages, reviews, auction events), notification management page, 30-second auto-refresh
- **Make Offer/Negotiation**: Make offer dialog on fixed-price listings, 3-day offer expiration, optional message to seller, accept/decline workflow with notifications, seller receives offer alerts
- **Image Galleries**: Multiple image upload support per listing, zoom viewer with click-to-zoom functionality, thumbnail navigation strip, full-screen image browsing
- **Listing Analytics**: View count tracking (total and unique visitors), anonymous visitor tracking via IP address, watchlist count integration, seller dashboard analytics

**Enhanced Database Schema:**
- **Notifications Table**: Supports multiple notification types, read/unread tracking, deep linking to related content, user-specific filtering
- **Reviews Table**: Rating (1-5 stars), optional title/comment, seller response field, transaction linkage, timestamps for audit trail
- **Offers Table**: Buyer/listing association, offer amount, optional message, status tracking (pending/accepted/declined), expiration date, response timestamp
- **Saved Searches Table**: Named searches, query parameters storage, email alert toggles, alert frequency settings, last alert tracking
- **Listing Views Table**: Anonymous and authenticated view tracking, IP address capture for unique visitor counts, timestamp for analytics
- **Fractional Assets Table**: High-value items available for fractional ownership (cash or NFT type), includes total value, share structure, provenance, condition, estimated returns, status tracking, plus NFT-specific fields:
  - `assetType`: varchar(50) - 'cash' or 'nft'
  - `tokenStandard`: varchar(50) - Token standard (e.g., 'OFT' for NFTs)
  - `nftSizeOptions`: text[] - Array of package sizes ['5k', '10k', '25k', '50k']
  - `perks`: text[] - Array of NFT holder benefits and rights
- **Fractional Shares Table**: User ownership records of fractional shares, tracks shares owned per asset, purchase price, acquisition date
- **Fractional Trades Table**: Complete transaction history for fractional asset trades, including purchase/sale records, share quantities, prices, timestamps
- **Resell Listings Table**: Secondary market listings for peer-to-peer fractional share trading, includes seller info, shares available, pricing, status (active/sold), creation timestamp

**Technical Implementation:**
- Unified AppHeader component with login/logout, messages link with unread badge, notifications bell with badge, admin link for authorized users, POS link for dealer accounts
- Seller Dashboard with three tabs (active listings, sold items, sales history), financial summary showing net earnings and commission breakdown, comprehensive statistics display
- Real-time features using TanStack Query with polling and automatic cache invalidation, optimistic updates for better UX
- Commission calculations use dynamic rates from admin_settings table, backward compatible with default values if settings not configured
- MakeOfferDialog component for price negotiation, ReviewsSection component for displaying ratings and reviews with star visualization
- ImageGallery component with zoom modal, thumbnail navigation, and responsive design

## Production Deployment

**Auto-Recovery System:**
- **Session Cleanup**: On server startup, automatically truncates the `sessions` table to clear old/incompatible sessions from previous auth systems (prevents deserialization crashes)
- **Data Validation**: Checks database for corrupted data by verifying that at least 50% of listings have valid prices (either `price` or `currentBid` set)
- **Auto-Seeding**: If database is empty or has corrupted data (<50% valid prices), automatically deletes old listings and seeds fresh demo data with 8 auctions, 6 catalog items, and 5 fractional assets
- **Non-Fatal Error Handling**: All startup tasks (session cleanup, data validation, seeding) are wrapped in try-catch blocks to prevent server crashes

**Production Database Requirements:**
- All marketplace listings must have valid prices (catalog items need `price`, auctions need `currentBid`)
- Images must use reliable CDN URLs (Unsplash with proper parameters)
- Demo data is automatically seeded on first deployment or when data corruption is detected

## External Dependencies

*   **Primary Image Recognition**: Nyckel API (function: 966ipc2u57dqbcv0) for AI-powered image search and classification.
*   **Fallback Visual Search**: Google Lens via SerpApi for visual similarity search when Nyckel confidence is low.
*   **AI Analysis & Enrichment**: OpenAI GPT-4 (via Replit AI Integrations) for generating structured antique descriptions, history, and price estimates from visual matches.
*   **Authentication Provider**: Passport Local Strategy with username/password authentication, sessions stored in PostgreSQL
*   **Database Service**: Neon PostgreSQL for serverless database persistence.
*   **CDN/External Assets**: Google Fonts for typography, Unsplash for demo product images.
*   **Data Import Service**: Smithsonian Open Access API for importing Eastern art objects, including metadata and images.
*   **Payment Processing**: Stripe for handling payments, reserve fees, commission deductions, and seller payouts.