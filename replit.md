# Antique Identifier Application

## Overview

An AI-powered web application for identifying and valuing antique items through image recognition. Users can upload photos of antiques to receive instant identification, detailed information, pricing data, and historical auction records. The application leverages the Nyckel image recognition API to analyze uploaded images and match them against a database of catalogued antiques.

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
- `/api/search/identify` - Image identification endpoint (POST with multipart/form-data)
- `/api/import/start` - Start Smithsonian data import (POST)
- `/api/import/progress` - Poll import progress (GET)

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

**Image Recognition Service**: 
- **Nyckel API** - AI-powered image search and classification
- Authentication via OAuth 2.0 (client_credentials grant with Bearer tokens)
- Endpoint: `https://www.nyckel.com/v1/search-functions/{functionId}/search` (for search functions)
- Image submission as data URI format: `data:image/jpeg;base64,{base64data}`
- Returns search results with sampleId and distance scores
- Tokens cached for 50 minutes (valid for 1 hour)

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
- `NYCKEL_FUNCTION_ID` - Nyckel function/model identifier (required)
- `SMITHSONIAN_API_KEY` - Smithsonian Open Access API key from api.data.gov (required)
- `SESSION_SECRET` - Secret for session encryption (required)
- `REPL_ID` - Replit deployment identifier (required for auth)
- `ISSUER_URL` - OpenID Connect issuer URL (defaults to https://replit.com/oidc)
- `REPLIT_DOMAINS` - Allowed domains for Replit deployment (required)