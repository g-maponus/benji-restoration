# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing website for Benji Restoration, a historic construction & restoration company in McKinney, Texas. Mostly static site. The contact form posts to `/api/contact`, which emails the lead to Ian via Resend (env: `RESEND_API_KEY`, optional `CONTACT_TO`, `CONTACT_FROM`). Business contact details live in `src/lib/business.ts`.

## Commands

- `npm run dev` — dev server at localhost:3000
- `npm run build` — production build (also serves as type-check; there is no separate `tsc` script)
- `npm run lint` — ESLint
- No test framework is configured.

## Architecture

Next.js 15 App Router with React 19, Tailwind CSS 3, and Motion (framer-motion successor). All pages are client components (`"use client"`) because they use Motion animations and interactive state.

**Two routes:**
- `/` — single-page landing (Hero, BenjiHouse, Services, About, RecentProjects, CTA sections)
- `/projects` — filterable project gallery with modal detail view; filters via `?filter=<ServiceTag>` query param

**Contact modal** is a shared overlay managed by lifted state in each page component (`contactOpen` / `setContactOpen`). `onContactClick` is threaded through Navbar, Hero, CTA, and Footer.

**Data layer** is static TypeScript arrays in `src/data/`:
- `services.ts` — defines `ServiceTag` union type and the 3 services (Historic Restoration, Additions, Interior Remodels), used for filtering and service cards
- `projects.ts` — real completed projects (`Project[]`) with before/after photos in `public/projects/<id>/`. No client names or street addresses. `pair` drives the before/after slider (`components/projects/BeforeAfter.tsx`).

**Component organization:**
- `components/sections/` — homepage sections
- `components/layout/` — Navbar, Footer, ContactModal (shared across pages)
- `components/projects/` — FilterBar, ProjectGrid, ProjectModal (projects page)
- `components/ui/` — Button (polymorphic: renders `<a>` or `<button>`), Icons (inline SVG service icons), TagIcon, SectionHeading

## Design System

**Colors** (defined in `tailwind.config.ts`):
- `brown` / `brown-light` / `brown-dark` — primary brand (deep espresso brown)
- `slate-blue` / `slate-blue-light` / `slate-blue-dark` — accent
- `cream` / `cream-dark` — backgrounds

**Typography** (Google Fonts loaded in `globals.css`):
- `font-heading` — Bodoni Moda (serif) for headings
- `font-body` — Jost (sans-serif) for body text

**Utility class:** `.section-padding` (defined in `globals.css`) for consistent horizontal padding.

**Images:** Project photos are local JPGs served through `next/image`. The Benji House and About sections still use placeholders (no Dowell House or founder photos yet).

## Key Patterns

- Motion animations use `whileInView` with `viewport={{ once: true }}` for scroll-triggered reveals.
- `@/*` path alias maps to `./src/*`.
- The `ServiceTag` type is the shared contract between services and project filtering — keep them in sync.
