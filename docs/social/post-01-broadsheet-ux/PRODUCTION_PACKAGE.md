# The Hidden Gym · Creative Strategy & Post #1 Production Package

> **Disclosure & Ground Truth Policy**: **The Hidden Gym** is an independent portfolio concept representing a fictional gym in Shoreditch, London E2. All coaches, credentials, member letters, and facility statistics are illustrative. Every technical and functional statement below has been verified directly against the codebase and live local server (`http://localhost:3000`).

---

## Phase 1 · Independent Project Audit

### 1.1 Architecture & Implementation Overview
- **Stack**: Next.js `16.5.0` App Router (`standalone` output), React `19.2.1`, TypeScript `5.9.3` (strict), Tailwind CSS `4.3.5`, Motion (`motion/react` `12.23.24`), Lucide Icons (`0.553.0`), and Google Gen AI SDK (`@google/genai` `3.6.1`).
- **Route Depth (20 Rendered HTML Pages + 2 API Handlers)**:
  - **9 top-level pages**: `/`, `/ethos`, `/training`, `/timetable`, `/membership`, `/trainers`, `/first-visit`, `/questions`, `/contact`.
  - **11 statically pre-rendered dynamic pages (`generateStaticParams`)**: 5 discipline pages (`/training/[slug]`) and 6 trainer/clinician pages (`/trainers/[slug]`).
  - **9 permanent legacy redirects** in `next.config.ts`: `/home`, `/index`, `/index.html`, `/memberships`, `/coaches`, `/faq`, `/visit`, `/classes`, `/letters`.
  - **Metadata & Structured Data**: Dynamic Open Graph & Twitter card image generators, SVG vector icons, `sitemap.xml`, `robots.txt`, and Schema.org JSON-LD (`WebSite`, `ExerciseGym`, `BreadcrumbList`, `FAQPage`).
- **Server / Client Separation**: Static layout and editorial sections (`HeroCover`, `EthosSection`, `LettersSection`, `Footer`, subpage shells) stay on the server; `'use client'` is isolated to interactive filters, drawers (`next/dynamic`), accordions, etiquette tabs, and forms.

### 1.2 Visual Design Audit
- **What Works Exceptionally Well**:
  - **Broadsheet Visual Identity**: Warm limestone paper (`#F3F1EA`), deep charcoal ink (`#16150F`), archival stone (`#6E6A5E`), subtle SVG paper grain (`0.045`), and sharp vermilion (`#E44E12`) reserved strictly for indices (`01`–`08`), active states, and key emphasis. It rejects dark-mode neon gym clichés immediately.
  - **Typographic Authority**: `Fraunces` (regular + italic serif) paired with `Archivo` body copy and `IBM Plex Mono` (`tabular-nums`) for times, coordinates (`51.5245° N, 0.0751° W`), prices, and pass codes.
  - **Desktop & Mobile Restraint**: Fluid `clamp()` gutters scale cleanly across `1440×900` and `390×844` with zero horizontal overflow (`overflow-x: clip`), while the wide membership comparison table uses an explicit horizontal scroll container.
- **Weak Spots & Capture Watch-Outs**:
  - **Hover Peeks Are Desktop-Only**: The tilted portrait preview on Training Index rows (`lg:block`) works cleanly on desktop hover, not touch screens. Record that beat on desktop.
  - **Timetable Above-the-Fold Framing**: On `1440×900`, the AI Weekly Planner sits above the filter row, pushing the first class row near the fold. Scroll ~185px when framing `/timetable` so both the planner and live classes appear together.
  - **Drawer Bottom CTA Fold**: Inside `DisciplineDrawer` (e.g., `Therapies`), the `Enquire or book visit` CTA sits near the bottom of the panel—scroll inside the drawer when recording so the CTA is clearly legible.
  - **Production Capture Rule**: Always record against `npm run build && npm run start` (or hide dev indicator chrome) so no floating `N` badge appears in corner frames.

