# Seagulls Media Solutions

Award-winning marketing site for **Seagulls Media Solutions** — a performance-marketing and customer-acquisition company connecting brands and publishers across insurance, finance, home services, and education.

## Tech Stack

- **Framework:** Next.js 16 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4 with custom design tokens
- **Animation:** Framer Motion, GSAP + ScrollTrigger
- **Hero background:** SVG + Canvas 2D (`DataPulseBackground`)
- **Forms:** React Hook Form + Zod
- **Icons:** Lucide React
- **Fonts:** Space Grotesk (display) + Inter (body)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Troubleshooting "Internal Server Error"

This project lives in OneDrive, which can corrupt the `.next` dev cache. It also happens if multiple dev servers run at once (one on `:3000`, another on `:3001`).

**Fix:**

1. Close all terminals running `npm run dev`
2. Run:
   ```bash
   npm run dev:clean
   ```
3. Open **http://localhost:3000** (not 3001)

If port 3000 is still broken, stop the stale process in Task Manager (Node.js) and run `npm run dev:clean` again.

**Production preview** (more stable):
```bash
npm run build && npm start
```

## Project Structure

```
app/
  (marketing)/          # All public marketing routes
  globals.css           # Design tokens + base styles
  layout.tsx            # Root layout + fonts

components/
  layout/               # Header, Footer, MegaMenu, MobileDrawer
  sections/             # Hero, StatCounter, CTABand, etc.
  backgrounds/          # DataPulseBackground (live analytics hero)
  forms/                # ContactForm, NewsletterForm
  ui/                   # Button, Card, Badge, etc.
  content/              # ArticleCard, RoleCard, etc.

lib/
  content/              # Single source of truth for copy & config
    site.ts             # Global site config
    navigation.ts       # Nav structure
    verticals.ts        # Vertical page content
    testimonials.ts     # Testimonial quotes
    articles.ts         # Insights/blog content
  motion.ts             # Framer Motion variants + reduced-motion helpers
  gsap/scroll.ts        # GSAP ScrollTrigger hooks (parallax, fade-in)
  utils.ts              # cn() utility
```

## Editing Content

| What to change | Where |
|---|---|
| Site name, contact info, external URLs | `lib/content/site.ts` |
| Navigation & mega-menu links | `lib/content/navigation.ts` |
| Vertical landing pages | `lib/content/verticals.ts` |
| Testimonials | `lib/content/testimonials.ts` |
| Blog/Insights articles | `lib/content/articles.ts` |
| Legal pages & FAQ | `lib/content/legal.ts` |
| Logo marquee partners | `lib/content/logos.ts` |
| Colors & design tokens | `app/globals.css` (`:root` variables) |

## Design Tokens

All colors are defined as CSS variables in `app/globals.css` and mapped to Tailwind via `@theme inline`:

| Token | Value | Usage |
|---|---|---|
| `--bg-void` | `#0A1628` | Deep navy page background |
| `--bg-light` | `#F8F6F1` | Warm ivory light sections |
| `--brand-primary` | `#0F2A54` | Navy — headers, dominant brand |
| `--brand-accent` | `#C6A15B` | Gold — CTAs, stats, eyebrows |
| `--brand-support` | `#4A6B8A` | Steel blue — secondary accents |

Light-section aliases (`--bg-surface-light`, etc.) alternate navy/ivory rhythm as you scroll.

## Deployment

Optimized for [Vercel](https://vercel.com). Push to your repo and connect — no extra config needed.

### Pre-launch checklist

- [ ] Set `NEXT_PUBLIC_SITE_URL` in Vercel (Project → Settings → Environment Variables) to your production domain
- [ ] Set `NEXT_PUBLIC_PUBLISHER_PORTAL_URL` when the live publisher platform is ready (until then, links go to `/publisher-portal`)
- [ ] Set `NEXT_PUBLIC_CAREERS_PORTAL_URL` when an external ATS is ready (until then, links go to `/careers#open-roles`)
- [ ] Run `npm run build` locally and fix any errors
- [ ] Run Lighthouse against production (`npm run build && npm start`)
- [ ] Verify `/dev-preview` returns 404 in production (dev-only route)

### Deploy to Vercel

```bash
# Install Vercel CLI (once)
npm i -g vercel

# Deploy preview
vercel

# Deploy production
vercel --prod
```

Or connect your GitHub repo in the [Vercel dashboard](https://vercel.com/new) — builds run automatically on push.

### Environment variables

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL for sitemap, OG tags, and JSON-LD |
| `NEXT_PUBLIC_PUBLISHER_PORTAL_URL` | Optional | External publisher platform — enables all login/apply links site-wide |
| `NEXT_PUBLIC_PUBLISHER_APPLY_URL` | Optional | Apply URL override if different from `{PORTAL}/affiliate/signup` |
| `NEXT_PUBLIC_CAREERS_PORTAL_URL` | Optional | External ATS; defaults to `/careers#open-roles` when unset |

Copy `.env.example` to `.env.local` for local overrides.

### Local production preview

```bash
npm run build
npm start
```

## Accessibility & QA

Built-in accessibility features:

- Skip-to-content link with visible focus state
- `MotionConfig reducedMotion="user"` — global Framer Motion respect for OS settings
- Static SVG fallback when WebGL or motion is unavailable
- Keyboard mega-menu (`ArrowDown`, `Escape`), accordion, tabs, and forms
- `aria-live`, `aria-invalid`, and `aria-describedby` on interactive components
- Semantic landmarks (`banner`, `main`, `contentinfo`)
- 44px minimum touch targets on carousel controls

**Lighthouse audit** (run against production, not dev):

```bash
npm run build && npm start
# In another terminal:
npx lighthouse http://localhost:3000 --view
```

Target scores: Performance 90+, Accessibility 100, Best Practices 100.

**Reduced motion QA:** Enable "Reduce motion" in OS settings → hero backgrounds freeze, animations skip, marquee stops.

**Mobile QA:** Test at 375px, 768px, 1024px, 1440px — node density auto-scales down on mobile via density presets.

## Motion & Polish

Final interaction layer across the site:

| Layer | Location | Behavior |
|---|---|---|
| Framer Motion | `lib/motion.ts` | Shared variants (`scaleIn`, stagger, viewport defaults) |
| GSAP ScrollTrigger | `lib/gsap/scroll.ts` | Parallax panels + scroll fade-in (respects reduced motion) |
| Parallax sections | `components/sections/ParallaxPanel.tsx` | Subtle depth on split layouts |
| Animated links | `components/ui/AnimatedLink.tsx` | Underline sweep on footer/nav links |
| Micro-interactions | Buttons, cards, header | Expo easing, active press scale, marquee pause on hover |
| Favicon | `app/icon.svg` | Brand mark in browser tab |

Motion is progressively enhanced — users with **Reduce motion** enabled get static layouts, no parallax, and paused/disabled marquee.

---

© Seagulls Media Solutions. All rights reserved.
