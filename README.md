# The Hidden Gym

An editorial multi-page web application for **The Hidden Gym**, a fictional independent strength gym, martial arts dojo, and injury rehabilitation clinic tucked off Redchurch Street in Shoreditch, London E2. Built with Next.js App Router, TypeScript, and Tailwind CSS v4, the application pairs calm London print-broadsheet typography with practical tools for filtering classes, planning a weekly training mix, comparing month-to-month plans, inspecting coach profiles, and generating a 14-day reception pass or clinic enquiry code.

## Portfolio Context

This project was independently designed and engineered for a web development portfolio to demonstrate multi-route Next.js architecture, restrained editorial UI design, accessible client interactions, and grounded AI route design. **The Hidden Gym** is a fictional brand: all business details, coach biographies, credentials, member letters, and facility statistics are illustrative, and no real gym or commercial client relationship is implied.

## Table of Contents

- [Visual Preview](#visual-preview)
- [Implemented Features](#implemented-features)
- [Technology Stack](#technology-stack)
- [Design Philosophy and Implementation](#design-philosophy-and-implementation)
- [Project Structure](#project-structure)
- [Installation and Local Development](#installation-and-local-development)
- [Accessibility, Performance, and SEO](#accessibility-performance-and-seo)
- [Project Status and Limitations](#project-status-and-limitations)
- [Future Improvements](#future-improvements)
- [Additional Information](#additional-information)

---

## Visual Preview

| Desktop · Homepage Hero (`1440×900`) | Mobile · Homepage Hero (`390×844`) |
| --- | --- |
| ![Desktop view of The Hidden Gym homepage hero with Fraunces display typography and Shoreditch strength floor photography](docs/screenshots/desktop-hero.png) | ![Mobile view of The Hidden Gym responsive navigation bar and hero call to action](docs/screenshots/mobile-hero.png) |

| Desktop · Timetable & Weekly Planner | Desktop · Membership Ledger |
| --- | --- |
| ![Desktop view of the weekly timetable showing the Gemini-assisted weekly planner, day/focus filters, and session rows](docs/screenshots/desktop-timetable.png) | ![Desktop view of the transparent monthly membership ledger displaying the £35, £60, and £75 rolling tiers](docs/screenshots/desktop-membership.png) |

---

## Implemented Features

### Multi-Page Editorial Routing
- **Nine Top-Level App Router Pages**: Combines the landing broadsheet (`/`) with dedicated routes for philosophy and spaces (`/ethos`), training disciplines (`/training`), weekly schedule (`/timetable`), memberships (`/membership`), trainers (`/trainers`), newcomer arrival (`/first-visit`), FAQs (`/questions`), and reception pass enquiries (`/contact`).
- **Eleven Pre-Rendered Detail Pages**: Uses `generateStaticParams` to pre-render standalone pages for all five training disciplines (`/training/[slug]`) and all six trainers and clinicians (`/trainers/[slug]`).
- **Canonical Legacy Redirects**: Configures nine permanent redirects in `next.config.ts` (`/memberships`, `/coaches`, `/faq`, `/visit`, `/classes`, `/letters`, `/home`, `/index`, `/index.html`).

### Weekly Timetable & Optional AI Planner
- **Dual-Axis Client Filtering**: Filters a curated catalog of 18 weekly sessions (`data/scheduleCatalog.ts`) by day (`Mon`–`Sun`) and category (`Strength`, `Conditioning`, `Yoga & Mobility`, `Martial Arts`), showing room location, coach, level, and pre-filled pass/enquiry actions.
- **Grounded Gemini Weekly Planner (`POST /api/timetable-plan`)**: Accepts natural-language availability or quick preset prompts, queries `@google/genai` on the server (`gemini-4-hydrogen` with automatic retry and `gemini-3.1-flash-lite` fallback on transient capacity errors), restricts output strictly to verified `TIMETABLE_SESSIONS` IDs via structured JSON schema, highlights matching rows in the schedule, and applies the suggested goal and tier directly to the visit form.

### Progressive Slide-Over Drawers & Role-Accurate CTAs
- **URL-Synced Homepage Drawers**: Selecting a discipline card or coach portrait on `/` opens a slide-over `DisciplineDrawer` or `TrainerDrawer` while pushing `/training/[slug]` or `/trainers/[slug]` to browser history, supporting deep linking and full static page reloads.
- **Service-Specific Booking Language**: Displays `Book free first visit` or `Book free session` for open strength floor access, group classes, and martial arts, while switching cleanly to `Enquire or book visit` across 1:1 personal training, osteopathy, and sports physiotherapy profiles so separately billed appointments are never labeled as free sessions.

### Memberships, First-Visit Guide & FAQ Directory
- **Membership Ledger & Comparison Matrix**: Compares rolling monthly tiers (`£35`, `£60`, and `£75`), the `£40` 10-visit Flexi Pass, `£10` Day Pass, and Free First Day Pass across a structured ledger table and four scenario cards.
- **First-Visit Arrival & Etiquette Tabs**: Outlines reception check-in, kit rules, loan gear policies, and interactive room etiquette tabs for the Strength Floor, Small-Group Classes, and Martial Arts Mats.
- **Categorized FAQ Coverage**: Pairs a 5-question homepage accordion with a dedicated `/questions` directory of 13 questions filterable across six categories (`Membership`, `First Visit`, `Classes & Timetable`, `Strength Floor`, `Martial Arts`, `Therapies`).

### Reception Pass & Clinic Enquiry Flow (`POST /api/lead`)
- **Client & Server Validation**: Validates visitor name, email address, training goal, and plan selection before generating a 14-day `E2-XXXX` reception reference code with clipboard copy support and a confirmation dialog (`ConfirmDialog`) prior to resetting.
- **Context-Aware Confirmation Copy**: Adapts form copy and API responses when the visitor selects `Physiotherapy or osteopathy` or `Personal training (1 : 1)` to clarify that practitioner fees are arranged directly rather than billed online.

---

## Technology Stack

| Layer | Technology | Version / Notes |
| --- | --- | --- |
| Core Framework | Next.js (App Router) | `^16.5.0` (`standalone` output, `reactStrictMode: true`) |
| UI Runtime | React & React DOM | `^19.2.1` |
| Language | TypeScript | `5.9.3` (`strict` compiler config) |
| Styling | Tailwind CSS | `^4.3.5` (`@tailwindcss/postcss`, `clsx ^2.1.1`, `tailwind-merge ^3.3.1`) |
| Typography | `next/font/google` | `Fraunces`, `Archivo`, `IBM Plex Mono` |
| Animation & Icons | Motion & Lucide React | `motion ^12.23.24` (`motion/react`), `lucide-react ^0.553.0` |
| Server AI SDK | Google Gen AI SDK | `@google/genai ^3.6.1` (used strictly inside `app/api/timetable-plan`) |
| Linting | ESLint | `9.39.1` with `eslint-config-next ^16.5.0` |

---

## Design Philosophy and Implementation

- **Editorial Broadsheet System**: Built on a warm limestone canvas (`#F3F1EA`), deep charcoal ink (`#16150F`), archival stone muted labels (`#6E6A5E`), subtle paper grain (`opacity: 0.045`), and restrained vermilion (`#E44E12`) reserved for indices, active filters, and key actions.
- **Typographic Pairing**: Uses `Fraunces` (regular and italic) for display headlines, `Archivo` for body copy, and `IBM Plex Mono` with `tabular-nums` for times, coordinates, prices, and section numbering (`01`–`08`).
- **Strict Server / Client Separation**: `app/layout.tsx`, `app/page.tsx`, `HeroCover`, `EthosSection`, `LettersSection`, `Footer`, and subpage wrappers execute as Server Components. `'use client'` is isolated to interactive components such as `Navbar`, `WeeklyTimetable`, `MembershipsSection`, `FaqSection`, `QuestionsDirectory`, `FirstVisitEtiquetteTabs`, `VisitSection`, and dynamically imported drawers (`next/dynamic`).
- **Fluid Responsive Layout**: Fluid `clamp()` scales headline sizes and horizontal gutters cleanly from `375px` mobile viewports to `1440px` desktops (`overflow-x: clip`), placing wide comparison tables inside explicit horizontal scroll containers.

---

## Project Structure

```text
.
├── app/                         # Next.js App Router routes, metadata generators, and API handlers
│   ├── api/
│   │   ├── lead/route.ts        # POST endpoint validating enquiries and issuing E2-XXXX codes
│   │   └── timetable-plan/      # Server-only Gemini endpoint grounded to TIMETABLE_SESSIONS
│   ├── contact/                 # Dedicated reception pass & clinic enquiry page
│   ├── ethos/                   # Gym philosophy, five spaces breakdown, operating code
│   ├── first-visit/             # Arrival timeline, kit rules, and room etiquette tabs
│   ├── membership/              # Rolling monthly tiers, passes, and comparison matrix
│   ├── questions/               # Full 13-question filterable FAQ directory
│   ├── timetable/               # Interactive 18-session timetable and weekly mix planner
│   ├── trainers/                # Team directory and static /trainers/[slug] pages
│   ├── training/                # Discipline index and static /training/[slug] pages
│   ├── opengraph-image.tsx      # Dynamic OG image route (+ twitter-image, icon, apple-icon)
│   ├── sitemap.ts & robots.ts   # Dynamic XML sitemap and crawler directives
│   ├── layout.tsx & page.tsx    # Root HTML document shell and editorial homepage
│   └── globals.css              # Tailwind v4 theme variables, keyframes, reduced-motion rules
├── components/                  # 25 modular Server and Client UI components
├── data/                        # Typed catalog modules (gymData, scheduleCatalog, expandedContent)
├── docs/screenshots/            # Captured desktop and mobile UI screenshots for documentation
├── lib/                         # Server Gemini helper, SEO metadata builder, site URL & scroll utils
├── src/assets/images/           # Local gym floor, discipline, and trainer photography assets
├── .env.example                 # Environment variable template (GEMINI_API_KEY, APP_URL)
└── next.config.ts               # Image formats, canonical redirects, and security headers
```

---

## Installation and Local Development

### Prerequisites

- **Node.js** `20.x` or newer
- **npm** (bundled with Node.js)

### Setup Steps

1. **Clone the repository**

   ```bash
   git clone https://github.com/<your-username>/the-hidden-gym-shoreditch.git
   cd the-hidden-gym-shoreditch
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables (optional)**

   Copy `.env.example` to `.env.local`:

   ```bash
   cp .env.example .env.local
   ```

   | Variable | Required | Description |
   | --- | --- | --- |
   | `GEMINI_API_KEY` | Optional | Enables the AI weekly planner at `POST /api/timetable-plan`. All pages, timetable filters, and `POST /api/lead` work without it. |
   | `APP_URL` | Optional | Public origin used for `metadataBase`, `sitemap.xml`, `robots.txt`, and `allowedDevOrigins`. Defaults to `http://localhost:3000`. |

4. **Start the development server**

   ```bash
   npm run dev
   ```

   Visit [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts & Checks

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run lint` | Run ESLint across the codebase (`eslint .`) |
| `npx tsc --noEmit` | Run strict TypeScript type-checking |
| `npm run build` | Build the production Next.js bundle (`standalone`) |
| `npm run start` | Serve the compiled production build |
| `npm run clean` | Clear cached Next.js build output (`next clean`) |

*Note: No automated unit or end-to-end test runner is configured in `package.json`.*

---

## Accessibility, Performance, and SEO

- **Accessibility**: Includes a keyboard skip-to-main-content link, semantic `<header>`, `<nav>`, `<main>`, and `<footer>` landmarks, `aria-expanded` / `aria-controls` / `aria-pressed` states on accordions and filters, `Tab` focus trapping and `Escape` dismissal inside portal drawers and confirmation dialogs, `requestAnimationFrame` focus return on close, `:focus-visible` outlines, and `prefers-reduced-motion` support across CSS keyframes and `motion/react` transitions.
- **Performance**: Statically pre-renders all 11 discipline and trainer slug pages at build time, converts local photography via Next.js `<Image>` (`image/avif` and `image/webp`), lazy-loads slide-over drawers via `next/dynamic`, and configures `output: 'standalone'`.
- **SEO & HTTP Security Headers**: Exports per-route metadata, dynamic Open Graph (`opengraph-image.tsx`), Twitter (`twitter-image.tsx`), and app icon routes, dynamic `sitemap.xml` and `robots.txt`, Schema.org JSON-LD graphs (`WebSite`, `ExerciseGym`, `BreadcrumbList`, `FAQPage`), and HTTP headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-DNS-Prefetch-Control`, `poweredByHeader: false`).

---

## Project Status and Limitations

- **Version & Build State**: Portfolio concept `v0.1.0`, compiling cleanly with ESLint (`npm run lint`), TypeScript (`npx tsc --noEmit`), and Next.js production builds (`npm run build`).
- **Stateless Lead Handling**: `POST /api/lead` validates requests and issues deterministic-format `E2-XXXX` reception references, but does not persist submissions to a database or dispatch transactional emails.
- **Static Class Catalog**: Weekly sessions (`18` classes across five physical spaces) are sourced from typed local data (`data/scheduleCatalog.ts`) rather than live booking software or a headless CMS.
- **AI Planner Key Requirement**: `POST /api/timetable-plan` returns HTTP `503` with a user-facing fallback message when `GEMINI_API_KEY` is unset; all other filtering and booking flows remain unaffected.
- **Automated Testing**: Manual visual and build checks were used; no automated unit or browser test suite is included yet.

---

## Future Improvements

- Persist `/api/lead` submissions to a database with automated email delivery for reception pass codes and clinic enquiries.
- Add Playwright end-to-end tests covering timetable filtering, drawer URL synchronization, form validation states, and mobile navigation.
- Connect timetable sessions and coach availability to a lightweight headless CMS for non-developer schedule updates.

---

## Additional Information

- **Browser Compatibility**: Built for modern evergreen browsers supporting CSS Grid, Flexbox, `clamp()`, Tailwind v4 CSS variables, and ES2017+ JavaScript (Chrome, Firefox, Safari, Edge).
- **Licensing**: No `LICENSE` file is currently present in this repository; all layout code, copy, and editorial architecture are shared strictly as an independent portfolio demonstration.