### 1.3 Verified Live Functionality Matrix

| Feature | Tested Behavior | Verification Status | Honest Framing for Social Content |
| --- | --- | --- | --- |
| **Multi-page routing & redirects** | All 12 sampled GET routes return `200`; 9 legacy routes redirect permanently | **Live & Working** | Real multi-page architecture with clean URL structure |
| **Desktop hover & URL-synced drawers** | Clicking `Therapies` opens `DisciplineDrawer`, pushes `/training/therapies`, `Escape` restores `/` | **Live & Working** | Progressive enhancement: fast drawer on home, full static page on reload |
| **Role-accurate booking CTAs** | Strength/Classes/Martial Arts show `Book free first visit`; PT/Osteo/Physio show `Enquire or book visit` | **Live & Working** | Conversion UX aligned to real business pricing rules |
| **Dual-axis 18-class timetable** | Filters 18 curated classes across 7 days & 4 categories (`Martial Arts` verified live) | **Live with Static Catalog** | Curated local data (`18` sessions), not external booking software |
| **Gemini Weekly Mix Planner** | `POST /api/timetable-plan` returned `200 OK` JSON constrained to verified `sessionId`s | **Live Server AI (`@google/genai`)** | Working structured-output AI recommender (requires `GEMINI_API_KEY`; returns `503` safely if unset) |
| **Reception Pass & Clinic Enquiry Form** | `POST /api/lead` returns `201`, validates fields, issues 14-day `E2-XXXX` code & role-specific copy | **Stateless Validation Prototype** | Working front-end + API validation UX; does **not** store in a DB or send automated emails |
| **Mobile navigation drawer (`390×844`)** | Focus-trapped portal drawer opens cleanly; `0px` horizontal overflow verified | **Live & Working** | Accessible responsive navigation |

---

## Personal Brand Visual & Audio System

- **Studio Frame Wrapper**:
  - **Background Matte**: Warm charcoal studio backdrop (`#11100C`) or warm stone paper (`#EBE7DC`) depending on slide contrast, keeping **The Hidden Gym** `#F3F1EA` captures crisp against a clean 1px border (`rgba(255,255,255,0.14)` on dark matte / `rgba(22,21,15,0.18)` on light matte).
  - **Header & Footer Metadata**: Top-left mono label (`CASE STUDY · 01`), top-right service pillar (`WEB DESIGN & UX`), subtle `1px` hairline rule. Zero glowing pills, zero stock device shadows, zero random gradients.
  - **Typography Pairing**: Use `Fraunces` (or `Instrument Serif` / `Playfair Display`) for concise editorial slide headlines, `IBM Plex Mono` for technical/business annotations, and `Archivo` (or `Inter`) for readable body lines.
- **AI Voiceover System (Zero Self-Recording)**:
  - **Recommended AI Voice Setup**: ElevenLabs (*"George"* or *"Charlie"* — calm British conversational cadence, `Stability: 55%`, `Similarity: 75%`, `Style: 15%`) or CapCut Pro's calm editorial narrative voice (`1.0x` speed—avoid high-energy "viral TikTok" voices).
  - **Subtitle Styling**: Clean sans-serif (`Archivo SemiBold` or `Inter Medium`), `34pt–38pt`, off-white `#F3F1EA` with subtle dark pill-free drop readability or `#16150F` inside a clean flat `#F3F1EA` lower-third strip, placed strictly in the middle-safe band (`y: 1280–1480px` on `1080×1920`).

---

## Phase 2 · Prioritized 10-Post Content Roadmap

