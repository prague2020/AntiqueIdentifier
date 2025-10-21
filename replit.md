# Antique Identifier Application

## Overview

An AI-powered web application for identifying and valuing antique items through image recognition using a three-tier identification system:

1. **Nyckel AI** - Primary image search against catalogued database (function ID: 966ipc2u57dqbcv0)
2. **Google Lens** - Fallback visual search when Nyckel confidence < 70%
3. **GPT-4 Analysis** - AI-generated descriptions, historical context, maker identification, and price estimates

Users can upload photos of antiques to receive instant identification with detailed information, AI-generated historical context, pricing estimates, visual matches, and auction records.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript, using Vite as the build tool and development server.

**UI Component System**: shadcn/ui components built on Radix UI primitives, configured with the "new-york" style variant. The application follows Material Design principles for data-heavy professional tools, emphasizing clear information hierarchy and trustworthy presentation.

**Styling**: Tailwind CSS with custom design tokens defined in CSS variables. The application supports both light and dark modes with a carefully crafted color palette centered around "antique blue" (hsl 24 71% 45%) as the primary color to convey trust and heritage.

**State Management**: 
- TanStack Query (React Query) for server state management and data fetching
- Local component state for UI interactions
- Custom hooks pattern for reusable logic (useAuth, useToast, useIsMobile)

**Routing**: Wouter for lightweight client-side routing with authentication-based route protection.

**Form Handling**: React Hook Form with Zod schema validation via @hookform/resolvers.

**Key Design Decisions**:
- Material Design over other systems because the application is data-heavy and requires robust form elements and clear visual hierarchy
- Component-based architecture with shared UI components in `/client/src/components/ui`
- Path aliases configured for clean imports (@/ for client code, @shared for shared types)

### Backend Architecture

**Framework**: Express.js running on Node.js with TypeScript.

**API Design**: RESTful API endpoints under `/api` prefix with the following structure:
- `/api/auth/*` - Authentication endpoints (handled by Replit Auth)
- `/api/search/identify` - Enhanced image identification endpoint (POST with multipart/form-data)
  - Accepts: image file, optional skipNyckel boolean for testing
  - Returns: antique data, gptAnalysis, googleLensResults, source indicator, confidence scores
- `/api/import/start` - Start Smithsonian data import (POST)
- `/api/import/progress` - Poll import progress (GET)

**Enhanced Search Service**: Orchestrates three-tier identification system:
- `EnhancedSearchService` - Coordinates Nyckel → Google Lens → GPT-4 pipeline
- `SerpApiClient` - Google Lens API integration for visual matches
- `OpenAIClient` - GPT-4 integration via Replit AI Integrations
- Automatic fallback to Google Lens when Nyckel confidence < 70%
- GPT-4 analyzes visual matches to generate structured data (description, history, maker, period, price estimates)

**Request Processing**:
- Express middleware for JSON and URL-encoded body parsing
- Custom logging middleware for API requests with response tracking
- Multer for handling multipart file uploads with 10MB size limit and image-only filtering
- Session-based authentication with Replit OpenID Connect

**Authentication & Authorization**: 
- Passport.js with OpenID Client strategy for Replit Auth integration
- Session management using express-session with PostgreSQL store (connect-pg-simple)
- `isAuthenticated` middleware wrapper for protecting routes
- 7-day session TTL with HTTP-only secure cookies

**Error Handling**: Centralized error handling middleware that standardizes error responses with status codes and messages.

**Development vs Production**:
- Vite integration in development mode with HMR support
- Static file serving in production from compiled dist/public directory
- Conditional Replit-specific plugins (cartographer, dev-banner) loaded only in development

### Data Storage

**Database**: PostgreSQL accessed via Neon's serverless driver with WebSocket support.

**ORM**: Drizzle ORM configured for PostgreSQL dialect with schema-first approach.

**Schema Design**:
- `users` - User profiles synced from Replit Auth (email, name, profile image)
- `sessions` - Session data for authentication persistence
- `antiques` - Main catalog of antique items with enhanced fields:
  - `itemName` - Title/name of the item (separate from physical description)
  - `category` - Primary category (e.g., "Painting", "Sculpture")
  - `subcategory` - Secondary category if available
  - `descr` - Physical description
  - `maker` - Artist/creator name
  - `dateCreated` - Date or period when item was created
  - `culture` - Cultural origin
  - `materials` - Materials used in construction
  - `dimensions` - Size and dimensions
  - `museumSource` - Source museum name
  - `images` - Array of image URLs
  - Legacy fields: sku, sourceurl, imgsrc, cyear, country, etc.
- `ant_prices` - Current pricing information for antiques
- `hist_auctions` - Historical auction records
- `search_history` - User search activity tracking

**Data Access Layer**: Storage abstraction pattern with `IStorage` interface implemented by `DatabaseStorage` class, providing clean separation between business logic and data persistence.

**Relations**: Drizzle relations configured to support loading antiques with their associated prices and auction history (`AntiqueWithDetails` type).

**Key Design Decisions**:
- Schema lives in `/shared/schema.ts` for type sharing between client and server
- Zod schemas generated from Drizzle tables for runtime validation
- Connection pooling via Neon's Pool for efficient database access

### External Dependencies

