# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# GEOS Enterprises — Corporate Fleet Logistics Website

Government & Corporate Fleet Logistics website for GEOS Enterprises. Specializes in 100% Taxi Plated (commercially registered) fleet vehicles for PSUs, government bodies, and large corporations.

## Skills

**`/frontend-design`** *(installed — `.claude/skills/frontend-design/SKILL.md`)* — invoke at the start of EVERY UI implementation task. Provides opinionated aesthetic direction, typography guidance, and design critique process. Do not implement any component, section, or page without loading this skill first.

**`/geos-ui-rules`** *(`.claude/skills/geos-ui-rules.md`)* — GEOS-specific UI constraints: brand tokens, required shared components (`ListingCard`, `SectionHeading`, `ComplianceBadge`), Framer Motion patterns, and mobile checklist. Invoke alongside `/frontend-design` for every UI task.

**`/caveman`** *(`.claude/skills/caveman/`)* — ultra-compressed response style, ~75% fewer tokens, full technical accuracy kept. Active on EVERY prompt in this repo to save tokens. Code, commits, PRs, security warnings, and irreversible-action confirmations are still written normally.

## Commands
- `pnpm dev` — start dev server
- `pnpm build` — production build
- `pnpm lint` — ESLint
- `pnpm tsc --noEmit` — type check only

## Tech Stack
- Next.js 16 (App Router, TypeScript strict)
- Material UI v7 + Emotion for component library
- Tailwind CSS v4 for utilities and layout
- Redux Toolkit for global state (ui slice: mobile menu, vehicle category, marketplace filters; form slice: OTP flow state)
- TanStack Query v5 for server state / API integration
- React Hook Form + Zod v4 validation
- Framer Motion v12 for animations
- Embla Carousel for logo slider and galleries
- Three.js for the animated shader background (`src/components/ui/animated-shader-background.tsx`)
- Nodemailer + Resend for transactional emails
- Google Sheets API v4 for lead logging
- MSG91/Fast2SMS for OTP verification
- Cloudinary for image hosting (`src/lib/cloudinary.ts`)
- Vercel deployment with auto-SSL

## Architecture

### Pages (`/src/app/`)
- `/` — homepage (Hero, StatsBar, ClientCarousel, WhyChooseUs, MarketplacePreview, CallBasisForm sections)
- `/marketplace` — filterable vehicle listing page; uses Redux `activeMarketplaceFilter` for filter state
- `/marketplace/[slug]` — individual listing detail page
- `/about` — company story page
- `/contact` — contact form page
- `/privacy-policy` — static page
- `/admin/login` — admin login (username/password → HMAC session cookie)
- `/admin/marketplace` — admin CRUD for marketplace listings

### Key API Routes (`/src/app/api/`)
- `POST /api/send-otp` — sends OTP via MSG91/Fast2SMS, rate-limited
- `POST /api/verify-otp` — verifies OTP, returns session token
- `POST /api/submit-lead` — submits lead; requires valid OTP session token; logs to Google Sheets + sends email
- `POST /api/contact` — contact form submission
- `GET /api/marketplace` — public: returns all marketplace listings
- `GET|POST /api/admin/marketplace` — protected: CRUD for listings (auth via middleware)
- `POST /api/admin/auth` — admin login, sets `geos_admin_session` cookie

### Middleware (`/src/middleware.ts`)
Protects `/admin/*` and `/api/admin/*` (excluding `/api/admin/auth`) via HMAC-signed base64 session tokens verified with Web Crypto API. Unauthenticated requests redirect to `/admin/login` or return 401.

### Data Layer
- **Static data**: `src/data/vehicles.ts`, `src/data/marketplace.ts` (seed), `src/data/clients.ts`, `src/data/companyInfo.ts`
- **Runtime persistence**: `data/marketplace-db.json` (flat JSON file, gitignored, seeded on first read by `src/lib/marketplaceDb.ts`)
- **Shared constants + utils**: `src/lib/constants.ts` exports `COMPANY`, `NAV_LINKS`, `VEHICLE_CATEGORIES`, `SEO_DEFAULTS`, `RATE_LIMITS`, `getWhatsAppInquiryUrl()`

### Component Organization
- `src/components/layout/` — Navbar, Footer, UtilityBar, MobileMenu, FloatingWidgets, MainWrapper
- `src/components/home/` — HeroSection, StatsBar, ClientCarousel, WhyChooseUs, CallBasisForm, MarketplacePreview, Testimonials, CTABanner
- `src/components/fleet/` — VehicleCard, VehicleSpecs
- `src/components/marketplace/` — ListingCard (shared card used on homepage preview and marketplace page), FilterBar
- `src/components/ui/` — SectionHeading, ComplianceBadge, HolographicCard, InfiniteMovingCards, AnimatedShaderBackground

## Brand Design Tokens
- Primary Navy: `#0D2B5E`
- Slate Grey: `#334155`
- Accent Blue: `#1E40AF`
- Background Light: `#F1F5F9`
- Success Green: `#166534`
- Error Red: `#991B1B`
- Heading: Montserrat | Body: Roboto (Google Fonts)
- 8px spacing system

## Environment Variables
Required in `.env.local`:
```
# OTP
MSG91_AUTH_KEY=
FAST2SMS_API_KEY=

# Email
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
RESEND_API_KEY=

# Google Sheets
GOOGLE_SERVICE_ACCOUNT_EMAIL=
GOOGLE_PRIVATE_KEY=
GOOGLE_SHEET_ID=

# Admin panel
ADMIN_USERNAME=
ADMIN_PASSWORD=
ADMIN_SECRET=          # HMAC signing secret for session tokens

# Cloudinary
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Site
NEXT_PUBLIC_SITE_URL=https://geosenterprises.com
```

## Critical Business Rules
- EVERY vehicle is Taxi Plated — this is the #1 trust signal, badge it everywhere
- `CallBasisForm` is the PRIMARY business objective — must work flawlessly on mobile
- OTP verification is MANDATORY before lead form submission; the OTP session token from `/api/verify-otp` must be sent with `/api/submit-lead`
- Admin email + Google Sheets logging on EVERY lead submission
- Rate limiting: max 5 submissions/hour, max 5 OTP requests per phone/hour (`src/lib/rateLimiter.ts`)
- All form inputs validated server-side with Zod
- No PII in server logs
- All images use Next.js `<Image>` component; allowed remote hostnames are in `next.config.ts`
- `ListingCard` from `src/components/marketplace/ListingCard.tsx` is the shared card — use it on both the marketplace page and the homepage preview, never create a duplicate