| # | Working Title | Main Angle | Platform & Format | Target Audience | Primary Objective | Visual Potential | Priority & Why | Reusability |
|---|---|---|---|---|---|---|---|---|
| **1** | **Why I ditched dark neon templates for a broadsheet gym site** | Design direction + role-accurate booking UX | **IG Reel (Primary) + LinkedIn Case Breakdown** | Independent gym, studio & clinic owners | Credibility + Enquiries | High contrast light-paper UI, hover portrait peek, `E2-XXXX` pass confirmation | **#1** — Strongest immediate visual contrast and business UX lesson | Carousel + portfolio hero clip |
| **2** | **An AI class planner that never invents fake classes** | Grounded Gemini JSON schema locked to real timetable IDs | **LinkedIn Case Study + IG Reel Demo** | Founders curious about practical AI automation | AI Authority + Leads | Typing real schedule constraints -> verified sessions lighting up in timetable | **#2** — Proves real `@google/genai` engineering without hype | Technical LinkedIn PDF + short demo clip |
| **3** | **5 UX details that separate custom sites from templates** | Honest fees, comparison matrix, arrival guide, role CTAs, pass codes | **IG Carousel (7 slides)** | Small business owners comparing designers | Education + Saves | Clean cropped UI comparisons from 5 inner routes | **#3** — Highly saveable educational asset | LinkedIn document carousel |
| **4** | **Slide-over drawers that keep real shareable URLs** | Progressive `pushState` drawers backed by static pages | **IG Reel (20s) + LinkedIn Short Post** | Marketing leads & founders | Technical Credibility | Clicking Training row -> URL updates -> refreshing still loads full page | **#4** — Visually slick UX pattern easy to grasp | LinkedIn GIF/video post |
| **5** | **Why "Book a free session" on a clinic page breaks trust** | Matching CTA wording to how services are actually billed | **LinkedIn Text + Annotated Screenshots** | Health clinics, PTs, service founders | Business Credibility | Side-by-side `Strength Floor` CTA vs `Therapies` CTA + adapted enquiry form | **#5** — Sharp commercial thinking with zero jargon | IG single-topic mini carousel |
| **6** | **How to show pricing without losing people in fine print** | Transparent rolling ledger + interactive pass lines + scenario selector | **IG Carousel (6 slides)** | Subscription & membership businesses | Education + Enquiries | `£35 / £60 / £75` ledger + dotted pass rows + comparison table | **#6** — Directly answers a universal SMB headache | LinkedIn carousel |
| **7** | **Designing an 18-class timetable for a 390px phone** | Responsive grids, horizontal scroll matrices, focus-trapped mobile drawer | **IG Reel (22s)** | Business owners whose traffic is 70%+ mobile | Portfolio + Reach | Split desktop vs mobile capture + smooth filter taps | **#7** — Proves craft on mobile viewports | LinkedIn mobile UX post |
| **8** | **The "First Visit" page: removing walk-in anxiety online** | Step-by-step arrival guide & interactive room etiquette tabs | **LinkedIn Post + Screenshots** | Local fitness, hospitality & studio owners | Business Value | 4-step arrival sequence + Strength/Classes/Mats tabs | **#8** — Shows UX empathy beyond aesthetics | IG Story highlight |
| **9** | **What happens when a site separates static speed from live tools** | Plain-English explanation of Server vs Client boundaries in Next.js | **LinkedIn Insight Post** | Founders investing in redesigns / SEO | Technical Authority | Simple diagram + fast page transition clip | **#9** — Explains technical architecture in business terms | Newsletter / proposal snippet |
| **10** | **Auditing my own concept site: 3 contradictions I fixed** | Aligning 4 vs 5 rooms, clinic CTAs, and matching class counts across routes | **IG Carousel + LinkedIn Reflection** | Clients who value rigor & QA | Trust + Differentiation | Before/after copy annotations across `/ethos` and `/training` | **#10** — Rare behind-the-scenes honesty | Portfolio case study note |

---

## Phase 3 · Complete Production Package — Post #1