**Primary Image Recognition**: 
- **Nyckel API** - AI-powered image search and classification (function: 966ipc2u57dqbcv0)
- Authentication via OAuth 2.0 (client_credentials grant with Bearer tokens)
- Endpoint: `https://www.nyckel.com/v1/functions/{functionId}/invoke`
- Image submission as data URI format: `data:image/jpeg;base64,{base64data}`
- Returns search results with sampleId and distance scores
- Tokens cached for 50 minutes (valid for 1 hour)
- Confidence threshold: 70% (triggers fallback if below)

**Fallback Visual Search**:
- **Google Lens via SerpApi** - Visual similarity search when Nyckel confidence is low
- Endpoint: `https://serpapi.com/search?engine=google_lens`
- Returns visual matches with thumbnails, titles, sources, and prices
- Used as input for GPT-4 analysis to generate structured antique data

**AI Analysis & Enrichment**:
- **OpenAI GPT-4** - Analyzes Google Lens results to generate structured antique data
- Integrated via Replit AI Integrations (no API key required, uses Replit credits)
- Generates: item descriptions, historical context, maker identification, date/period, culture, price estimates
- Structured output with confidence scores
- Results saved to antiques and ant_prices database tables

**Authentication Provider**:
- **Replit Auth** - OpenID Connect provider for user authentication
- Configured via environment variables (ISSUER_URL, REPL_ID)
- User profile data synced to local database

**Database Service**:
- **Neon PostgreSQL** - Serverless PostgreSQL database
- WebSocket-based connection for serverless environments
- Connection string provided via DATABASE_URL environment variable

**CDN/External Assets**:
- **Google Fonts** - Inter (primary), JetBrains Mono (monospace), DM Sans, Fira Code, Geist Mono
- Font loading optimized with preconnect hints

**Development Tools**:
- **Replit Development Plugins** - Cartographer and Dev Banner for Replit-specific development features
- **Runtime Error Modal** - Vite plugin for better error visibility during development

**Data Import Service**:
- **Smithsonian Open Access API** - Source for Eastern art objects
  - Base URL: `https://api.si.edu/openaccess/api/v1.0`
  - Unit code FSG: Freer Gallery of Art and Arthur M. Sackler Gallery
  - Filters by unit code and online media type (images)
  - Returns up to 100 items per request with pagination support
- **Import Process**:
  1. Fetches items from Smithsonian API in batches
  2. Processes each item to extract metadata (title, maker, date, culture, materials)
  3. Uploads primary image to Nyckel with item name as training label
  4. Inserts complete record into PostgreSQL database
  5. Tracks progress with real-time updates (total, processed, successful, failed)
- **Background Processing**: Import runs asynchronously with progress polling via `/api/import/progress`
- **Error Handling**: Continues on individual item failures, logs errors for review

**Configuration Requirements**:
- `DATABASE_URL` - PostgreSQL connection string (required)
- `NYCKEL_CLIENT_ID` - Nyckel API client identifier (required)
- `NYCKEL_SECRET` - Nyckel API secret key (required)
- `NYCKEL_FUNCTION_ID` - Nyckel function/model identifier: 966ipc2u57dqbcv0 (required)
- `SERPAPI_KEY` - SerpApi key for Google Lens visual search (required)
- `AI_INTEGRATIONS_OPENAI_BASE_URL` - OpenAI base URL via Replit integration (auto-configured)
- `AI_INTEGRATIONS_OPENAI_API_KEY` - OpenAI API key via Replit integration (auto-configured)
- `SMITHSONIAN_API_KEY` - Smithsonian Open Access API key from api.data.gov (required)
- `SESSION_SECRET` - Secret for session encryption (required)
- `REPL_ID` - Replit deployment identifier (required for auth)
- `ISSUER_URL` - OpenID Connect issuer URL (defaults to https://replit.com/oidc)
- `REPLIT_DOMAINS` - Allowed domains for Replit deployment (required)

## Key Features

### Three-Tier Identification System

**Tier 1: Nyckel AI Search**
- Fast primary identification against catalogued database
- Returns confidence scores and matched images
- Proceeds to Tier 2 if confidence < 70%

**Tier 2: Google Lens Visual Search**
- Fallback for low-confidence Nyckel results
- Searches across the web for visually similar items
- Returns up to 10 visual matches with sources and prices
- Can be forced via testing checkbox on upload form

**Tier 3: GPT-4 Analysis**
- Analyzes Google Lens visual matches
- Generates structured antique data:
  - Item name and detailed description
  - Historical context and provenance
  - Artist/maker identification
  - Date/period attribution
  - Cultural origin
  - Category classification
  - Estimated value range (min/max)
- Saves enriched data to database for future searches

### Frontend Display

**Source Indicators**: Alert showing which system identified the item (Nyckel, Google Lens, or hybrid)

**AI-Generated Analysis Card**: Displays GPT-4 generated content:
- Description
- Historical context
- Maker/artist
- Date/period
- Culture/origin
- Category
- Estimated value range

**Visual Matches Grid**: Shows Google Lens results with:
- Thumbnail images
- Titles and sources
- Prices (when available)
- Clickable links to source websites

**Testing Mode**: Checkbox on upload form to skip Nyckel and force Google Lens + GPT-4 analysis for testing