# The Hidden Gym

An editorial multi-page web application for **The Hidden Gym**, a fictional independent strength gym, martial arts dojo, and injury rehabilitation clinic tucked off Redchurch Street in Shoreditch, London E2. Built with Next.js App Router, TypeScript, and Tailwind CSS v4, the site combines calm print-inspired typography with practical interactive tools for exploring classes, comparing transparent month-to-month pricing, meeting the coaching team, and claiming a reception pass or clinic enquiry code.

This repository is an independent website concept created for freelance web development portfolio purposes, structured and engineered as a complete production-ready codebase.

---

## Key Features

### Multi-Page Editorial Architecture
- **Dedicated App Router Routes**: Combines a cohesive editorial homepage (`/`) with standalone pages for gym philosophy (`/ethos`), training disciplines (`/training` and `/training/[slug]`), the weekly schedule (`/timetable`), memberships (`/membership`), trainers (`/trainers` and `/trainers/[slug]`), a first-visit arrival guide (`/first-visit`), FAQs (`/questions`), and reception bookings (`/contact`).
- **Permanent Legacy Redirects**: Routes legacy paths such as `/memberships`, `/coaches`, `/faq`, `/visit`, `/classes`, `/letters`, `/home`, and `/index.html` cleanly to their canonical destinations in `next.config.ts`.

### Interactive Timetable & Weekly Planner
- **Dual-Axis Schedule Filtering**: Filters all 18 weekly sessions across day of the week (`Mon`–`Sun`) and category (`Strength`, `Conditioning`, `Yoga & Mobility`, `Martial Arts`), displaying studio space, level, duration, coach, and an instant action link into the visit form.
- **Gemini-Powered Weekly Mix Planner**: Allows visitors to enter natural-language schedule constraints or select quick preset prompts. The server route (`/api/timetable-plan`) constrains recommendations strictly to existing timetable IDs via structured JSON output, highlights recommended classes directly inside the weekly schedule, and lets visitors apply the suggested goal and tier straight to the reception form.

### Progressive Slide-Over Inspection Drawers
- **URL-Synced Discipline & Coach Drawers**: Selecting a discipline or trainer opens an accessible slide-over detail drawer while updating browser history (`/training/[slug]` or `/trainers/[slug]`) so users can share or reload any profile directly as a full statically generated server page.
- **Role-Accurate Booking CTAs**: Automatically tailors action buttons based on service type: `Book free first visit` or `Book free session` for open strength floor access, group classes, and martial arts, and `Enquire or book visit` for individually booked 1:1 personal training, osteopathy, and sports physiotherapy.

### Memberships, First-Visit Guide & FAQ Directory
- **Membership Comparison Ledger**: Presents rolling monthly plans (`£35` to `£75`), `£40` 10-visit Flexi Passes, `£10` Day Passes, and the Free First Day Pass inside a side-by-side comparison table alongside four scenario-based recommendation cards.
- **First-Visit Etiquette Tabs**: Walks newcomers through arrival steps, kit and loan gear policies, and interactive room etiquette tabs for the Strength Floor, Small-Group Classes, and Martial Arts Mats.
- **Categorized FAQ Accordion**: Groups 13 practical questions across six filterable topics (`Membership`, `First Visit`, `Classes & Timetable`, `Strength Floor`, `Martial Arts`, `Therapies`) with direct links to related pages.

### Reception Pass & Enquiry Flow
- **Context-Aware Lead Capture (`POST /api/lead`)**: Validates name, email, training focus, and pass/plan selection on both client and server, then generates an instant `E2-XXXX` reception reference valid for 14 days with copy-to-clipboard support and a confirmation dialog before resetting.
- **Tailored Enquiry Messaging**: Adapts form headings, submit labels, and server confirmation copy when visitors enquire about osteopathy, physiotherapy, or 1:1 personal training so clinic and private coaching enquiries are never misrepresented as free clinical sessions.

### SEO, Metadata & Visual Assets
- **Dynamic Metadata Routes**: Generates route-scoped Open Graph and Twitter social cards (`opengraph-image.tsx`, `twitter-image.tsx`), custom vector icons (`icon.tsx`, `apple-icon.tsx`), XML sitemap (`sitemap.ts`), and `robots.txt` rules.
- **Structured Data (JSON-LD)**: Embeds `WebSite`, `ExerciseGym`, `BreadcrumbList`, and `FAQPage` Schema.org graphs across the homepage and key subpages.

---

## Technology Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js `^16.5.0` (App Router, `standalone` output) |
| UI Runtime | React `^19.2.1`, React DOM `^19.2.1` |
| Language | TypeScript `5.9.3` (strict mode) |
| Styling | Tailwind CSS `^4.3.5` (`@tailwindcss/postcss`), `clsx`, `tailwind-merge` |
| Typography | `next/font/google` (`Fraunces`, `Archivo`, `IBM Plex Mono`) |
| Animation | Motion (`motion/react` `^12.23.24`) + CSS keyframe utilities |
| Icons | Lucide React `^0.553.0` |
| AI Integration | `@google/genai` `^3.6.1` (server-side route only) |
| Linting | ESLint `9.39.1` with `eslint-config-next` `^16.5.0` |

---

## Project Structure