### 3.1 Content Concept
- **Title**: *Why I ditched dark neon templates for a print-broadsheet gym site (and fixed the booking UX while I was at it)*
- **Central Message**: A good local business website shouldn't look like every other template in its industry—and its booking flow should match how the business actually operates, with zero friction or misleading promises.
- **Why Someone Stops & Engages**: Opening on a bright, newspaper-inspired `#F3F1EA` gym website immediately breaks scrolling fatigue against dark-mode gym feeds, then hooks business owners with concrete UX proof (hover interaction, honest clinic vs free-pass CTAs, and an instant 14-day reception code).
- **Truthfulness Note**: Clearly identify *The Hidden Gym* as an independent concept build and note that the `E2-XXXX` pass generator demonstrates front-end + API validation UX without live CRM/email persistence.

### 3.2 Format & Structure
- **Primary Format (Instagram)**: `9:16` (`1080×1920`) **27-second AI-voiced screen-recording Reel** inside the consistent studio matte frame.
- **Companion Format (LinkedIn)**: **Case-Breakdown Post** accompanied by **4 clean cropped desktop/mobile images** from `docs/social/post-01-broadsheet-ux/raw/` (or assembled in a clean 4-image grid / 5-slide `1200×1500` PDF).

### 3.3 Exact Asset Capture Checklist & Recording Shot List

> **Prep Before Recording**: Run `npm run build && npm run start` (or keep `nextjs-portal` hidden) so the preview has zero Next.js dev badges in the bottom-left corner. Clear browser bookmarks bar, set zoom to `100%`, and record in OBS at `60fps`.
> **Verified Raw Reference Captures Already Saved**: Inspect `docs/social/post-01-broadsheet-ux/raw/01-desktop-hero.png`, `03-desktop-therapies-drawer.png`, `03b-desktop-therapies-cta.png`, `04-desktop-pass-confirmed.png`, `05-mobile-hero.png`, and `06-desktop-membership.png` to match exact framing.

| Time | Route & Viewport | Exact Browser Action | Visual Result | On-Screen Kinetic Text |
|---|---|---|---|---|
| **0.0–3.5s** | `/` (`1440×900`) | Hold on full hero (`0px` scroll), let the subtle floor photo breathing motion play, then scroll gently through the marquee ticker | Warm limestone paper hero, `Fraunces` italic headline, live ticker | *"Most gym sites look identical."* / *"So I built this instead."* |
| **3.5–8.0s** | `/#ethos` -> `/#training` (`1440×900`) | Scroll smoothly past Ethos stats into **02 Training Index**; hover cursor slowly across `Strength Floor` (`N°01`) | Row inverts to deep charcoal ink and reveals the tilted portrait peek card | *"Editorial hierarchy, not neon noise"* |
| **8.0–13.5s** | `/#training` -> `/training/therapies` (`1440×900`) | Click `Therapies` (`N°05`); pause 1s as drawer slides in and URL updates; scroll inside drawer to bottom CTA | Slide-over panel blurs background, URL switches to `/training/therapies`, shows **`ENQUIRE OR BOOK VISIT →`** | *"Honest CTAs: free trial vs paid clinic"* |
| **13.5–18.5s** | `/membership` (`1440×900`) | Cut to `/membership` (`150px` scroll) showing `£35`, `£60`, `£75` ledger + dotted pass rows; click `First visit: Free Day Pass` | Crisp three-column ledger + featured charcoal tier + dotted line selection | *"Transparent pricing, zero guesswork"* |
| **18.5–23.5s** | `/contact` (`1440×900`) | Pre-filled name (`Alex`) + email (`alex@example.com`), click `Send my free day pass`; hold on **`E2-XXXX`** code card | Smooth loading spinner -> instant **`FREE PASS RESERVED`** card with 14-day reception code | *"20-second pass validation flow"* |
| **23.5–27.0s** | `/` (`390×844` mobile) | Cut to crisp mobile capture (`05-mobile-hero.png`) paired beside desktop hero inside studio frame | Zero horizontal overflow, crisp `Fraunces` scale, high-contrast buttons | *"Concept build · Next.js + TypeScript"* |

