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

The application uses PostgreSQL, accessed via Neon's serverless driver, with Drizzle ORM for a schema-first approach. The schema includes tables for `users` (extended for account types and Stripe), `sessions`, `antiques` (main catalog with detailed AI-generated fields), `ant_prices`, `hist_auctions`, and `search_history`. New marketplace tables include `user_inventory`, `listings` (fixed-price/auction), `bids`, `transactions` (with commission), `messages`, and `admin_settings`. Drizzle relations define connections between these entities, enabling comprehensive data loading. The schema is shared between client and server for type consistency, and Zod schemas are generated from Drizzle for runtime validation.

### System Design Choices

The three-tier identification system (Nyckel AI, Google Lens, GPT-4) is central, providing robust antique identification and data enrichment. Users can save identified items to a personal inventory, which can then be converted into marketplace listings (fixed-price or auction). The marketplace includes real-time bidding for auctions, secure payment processing via Stripe (handling commissions and seller payouts), and in-platform messaging. An admin panel allows configuration of commission rates and platform settings. The system distinguishes between individual and dealer accounts, offering additional features like POS for dealers.

## External Dependencies

*   **Primary Image Recognition**: Nyckel API (function: 966ipc2u57dqbcv0) for AI-powered image search and classification.
*   **Fallback Visual Search**: Google Lens via SerpApi for visual similarity search when Nyckel confidence is low.
*   **AI Analysis & Enrichment**: OpenAI GPT-4 (via Replit AI Integrations) for generating structured antique descriptions, history, and price estimates from visual matches.
*   **Authentication Provider**: Replit Auth (OpenID Connect) for user authentication and profile syncing.
*   **Database Service**: Neon PostgreSQL for serverless database persistence.
*   **CDN/External Assets**: Google Fonts for typography.
*   **Data Import Service**: Smithsonian Open Access API for importing Eastern art objects, including metadata and images.
*   **Payment Processing**: Stripe for handling payments, reserve fees, commission deductions, and seller payouts.