```text
.
├── app/                      # Next.js App Router pages, metadata routes, and API endpoints
│   ├── api/
│   │   ├── lead/             # POST handler validating and issuing 14-day reception codes
│   │   └── timetable-plan/   # Server-side Gemini endpoint recommending weekly class mixes
│   ├── contact/              # Dedicated reception pass & clinic enquiry page
│   ├── ethos/                # Gym philosophy, five physical spaces breakdown, operating code
│   ├── first-visit/          # Step-by-step newcomer arrival, kit, and room etiquette guide
│   ├── membership/           # Monthly tiers, pass ledger, comparison matrix, scenarios
│   ├── questions/            # Categorized FAQ directory with FAQPage JSON-LD
│   ├── timetable/            # Full 18-class filterable timetable and weekly planner
│   ├── trainers/             # Trainer directory + statically generated /trainers/[slug] pages
│   ├── training/             # Discipline index + statically generated /training/[slug] pages
│   ├── layout.tsx            # Root HTML shell, font loaders, global metadata, skip link
│   ├── page.tsx              # Primary landing page assembling server and interactive sections
│   └── globals.css           # Tailwind v4 import, theme tokens, keyframes, reduced-motion rules
├── components/               # Reusable Server and Client UI components, drawers, tabs, and forms
├── data/                     # Strongly typed gym catalog data (disciplines, timetable, trainers, FAQs)
├── lib/                      # Shared server/client utilities (Gemini client, SEO helpers, smooth scroll)
├── src/assets/images/        # Local optimized photography assets for gym floor, disciplines, and team
├── .env.example              # Reference environment variable template
└── next.config.ts            # Next.js image optimization, redirects, and security headers
```

---

## Installation and Local Development

### Prerequisites

- Node.js `20.x` or newer
- npm (included with Node.js)

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/the-hidden-gym-shoreditch.git
cd the-hidden-gym-shoreditch
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy the example environment file to create `.env.local`:

```bash
cp .env.example .env.local
```

Available variables:

| Variable | Required | Purpose |
| --- | --- | --- |
| `GEMINI_API_KEY` | Optional (Planner only) | Enables the interactive weekly planner at `POST /api/timetable-plan`. All core pages, timetable filters, and the `POST /api/lead` form operate without it. |
| `APP_URL` | Optional | Public origin used for `metadataBase`, `sitemap.xml`, `robots.txt`, and `allowedDevOrigins`. Defaults cleanly to `http://localhost:3000`. |

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build, lint, and type-check

| Command | Purpose |
| --- | --- |
| `npm run lint` | Run ESLint across the repository (`eslint .`) |
| `npx tsc --noEmit` | Run strict TypeScript type verification |
| `npm run build` | Build the optimized Next.js production bundle |
| `npm run start` | Serve the compiled production build locally |
| `npm run clean` | Clear cached Next.js build artifacts (`next clean`) |

---

## Design and Implementation

### Visual Direction & Typography
Instead of typical dark-mode neon fitness tropes, the visual language draws from independent London print broadsheets. A warm limestone paper canvas (`#F3F1EA`) pairs with deep ink typography (`#16150F`), muted archival stone (`#6E6A5E`), and restrained vermilion (`#E44E12`) reserved strictly for primary actions and active states. Typography pairs `Fraunces` (editorial serif display headlines), `Archivo` (clean geometric body prose), and `IBM Plex Mono` (tabular schedule times, prices, coordinates, and section indices).

### Server vs. Client Separation
`app/page.tsx`, `app/layout.tsx`, static subpage shells, `HeroCover`, `EthosSection`, `LettersSection`, and `Footer` render as React Server Components. Client hydration (`'use client'`) is scoped to interactive modules: the navigation bar drawer, timetable filtering and planner, membership selectors, discipline/trainer drawers, FAQ accordions, etiquette tabs, and the validated reception form.

### Responsive Behavior & UX Details
- Fluid `clamp()` scales typography and section gutters smoothly across 375px mobile, tablet, and 1440px desktop viewports without horizontal overflow (`overflow-x: clip`).
- Wide tabular data such as the membership comparison matrix sits inside explicit `overflow-x-auto` containers while preserving crisp column alignment via `tabular-nums`.
- Interactive drawers and confirmation dialogs use React Portals, focus management (`requestAnimationFrame` return focus to trigger elements), keyboard `Escape` handling, and `Tab` focus trapping.

---

## Screenshots and Preview

Full-page rendered screenshots have not yet been committed to this repository, and no public deployment URL is configured at this stage. You can inspect every page, interactive drawer, and filter flow locally by following the development instructions above.

---

## Additional Information

- **Browser Compatibility**: Built for modern evergreen browsers supporting CSS Grid, Flexbox, `clamp()`, Tailwind v4 CSS variables, and modern ES2017+ features (Chrome, Firefox, Safari, Edge).
- **Accessibility**: Includes a keyboard skip-to-content link, semantic landmarks (`header`, `nav`, `main`, `footer`), `aria-expanded` / `aria-controls` accordion states, `aria-pressed` filter controls, high-contrast ink-on-paper ratios, visible `:focus-visible` outlines, and full `prefers-reduced-motion` support across CSS animations and `motion/react` transitions.
- **Performance**: Leverages static pre-rendering (`generateStaticParams`) for all discipline and trainer slugs, Next.js `<Image>` AVIF/WebP optimization for local assets, and dynamic code-splitting (`next/dynamic`) for slide-over inspection drawers.
- **Project Status**: Complete multi-page portfolio concept (`v0.1.0`), verified against `eslint`, `tsc --noEmit`, and `next build`.
- **Potential Extensions**: Future iterations could wire `POST /api/lead` to persistent storage or transactional email delivery, add automated end-to-end browser tests (such as Playwright), and commit production screenshots once deployed.