### 3.4 Visual Creative Direction (Studio Frame Specs)
- **Reel Canvas (`1080×1920`)**:
  - Background: `#11100C` (deep archival charcoal matte).
  - Top bar (`y: 120px`, `x: 72px–1008px`): Left mono label `CASE STUDY 01` (`#E44E12`, `IBM Plex Mono 22pt`), right label `THE HIDDEN GYM · SHOREDITCH CONCEPT` (`#F3F1EA` at 65% opacity).
  - Browser Frame (`y: 230px–960px`, width `960px` centered, `x: 60px`): Desktop `16:10` (`1440×900` scaled cleanly to `960×600`) inside a crisp `1px solid rgba(243,241,234,0.18)` hairline border—no fake Mac window dots, no drop shadow.
  - Subtitle & Kinetic Safe Zone (`y: 1030px–1380px`): Clean centered or left-aligned subtitles (`Archivo Medium`, `40pt`, `#F3F1EA`, max 2 lines) sitting cleanly above Instagram's bottom caption/UI obstruction zone (`y > 1440px` kept clear).
  - Closing Split (`23.5–27.0s`): Place `1440×900` desktop hero (`width: 660px`) left + `390×844` mobile hero (`width: 240px`) right side by side with a `24px` gap.

### 3.5 Exact Written Copy

#### A. AI Voiceover Script (~62 words · ~25 seconds at calm 1.0x pace)
> *(0.0s)* Most local gym websites look the exact same: dark backgrounds, neon accents, and buried pricing.
> *(4.0s — pause 0.3s)* For this independent gym concept in Shoreditch, I went the opposite direction—an editorial broadsheet built around calm clarity.
> *(9.0s — pause 0.3s)* Clicking any discipline opens a shareable drawer, and CTAs stay honest: free first visits for the gym floor, and proper enquiry paths for paid osteopathy.
> *(16.5s — pause 0.3s)* Rolling monthly plans sit upfront, leading straight into a twenty-second reception pass validation flow.
> *(23.5s)* Clean design only works when the customer journey matches reality.

*(AI Voice Pronunciation Notes: Pronounce "Shoreditch" clearly; keep pauses natural at slashes/em-dashes; avoid rising "hype" pitch on the last sentence.)*

#### B. Instagram Reel Cover & Caption
- **Reel Cover Text (`1080×1920` center-cropped `1080×1350` safe)**: Small top mono kicker `01 · PORTFOLIO CONCEPT`, bold `Fraunces` headline `Why I ditched dark neon gym templates.`, showing `01-desktop-hero.png` framed cleanly below.
- **Instagram Caption**:
  > Most service businesses end up with websites that look like every competitor in their postcode—dark templates, buried pricing, and vague "Book Now" buttons that confuse customers.
  >
  > For this independent Shoreditch gym concept (**The Hidden Gym**), I wanted the site to feel like a calm London print broadsheet while making the customer journey unmistakable:
  >
  > 01 · Warm limestone paper (`#F3F1EA`) and editorial serif typography instead of generic fitness tropes.
  > 02 · Hover previews and URL-synced drawers that still load as full standalone pages.
  > 03 · Role-accurate booking flows: open gym and classes offer a free 14-day reception pass code (built as a validation prototype), while 1:1 personal training and osteopathy shift clearly to direct clinic enquiries.
  >
  > Built with Next.js App Router, TypeScript, and Tailwind CSS.
  >
  > Which detail makes the biggest difference to you as a customer—cleaner pricing upfront, or clearer booking steps?
  >
  > #webdesign #uxdesign #nextjs #smallbusinesswebsite #websiteredesign #freelancewebdeveloper #editorialdesign

