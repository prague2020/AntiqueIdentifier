# Antiques Identification Web Application - Design Guidelines

## Design Approach: Material Design System
**Justification**: This is a data-heavy, professional tool requiring clear information hierarchy, robust form elements, and trustworthy presentation. Material Design provides excellent patterns for data tables, cards, and complex interfaces while maintaining accessibility.

**Primary Reference**: Google Drive, Google Analytics - clean, professional data applications with clear visual hierarchy.

## Core Design Elements

### A. Color Palette

**Light Mode**:
- Primary: 24 71% 45% (Deep antique blue - conveys trust and heritage)
- Surface: 0 0% 98% (Clean background)
- Surface Variant: 24 15% 95% (Subtle card backgrounds)
- Border: 24 10% 88%
- Text Primary: 24 15% 20%
- Text Secondary: 24 8% 45%

**Dark Mode**:
- Primary: 24 65% 60%
- Surface: 24 10% 12%
- Surface Variant: 24 12% 16%
- Border: 24 15% 25%
- Text Primary: 24 5% 95%
- Text Secondary: 24 5% 70%

**Accent Colors**:
- Success (verified items): 142 76% 36%
- Warning (pending verification): 38 92% 50%
- Error: 0 84% 60%

### B. Typography

**Font Family**: 
- Primary: 'Inter' from Google Fonts - excellent for data-dense interfaces
- Monospace: 'JetBrains Mono' for SKUs, pricing, dates

**Type Scale**:
- Headings (H1): 2.5rem (40px), font-weight 700
- Headings (H2): 2rem (32px), font-weight 600
- Headings (H3): 1.5rem (24px), font-weight 600
- Body Large: 1.125rem (18px), font-weight 400
- Body: 1rem (16px), font-weight 400
- Body Small: 0.875rem (14px), font-weight 400
- Labels/Captions: 0.75rem (12px), font-weight 500, uppercase letter-spacing

### C. Layout System

**Spacing Primitives**: Use Tailwind units 2, 4, 6, 8, 12, 16
- Component padding: p-6, p-8
- Section spacing: py-12, py-16
- Grid gaps: gap-4, gap-6
- Small spacing: space-y-2, space-y-4
- Large spacing: space-y-8, space-y-12

**Container Strategy**:
- Max width: max-w-7xl for main content
- Sidebar width: w-64 (256px) for navigation if needed
- Data tables: Allow full width within container

### D. Component Library

**1. Authentication Screen**:
- Centered card design (max-w-md)
- Logo/branding at top
- Clean form with floating labels
- Primary CTA button (full width)
- Subtle background pattern or antique-themed texture

**2. Photo Upload Interface**:
- Prominent upload zone with dashed border
- Dual action buttons: "Choose File" + "Take Photo"
- Drag-and-drop functionality with visual feedback
- Preview thumbnail after selection
- Clear "Analyze" CTA button

**3. Results Display Cards**:
- Hero card with identified item image (large, 16:9 ratio)
- Item details card: Name (H2), Category badge, Description, SKU, Year, Country, Maker
- Pricing card: Condition-based pricing table, Last auction price highlighted, Auction date
- Historical auction timeline: Chronological list with price, description, year

**4. Data Tables**:
- Clean borders with subtle hover states
- Sortable column headers
- Alternating row backgrounds for readability
- Fixed header on scroll for long tables
- Responsive: Stack on mobile

**5. Navigation**:
- Top app bar with logo, search capability, user profile
- Breadcrumb navigation for context
- Action buttons aligned right

### E. Imagery & Visual Elements

**Images Section**:
- **Hero Image**: Not applicable - this is a utility application, prioritize the upload interface
- **Item Images**: Display antique images at 16:9 ratio in results cards, with zoom capability
- **Placeholder Images**: Use subtle antique-pattern textures as backgrounds (damask, vintage frames)
- **Icons**: Use Material Icons for actions (upload, camera, search, history, price tag)

**Visual Treatments**:
- Elevated cards with subtle shadows (shadow-md)
- Rounded corners: rounded-lg for cards, rounded-md for inputs
- Border treatment: 1px solid borders for definition
- Loading states: Skeleton screens with shimmer effect
- Success states: Green checkmark with subtle green tint on card

### F. Interactions

**Micro-interactions**:
- Button press: Scale down slightly (scale-95) on click
- Card hover: Lift effect (shadow-lg)
- Upload zone: Border color change on drag-over
- Tab switches: Smooth transition with indicator slide

**Loading States**:
- Skeleton loader during API call to Nyckel
- Progress indicator for image upload
- Shimmer effect on data loading

**Animations**: 
- Fade-in for results (duration-300)
- Slide-in from right for detail panels
- No excessive motion - prioritize clarity

### G. Layout Specifics

**Login Page**: Centered card on neutral background with subtle texture

**Main Application**:
- Single column layout on mobile
- Two-column on tablet/desktop: Upload interface (left 40%), Results (right 60%)
- Full-width data tables below results

**Results Section**:
- Sticky header with item name during scroll
- Tabbed interface: Overview | Pricing | Auction History
- Grid layout for related items (if applicable): 2-4 columns based on viewport

### H. Accessibility & Responsiveness

- High contrast ratios (WCAG AA minimum)
- Focus indicators on all interactive elements (2px ring with primary color)
- Touch targets minimum 44x44px
- Responsive breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Form labels always visible (no placeholder-only inputs)
- Error messages inline with clear iconography

### I. Professional Polish

- Consistent 8px grid system
- Generous whitespace around data elements
- Professional photography of antiques (high-resolution, well-lit)
- Trust indicators: SSL badge, last updated timestamps
- Export functionality (PDF reports) with branded header