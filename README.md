# Summit Roofing Co. (The Roof Report)

An independent freelance web development portfolio case study representing **Summit Roofing Co.**, a fictional residential and commercial roofing contractor serving Denver and the Colorado Front Range. Designed around the look and clarity of an architectural drawing sheet set (**The Roof Report**), the site helps homeowners and property managers evaluate roof systems, understand inspection standards, compare material lifespans, and prepare documented estimate requests.

> **Fictional Business & Portfolio Disclosure:** This application is an independent design and engineering showcase built strictly for portfolio demonstration. Company registration numbers (`CO-DEN-408291`), insurance details, sample client testimonials, ratings, inspection metrics, crew profiles, installed price bands, dispatch contact lines (`(303) 555-0192`, `dispatch@summitroof-demo.example`), and case study cost figures are illustrative benchmarks for display purposes only and do not represent a licensed contractor or verified business results.

## Table of Contents

- [Visual Preview](#visual-preview)
- [Features](#features)
- [Frontend Scope vs. External Infrastructure](#frontend-scope-vs-external-infrastructure)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Installation and Local Development](#installation-and-local-development)
- [Design and Implementation Notes](#design-and-implementation-notes)
- [Project Status](#project-status)
- [Current Limitations](#current-limitations)
- [Potential Future Improvements](#potential-future-improvements)
- [Browser Compatibility and Accessibility](#browser-compatibility-and-accessibility)

---

## Visual Preview

| Hero Elevation & 4:12 Gable Mask | Interactive 6-Layer Roof Cross-Section |
| :---: | :---: |
| ![Summit Roofing Co. desktop hero showing 4:12 clipped gable elevation photograph and interactive inspection callouts](./docs/screenshots/hero-desktop.png) | ![Interactive tar-slate 6-layer roof assembly cross-section diagram with keyboard-navigable layer controls](./docs/screenshots/roof-anatomy-desktop.png) |
| *Annotated `S-00` elevation hero pairing a `4:12` gable silhouette with clickable waterproofing callouts (`D-01` to `D-04`).* | *Dark tar-slate `S-03` cross-section allowing visitors to inspect surface, underlayment, ice barrier, flashing, ridge, and intake layers.* |

| Material Sample Boards & Pricing Context | Mobile Responsive View & Persistent Action Dock |
| :---: | :---: |
| ![Tactile roofing material sample switcher showing architectural shingle specs and longevity ranges](./docs/screenshots/materials-desktop.png) | ![Mobile viewport hero composition stacked cleanly above the persistent call and free estimate action dock](./docs/screenshots/mobile-home.png) |
| *Tactile `S-07` material sample cards comparing weight, wind resistance, fire ratings, and Front Range cost context.* | *Narrow-viewport layout preserving typographic hierarchy, index menu access, and quick estimate/dispatch controls.* |

*No public deployment URL is configured while the repository serves as a local portfolio piece. Follow the setup guide below to run and explore every page on `http://localhost:3000`.*

---

## Features

### Interactive Inspection & Comparison Experience
- **Annotated Architectural Hero (`S-00`)**: Pairs residential standing-seam roof photography inside a `4:12` gable frame with interactive callouts explaining how ridge vents, ice-and-water membranes, formed metal flashing, and soffit intake ventilation work together.
- **6-Layer Roof Assembly Explorer (`S-03`)**: Interactive schematic cross-section (`L-01` through `L-06`) that highlights each structural layer on hover, click, or keyboard navigation, explaining why hidden waterproofing details matter and linking to matching service scopes.
- **Project Contact Sheet & Inspection Lens (`S-05`)**: Filterable gallery of six Colorado Front Range case studies (`All`, `Residential`, `Commercial`, `Restoration`) arranged in staggered shingle courses, featuring a pointer-following magnification lens and grease-pencil detail markers on desktop (with a tap toggle on touch devices).
- **Material Sample Switcher & Comparison Table (`S-07` / `/materials`)**: Side-by-side buyer guide covering five systems (`Architectural Shingles`, `Standing Seam Metal`, `Natural Slate`, `Clay & Concrete Tile`, `Flat-Roof Systems`) with a one-click comparison table and illustrative Denver per-square-foot installed ranges.

### Homeowner Education & Multi-Page Navigation
- **Process & Inspection Standards (`/process`)**: Outlines the five-phase workflow (`Consultation` through `Final inspection`), four inspection methodology pillars (`INSP-01` to `INSP-04`), four daily job-site protection guarantees, and an interactive **Sample Inspection Report** viewer showing an eight-point checklist and four example field photo plates.
- **Storm Damage & Hail Claims Handbook (`/storm-claims`)**: Explains Colorado hail restoration across four chronological stages (emergency dry-in tarping through recoverable depreciation closeout), an adjuster-facing hail/wind checklist table, and UL 2218 Class 4 upgrade considerations.
- **Front Range Coverage & ZIP Lookup (`/service-areas`)**: Covers four regional corridors (`Denver Metro`, `Boulder & North`, `Foothills & Mountain`, `Northern Colorado`) alongside an interactive schematic plat map and instant client-side validation against **138** Colorado Front Range ZIP codes.
- **Consolidated Company, Crew & Trust Hub (`/about`)**: Combines company ethos, clearly labeled demonstration credentials and track-record cards, three sample client notes, and four Front Range specialist crew profiles. Traffic to `/reviews` permanently redirects (`308`) to `/about#proof`.
- **Deep Service, Case Study & FAQ Sheets**: Includes six service detail pages (`/services/[slug]`), six localized case studies with pre-work and completion imagery (`/projects/[slug]`), ten Front Range Q&As (`/faqs`), and a direct dispatch page (`/contact`).

### Estimate Preparation & Drafting Chrome
- **Guided Estimate Request Workflows (`/free-estimate` & Page CTA)**: Offers both an inline footer estimate form (`S-11`) and a dedicated two-step intake flow (accessible as an on-page drawer on `/` or standalone at `/free-estimate`) with URL query prefilling (`intent`, `service`, `zip`), validation, local previews for up to three roof photos (8 MB limit per image), clipboard text export, and prefilled email draft generation.
- **Architectural Drawing-Sheet Chrome**: Surrounds pages with a subtle hairline border, a persistent bottom-right title block displaying the active sheet code (`S-00` through `S-12`) with a scroll-synchronized marker along a `4:12` gable track, and an accessible full-screen Sheet Index menu (`11` top-level index entries).

---

## Frontend Scope vs. External Infrastructure

Because this repository is built as a client-focused frontend portfolio piece, interactive states run locally in the browser without requiring external API keys or servers:

| Capability | Implemented Frontend Behavior | Requirements for Production Backend / External Services |
| :--- | :--- | :--- |
| **Estimate Intake Forms** | Validates name, contact info, 5-digit ZIP, and service choice client-side; copies formatted scope text to clipboard and builds a `mailto:` email draft. | Server endpoint or CRM webhook to store submissions, send automated confirmation emails, and route leads to estimators. |
| **Roof Photo Attachments** | Validates image MIME types, max count (3 files), and file size (8 MB each); renders local browser previews via `URL.createObjectURL`. Passes filenames into the summary text. | Cloud object storage (such as S3 or GCS) and multipart API upload handling so actual image files transmit with inquiries (`mailto:` links cannot attach local binary files). |
| **Front Range ZIP Lookup** | Matches user input instantaneously against a curated client-side array of 138 Colorado ZIP codes and calculates a synthetic +3-day inspection slot preview. | Scheduling/dispatch API connected to real estimator calendars and regional routing zones. |
| **Credentials, Reports & Reviews** | Renders structured demonstration fixtures for sample inspection reports, ratings (`4.9` / `184`), contractor IDs, and case-study cost ranges. | Authenticated CMS or third-party review/licensing feed integration. |

---

## Technology Stack

Dependencies verified directly against `package.json`:

| Category | Packages & Versions | Role in Project |
| :--- | :--- | :--- |
| **Framework & Core Runtime** | `next` (`16.5.0`), `react` (`19.2.1`), `react-dom` (`19.2.1`), `typescript` (`5.9.3`) | Next.js App Router, Server/Client Component architecture, `standalone` output, strict TypeScript checking. |
| **Styling & Typography** | `tailwindcss` (`4.1.11`), `@tailwindcss/postcss` (`4.1.11`), `@tailwindcss/typography` (`^0.5.19`), `tw-animate-css` (`^1.4.0`), `autoprefixer` (`^10.4.21`), `postcss` (`^8.5.6`) | Tailwind CSS v4 utility pipeline paired with custom design tokens, typography rules, and `clip-path` sheet geometry; `Archivo`, `Source Serif 4`, and `IBM Plex Mono` loaded via `next/font/google`. |
| **Animation & Icons** | `motion` (`^12.23.24`), `lucide-react` (`^0.553.0`) | Smooth route transitions via `MotionConfig` (`prefers-reduced-motion` aware), crisp UI iconography, plus custom architectural SVG marks. |
| **UI Utilities** | `clsx` (`^2.1.1`), `tailwind-merge` (`^3.3.1`), `class-variance-authority` (`^0.7.1`) | Conditional class composition and unified variant/size button architecture. |
| **Code Quality & Testing** | `eslint` (`9.39.1`), `eslint-config-next` (`16.0.8`), `@types/node` (`^20`), `@types/react` (`^19`), `@types/react-dom` (`^19`) | Static linting via `eslint.config.mjs`; pure unit tests run with Node's built-in `node:test` runner via on-demand `npx tsx`. |
| **Template Packages (Inactive)** | `@google/genai` (`^2.4.0`), `firebase-tools` (`^15.0.0`), `@hookform/resolvers` (`^5.2.1`) | Present from the base project template (`GEMINI_API_KEY` documented in `.env.example`); current application forms use `lib/validation.ts` directly with no active AI API routes or database connections. |

---

## Project Structure

```text
.
├── app/                   # Next.js App Router entry, global design tokens, metadata, sitemap, and routes
│   ├── about/             # Company story, demo credentials, sample client notes, and 4 crew profiles
│   ├── contact/           # Dispatch hours, storm line, and direct contact details
│   ├── faqs/              # Interactive 10-question Front Range roofing FAQ split panel & directory
│   ├── free-estimate/     # Standalone two-step estimate request page with photo attachment validation
│   ├── materials/         # Tactile material swatch tabs, comparison ledger, and installed price bands
│   ├── process/           # 5-phase methodology, 4 inspection standards, 8-row sample checklist, roof anatomy
│   ├── projects/          # Shingle-course portfolio index and 6 localized Front Range [slug] case studies
│   ├── service-areas/     # 4 regional corridor pages and 138-ZIP Front Range lookup index
│   ├── services/          # Service index and 6 individual [slug] written scope sheets
│   └── storm-claims/      # 4-stage Front Range hail/wind restoration guide and forensic checklist
├── components/            # Modular UI grouped by role (forms, layout, modals, navigation, providers, sections, ui)
├── data/                  # Strongly typed roofing data module (services, projects, materials, crew, FAQs, ZIPs)
├── docs/screenshots/      # 4 verified desktop and mobile PNG captures embedded in this README
├── hooks/                 # Client utility hooks (responsive mobile viewport hook)
├── lib/                   # SEO/JSON-LD builders, form/ZIP validation helpers, reveal logic, and 2 test suites
├── public/images/         # 16 local .jpg photographic assets served via next/image
└── types/                 # Shared TypeScript interfaces and domain types
```

---

## Installation and Local Development

### Prerequisites
- **Node.js 20+** and **npm** (a `bun.lock` file is also present if using Bun, though project scripts run via `npm`)

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/summit-roofing-report.git
cd summit-roofing-report
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables (optional)
No API keys or secrets are needed to run the site locally. Copy `.env.example` to `.env.local` only if you want to set a custom `APP_URL` for canonical metadata and XML sitemap URLs (defaults cleanly to `http://localhost:3000`):
```bash
cp .env.example .env.local
```

### 4. Start the development server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

### 5. Production build, linting, and unit tests
All scripts below match `package.json` directly (`tsx` is invoked on demand via `npx` since it is not listed in project dependencies):

```bash
# Type-check and compile the production build
npm run build

# Serve the compiled production build locally
npm run start

# Run ESLint across the repository
npm run lint

# Run all 17 unit tests across lib/reveal.test.ts (2) and lib/validation.test.ts (15)
npx --yes tsx --test lib/*.test.ts

# Remove Next.js build cache
npm run clean
```

---

## Design and Implementation Notes

- **4:12 Pitch Geometric Rule**: Visual hierarchy replaces generic SaaS pill badges and soft drop shadows with sharp `18.435deg` (`4:12` roof pitch) chamfers defined via CSS variables (`--pitch-cut-sm`, `--pitch-cut-md`, `--pitch-cut-lg`, and `--pitch-gable`) in `app/globals.css`.
- **Material & Drafting Color Grammar**: Light sheets pair warm limestone chalk (`#F4F3EE`, `#FAF9F6`) with high-contrast tar-charcoal ink (`#13171A`), punctuated by burnt copper (`#99441D` / `#DC8252`), oxidized verdigris (`#226154` / `#72C2B2`), and vermilion grease-pencil highlights (`#C5391B`).
- **Modular Section & Drawer Pattern (`ModalRoot`)**: On `/`, clicking a service, project card, or estimate trigger opens a focus-trapped inspection drawer with deep-link hash synchronization, while every corresponding standalone route (`/services/[slug]`, `/projects/[slug]`, `/free-estimate`) renders full server-backed pages for bookmarking and search indexing.
- **Component & Data Separation (`data/roofing.ts`, `lib/`)**: All catalog data lives in typed domain arrays, with `lib/seo.ts` generating per-page OpenGraph/Twitter tags and Schema.org JSON-LD (`RoofingContractor`, `FAQPage`, `BreadcrumbList`), `app/sitemap.ts` emitting **27** indexable URLs, and `next.config.ts` handling the permanent `308` redirect from `/reviews` to `/about#proof`.
- **Media Handling (`GradedImage`)**: All 16 local `.jpg` images under `public/images/` render via `next/image` inside `GradedImage`, enforcing `referrerPolicy="no-referrer"`, consistent slate color grading, and accessible fallback frames if an image fails to load.

---

## Project Status

- **Complete as an independent frontend showcase.** All primary pages, regional subpages, interactive diagrams, navigation overlays, client-side validators, and the 17 automated unit tests are implemented, verified via `npm run build` and `npm run lint`, and ready for portfolio presentation or deployment to a static/Node Next.js host.

---

## Current Limitations

- **Client-Side Form Handoff Only**: Estimate and contact forms do not persist records to a database; confirmed submissions prepare a structured `mailto:` email draft and allow one-click clipboard copy.
- **No Binary Photo Upload Pipeline**: Users can validate and preview up to 3 roof images locally, but those images are not uploaded to cloud storage or attached automatically by `mailto:` links.
- **Static Regional & Inspection Datasets**: The 138-ZIP coverage lookup, next-inspection date suggestion (`+3 days` offset), and sample inspection report use deterministic client data rather than external scheduling or CRM APIs.
- **Demonstration Credentials & Pricing**: Contractor registration IDs, insurance policies, testimonials, and installed per-square-foot ranges are curated portfolio benchmarks rather than real underwriting quotes.

---

## Potential Future Improvements

- **Backend Lead Intake API**: Connect `EstimateFlow` and `CtaSection` to a Next.js Route Handler backed by PostgreSQL/Firestore, transactional email delivery, and spam/rate-limit protection.
- **Signed Cloud Image Uploads**: Add presigned object-storage uploads so homeowner roof photos attach directly to submitted inspection tickets for estimator review.
- **Interactive Material Cost Estimator**: Expand `/materials` installed cost bands into a square-footage, roof-pitch, and tear-off calculator tailored by Front Range corridor.
- **CMS-Backed Project Archive**: Move project case studies and field inspection photo logs to a headless CMS or database so new completed roofs and verified reviews publish dynamically without code edits.

---

## Browser Compatibility and Accessibility

- **Browser Compatibility**: Built for modern evergreen browsers (Chrome, Edge, Firefox, Safari on desktop and mobile) supporting CSS `clip-path: polygon()`, CSS custom properties, and `requestAnimationFrame`.
- **Accessibility Features**: Provides a skip-to-content link, semantic `<header>`, `<nav>`, `<main>`, and `<footer>` landmarks, keyboard roving (`Arrow`, `Home`, `End`) on material tabs and roof assembly controls, `aria-live="polite"` feedback regions on validation and layer switches, focus-trapped modals and Sheet Index drawer with `Escape` close, and `prefers-reduced-motion` support across CSS transitions and Motion page wrappers.