#### C. Companion LinkedIn Post (Ready to Publish + 4-Image Carousel/Grid)
- **Attach**: Upload `01-desktop-hero.png`, `03b-desktop-therapies-cta.png`, `06-desktop-membership.png`, and `04-desktop-pass-confirmed.png` from `docs/social/post-01-broadsheet-ux/raw/` (or frame them in the studio matte `1200×1500` template).
- **Copy**:
  > When a small business invests in a website, the easiest trap is copying what every competitor's template already looks like.
  >
  > For an independent portfolio concept I designed and built—**The Hidden Gym**, a fictional strength gym, martial arts club, and injury clinic in Shoreditch—I intentionally avoided dark-mode neon fitness clichés. Instead, the site is structured like a calm London print broadsheet:
  >
  > 1. **Hierarchy before decoration**
  > Warm limestone paper, ink typography, and numbered sections (`01` through `08`) guide visitors through ethos, training spaces, timetable, transparent rolling pricing, and coaches without visual noise.
  >
  > 2. **CTAs that tell the truth**
  > One detail business owners often overlook: if your services are billed differently, your buttons shouldn't say the same thing. Open gym floor access and group classes route into a **Free First Day Pass** flow, while osteopathy, physiotherapy, and 1:1 coaching automatically switch to **"Enquire or book visit"** with clear copy noting fees are agreed directly with the practitioner.
  >
  > 3. **Friction-free enquiry prototype**
  > Rather than forcing visitors through a multi-step checkout, the visit form validates input on both client and server and generates an instant 14-day reception pass code (`E2-XXXX`) as a working UX prototype (stateless API validation, ready to wire into CRM or email automation in production).
  >
  > Good web design isn't just picking nicer fonts—it's making sure the interface matches how the business actually earns trust in person.
  >
  > For anyone running a service business: what is the one page on your current website that causes the most customer confusion?

### 3.6 Step-by-Step Assembly & Export Instructions (CapCut + Figma/Canva)
1. **Generate AI Audio First**: Paste Section 3.5A into your chosen AI TTS tool, export `voiceover.wav` or high-bitrate `.mp3`, and trim dead air only where needed—keep the `0.3s` breath pauses intact.
2. **Record 6 Raw Browser Clips**: Follow Section 3.3 using OBS (`1440×900` capture + `390×844` mobile DevTools capture at `100%` zoom, `60fps`).
3. **Assemble in CapCut (`1080×1920`, `60fps`)**:
   - Create a `#11100C` background track spanning `27.0s`.
   - Add your top studio header text (`CASE STUDY 01` + `THE HIDDEN GYM`) cleanly across `y: 120px`.
   - Lay clips 1–6 onto Track 2, scaled to `960px` wide (`x: 60px, y: 230px`), adding a crisp `1px` light hairline border around the frame.
   - Use hard cuts on voiceover beat changes (avoid bouncy zoom/spin transitions). Add a subtle `0.15s` cross-dissolve only when opening the `Therapies` drawer or closing split screen.
   - Sync AI voiceover on Audio Track 1, add a subtle ambient acoustic/electronic bed at `-24 dB` underneath, and generate/style captions in `Archivo` / `Inter` at `y: 1120px` (above Instagram's lower UI overlay).
4. **Export Settings**: `1080×1920` (`9:16`), `60fps`, `MP4 (H.264)`, recommended/high bitrate (`15–20 Mbps`).

### 3.7 Pre-Publish Quality & Credibility Checklist
- [ ] Every browser frame is clear of localhost dev chrome (`N` bubble hidden or recorded via `npm run build && npm run start`).
- [ ] Reel caption and LinkedIn post clearly state that *The Hidden Gym* is an independent portfolio concept and frame the `E2-XXXX` pass generator accurately as a validation prototype.
- [ ] Subtitles sit strictly inside `y: 1030px–1380px` so Instagram's handle, caption, and audio bar never overlap text.
- [ ] Cover frame (`1080×1920`) reads cleanly when center-cropped to `4:5` (`1080×1350`) on your Instagram profile grid.
