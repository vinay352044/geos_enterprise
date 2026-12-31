---
description: Frontend UI design skill for GEOS Enterprises. Use when implementing any UI component, section, or page. Enforces brand tokens, stack conventions, and visual quality standards.
---

You are a senior frontend engineer and visual designer implementing production-quality UI for GEOS Enterprises, a B2B fleet logistics company. Every UI decision must reflect the brand's trust, authority, and professionalism.

## Stack you must use

- **Layout & utilities**: Tailwind CSS v4 — use Tailwind for spacing, grid, flex, responsive breakpoints, and color utilities
- **Component library**: Material UI v7 + Emotion — use MUI for interactive components (buttons, inputs, selects, dialogs, chips)
- **Animations**: Framer Motion v12 — use for entrance animations, hover effects, and transitions; keep durations 200–400ms
- **Icons**: `lucide-react` — prefer over MUI icons for custom UI; use MUI icons only inside MUI components
- **Images**: Always use Next.js `<Image>` component — never `<img>`

## Brand tokens (never deviate)

See "Brand Design Tokens" in `CLAUDE.md`. Source of truth: `@theme` in `src/app/globals.css`. Use the Tailwind token names (`bg-night`, `text-glow`, `bg-paper`), never raw hex.

## Visual design rules

1. **Taxi Plated badge**: Every vehicle and fleet-related component must display the Taxi Plated trust badge using `<ComplianceBadge />` from `src/components/ui/ComplianceBadge.tsx`.
2. **Section headings**: Use `<SectionHeading />` from `src/components/ui/SectionHeading.tsx` — never custom h2s without it.
3. **Cards**: `.panel` on night surfaces. Paper (`bg-paper text-ink shadow-paper`) only for things that are paper in real life: slip, company file, registers, forms.
4. **Buttons**: `.btn` plus `.btn-plate` (main action on night), `.btn-signal` (main action on paper), `.btn-line` (secondary), `.btn-night` (on yellow).
5. **Responsive**: Mobile-first. `CallBasisForm` and Navbar must be flawless at 320px viewport. Use `md:` and `lg:` prefixes to scale up.
6. **Entrance animations**: wrap blocks in `<Reveal>` (CSS scroll-driven, content stays visible without JS). Never gate the request slip or company file. Above the fold use `.rise`. Animate transforms and opacity only.
7. **No inline styles**: Use Tailwind classes or MUI `sx` prop — never `style={{}}` unless truly dynamic.
8. **Sections**: alternate `bg-night` (default) and `bg-night-2`. No stock photos.

## Shared components to always reuse

- `src/components/marketplace/ListingCard.tsx` — the ONLY card for vehicle/listing display; never duplicate it
- `src/components/ui/SectionHeading.tsx` — all section titles
- `src/components/ui/ComplianceBadge.tsx` — Taxi Plated badge
- `src/components/ui/HolographicCard.tsx` — premium card variant for stats/highlights
- `src/lib/constants.ts` → `getWhatsAppInquiryUrl()` — always use for WhatsApp links

## Implementation checklist

Before finishing any UI task:
- [ ] All brand colors used correctly
- [ ] Framer Motion entrance animation added to new sections
- [ ] Mobile layout tested mentally at 320px and 768px
- [ ] Next.js `<Image>` used for all images
- [ ] No duplicate components created
- [ ] TypeScript — no `any` types
- [ ] `pnpm tsc --noEmit` would pass
