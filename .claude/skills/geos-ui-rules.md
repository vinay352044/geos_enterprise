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

| Token | Value |
|---|---|
| Primary Navy | `#0D2B5E` |
| Slate Grey | `#334155` |
| Accent Blue | `#1E40AF` |
| Background Light | `#F1F5F9` |
| Success Green | `#166534` |
| Error Red | `#991B1B` |
| Heading font | Montserrat (bold/semibold) |
| Body font | Roboto (regular/medium) |
| Base spacing unit | 8px |

In Tailwind: map Primary Navy → `[#0D2B5E]`, Accent Blue → `[#1E40AF]`, etc. when not using MUI theme.

## Visual design rules

1. **Taxi Plated badge**: Every vehicle and fleet-related component must display the Taxi Plated trust badge using `<ComplianceBadge />` from `src/components/ui/ComplianceBadge.tsx`.
2. **Section headings**: Use `<SectionHeading />` from `src/components/ui/SectionHeading.tsx` — never custom h2s without it.
3. **Cards**: Prefer subtle shadow (`shadow-md`) on white backgrounds with `rounded-2xl`. On navy/dark backgrounds use `bg-white/10 backdrop-blur border border-white/20` glass effect.
4. **Buttons**: Primary CTA → navy fill (`bg-[#0D2B5E] text-white`). Secondary → outlined accent blue. Destructive → `#991B1B`.
5. **Responsive**: Mobile-first. `CallBasisForm` and Navbar must be flawless at 320px viewport. Use `md:` and `lg:` prefixes to scale up.
6. **Entrance animations**: Wrap new sections in `<motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>`. Stagger children with `transition={{ delay: index * 0.1 }}`.
7. **No inline styles**: Use Tailwind classes or MUI `sx` prop — never `style={{}}` unless truly dynamic.
8. **Dark sections**: Use `bg-[#0D2B5E]` or `bg-[#0A1F45]` with `text-white`. Light sections: `bg-[#F1F5F9]` or `bg-white`.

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
