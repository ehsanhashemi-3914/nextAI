# NexaAI — SaaS Landing Page

A premium, dark-mode SaaS landing page built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Build for production

```bash
npm run build
npm run start
```

## Project structure

```
app/
  layout.tsx        Root layout, fonts, SEO metadata
  page.tsx           Page composition + JSON-LD structured data
  globals.css        Tailwind layers, glass utilities, focus states
components/
  Navbar.tsx          Sticky nav with mobile menu
  Hero.tsx            Headline, CTAs, dashboard mockup, floating cards
  TrustedBy.tsx        Logo strip
  Features.tsx          6 feature cards
  ProductShowcase.tsx    Dashboard: stats, chart, AI panel, timeline
  Pricing.tsx           3-tier pricing cards
  Testimonials.tsx       Customer quotes
  FAQ.tsx               Accessible accordion
  CTA.tsx               Closing banner
  Footer.tsx            Links + social + copyright
  NeuralThread.tsx       Signature animated section divider
  ui.tsx                Shared primitives (buttons, cards, headings)
lib/
  data.ts             All copy/content in one place
```

## Design notes

- **Palette**: near-black base (`#07070d`) with an indigo → violet → cyan gradient system, used sparingly for CTAs, icons, and glow accents.
- **Type**: Sora for display/headings, Inter for body text.
- **Glassmorphism**: `.glass` / `.glass-strong` utility classes in `globals.css` combine translucent backgrounds, hairline borders, and backdrop blur.
- **Signature motif**: the `NeuralThread` component — an animated connecting line with pulsing nodes — reinforces the "stitching your tools into one workflow" idea between sections.
- **Accessibility**: skip-to-content link, visible focus rings, semantic landmarks (`header`, `main`, `footer`, `nav`), accordion uses proper `aria-expanded`/`aria-controls`, and all decorative elements are `aria-hidden`. Motion respects `prefers-reduced-motion`.

## Customizing content

All copy (nav links, features, pricing, testimonials, FAQ, footer links) lives in `lib/data.ts` — edit that file to update content without touching component markup.
