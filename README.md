# Summit Roofing Co. (The Roof Report)

An independent web development portfolio case study presenting **Summit Roofing Co.**, a fictional residential and commercial roofing contractor serving Denver and the Colorado Front Range. Built with **Next.js App Router**, **TypeScript**, and **Tailwind CSS v4**, the application translates construction blueprints and field inspection reports into an editorial "architectural drawing sheet" web experience.

> **Portfolio Context:** Designed and engineered as a standalone concept project for a freelance web development portfolio. All company records, credentials, sample client reviews, dispatch phone lines, and project case studies are fictional demonstration content rather than real business claims.

---

## Visual Preview

| Hero Elevation & 4:12 Gable Geometry | Interactive 6-Layer Roof Cross-Section |
| :---: | :---: |
| ![Summit Roofing Co. desktop hero showing 4:12 clipped gable photograph and interactive leader callouts](./docs/screenshots/hero-desktop.png) | ![Interactive tar-slate 6-layer roof assembly cross-section diagram with keyboard-accessible layer controls](./docs/screenshots/roof-anatomy-desktop.png) |

| Material Sample Boards & Specifications | Mobile Responsive View & Sticky Dock |
| :---: | :---: |
| ![Tactile roofing material sample switcher with architectural shingle specifications](./docs/screenshots/materials-desktop.png) | ![Mobile viewport hero composition with persistent call and free estimate action dock](./docs/screenshots/mobile-home.png) |

*Note: No public live deployment URL is linked yet while the project remains in local showcase form. Follow the installation instructions below to inspect every interactive route locally.*

---

## Implemented Features

### Editorial Showcase & Interactive Tools
- **Annotated 4:12 Gable Hero (`HeroSection`)**: Frames residential standing-seam photography inside a `4:12` pitch gable mask overlaid with a live SVG roofline trace and interactive leader callouts (`D-01` Ridge Vent, `D-02` Ice & Water Shield, `D-03` Flashing, `D-04` Intake Ventilation).
- **Interactive Roof Assembly Anatomy (`AnatomySection`)**: Dark tar-slate SVG cross-section (`L-01` through `L-06`) synchronized with clickable/hoverable layer controls and arrow/Home/End keyboard navigation, updating live assembly rationale and linking to matching service scopes.
- **Shingle-Course Gallery & Inspection Lens (`WorkSection`)**: Category-filterable six-project case study grid (`All`, `Residential`, `Commercial`, `Restoration`) arranged in offset shingle courses, featuring a pointer-tracking `230%` magnification lens, hand-drawn SVG grease-pencil callout rings, and mobile-friendly mark toggles.
- **Tactile Material Swatch Board & Comparison Ledger (`MaterialsSection`)**: Interactive tablist across five systems (`Architectural Shingles`, `Standing Seam Metal`, `Natural Slate`, `Clay & Concrete Tile`, `Flat-Roof Systems`) with a one-click toggle to a full specification comparison table and Denver per-square-foot installed cost ranges.

### Regional Education, Coverage & Multi-Route Architecture
- **Process & Inspection Standards (`/process`)**: Details a five-phase workflow (`Inspection & Probe` through `Final Walkthrough`), eight-point physical and UAV inspection criteria, an interactive **Sample Inspection Report** modal with dated photo findings, roof assembly layers, and daily property-protection guarantees.
- **Storm Damage & Hail Claims Handbook (`/storm-claims`)**: Four-stage restoration guide covering 24/7 emergency dry-in tarping, directional test-square forensic evidence tables, adjuster walkthrough parity, and UL 2218 Class 4 impact-resistant upgrade considerations.
- **Live Front Range ZIP Coverage Checker (`AreasSection` & `/service-areas`)**: Client-side lookup verifying 130+ Colorado ZIP codes across four dispatch corridors (`Denver Metro`, `Boulder & North`, `Foothills & Mountain`, `Northern Colorado`), paired with an interactive SVG survey plat map.
- **Consolidated Company Trust Hub (`/about` + `/reviews` 308 Redirect)**: Features company heritage, clearly labeled demonstration credentials and metrics, sample client notes, and four specialist crew profiles; `/reviews` permanently redirects (`308`) to `/about#proof` via `next.config.ts`.
- **Deep Service, Case Study & FAQ Directories**: Six individual `/services/[slug]` specification sheets, six Front Range localized `/projects/[slug]` case studies with before/after documentation, and ten expandable Front Range roofing Q&As on `/faqs`.

### Drafting Chrome, Estimate Builder & SEO
- **Persistent Sheet Frame & Scroll Marker (`SheetFrame`)**: Editorial viewport frame with a bottom-right title block tracking the active drawing sheet (`S-00` through `S-12`) and moving a live progress indicator along a miniature `4:12` roofline as the user scrolls.
- **Architectural Sheet Index Overlay (`SiteHeader`)**: Focus-trapped full-screen index drawer supporting `Escape` dismissal, active section scroll-spying, direct scope links, and 24/7 storm line access.
- **Two-Step Estimate Request Flow (`EstimateFlow`)**: Available both via modal drawers on `/` and the dedicated `/free-estimate` route with URL prefill support (`intent`, `service`, `zip`), strict field validation, local preview uploads for up to 3 roof photos (8 MB max per image), clipboard summary copy, and `mailto:` draft generation. *Because this is a standalone frontend portfolio build, submissions prepare an email/clipboard packet client-side rather than posting to a live backend database.*
- **Structured SEO & Metadata (`lib/seo.ts`, `sitemap.ts`, `robots.ts`)**: Per-route canonical tags, OpenGraph and Twitter cards, `RoofingContractor`, `FAQPage`, and `BreadcrumbList` JSON-LD schemas, plus a dynamically generated XML sitemap covering 27 indexable routes.

---

## Technology Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Framework** | Next.js `16.5.0` (App Router, `standalone` output, React Strict Mode) |
| **Language & UI** | React `19.2.1`, React DOM `19.2.1`, TypeScript `5.9.3` (`strict: true`) |
| **Styling & Design System** | Tailwind CSS v4 (`@tailwindcss/postcss`, `@tailwindcss/typography`, `tw-animate-css`), custom CSS tokens & `clip-path` geometry (`app/globals.css`) |
| **Typography** | Google Fonts via `next/font/google`: `Archivo`, `Source Serif 4`, and `IBM Plex Mono` |
| **Motion & Icons** | `motion` (`^12.23.24`), `lucide-react` (`^0.553.0`), bespoke inline SVG architectural marks |
| **Utilities & Quality** | `clsx`, `tailwind-merge`, `class-variance-authority`, `@hookform/resolvers`, ESLint `9.39.1` (`eslint-config-next`), Node `node:test` + `tsx` |

*Note: `@google/genai` and `firebase-tools` appear in template package metadata alongside `.env.example`, though no AI endpoints or cloud database connections are active in the application UI.*

---

## Project Structure

```text
.
├── app/                   # Next.js App Router pages, global styles, layout, sitemap, and robots
│   ├── about/             # Consolidated company story, demo credentials, reviews, and crew profiles
│   ├── contact/           # Direct dispatch office hours and phone/email sheet
│   ├── faqs/              # Expanded 10-item Front Range roofing Q&A hub
│   ├── free-estimate/     # Standalone two-step intake flow with photo attachment preview
│   ├── materials/         # Interactive material sample boards and installed pricing context
│   ├── process/           # Five-phase methodology, 8-point inspection standards, and roof anatomy
│   ├── projects/          # Shingle-course portfolio index and localized [slug] case study sheets
│   ├── service-areas/     # Regional corridor pages and ZIP validation index
│   ├── services/          # Service directory and 6 individual [slug] scope specifications
│   └── storm-claims/      # Front Range hail damage checklist and insurance claims guide
├── components/            # Modular UI organized by role (layout, navigation, sections, forms, modals, ui)
├── data/                  # Strongly typed roofing catalog, projects, materials, crew, FAQs, and 130+ ZIPs
├── docs/screenshots/      # Curated desktop and mobile UI captures used in this README
├── hooks/                 # Shared client hooks (e.g., responsive viewport checks)
├── lib/                   # Pure utilities, SEO/JSON-LD builders, form/ZIP validation, and unit tests
├── public/images/         # 16 local photographic assets served via next/image
└── types/                 # Shared TypeScript interfaces and domain unions
```

---

## Installation and Local Development

### Prerequisites
- **Node.js 20+** and **npm** (or **Bun**, if preferred)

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
No secrets or API keys are required to run or browse the application locally. Copy `.env.example` to `.env.local` only if you want to customize `APP_URL` for canonical metadata and sitemap generation (defaults to `http://localhost:3000`):
```bash
cp .env.example .env.local
```

### 4. Start the development server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

### 5. Production build & verification scripts
```bash
# Type-check and build the production bundle
npm run build

# Serve the production build locally
npm run start

# Run ESLint across the repository
npm run lint

# Run unit tests for validation, ZIP lookup, and reveal/material helpers (17 tests)
npx tsx --test lib/*.test.ts

# Clean build artifacts
npm run clean
```

---

## Design and Implementation Notes

- **4:12 Pitch Visual Grammar**: Rather than relying on generic rounded SaaS cards and pill badges, the UI derives its geometry from a single `4:12` architectural roof slope (`18.435deg`). Custom CSS variables (`--pitch-cut-sm`, `--pitch-cut-md`, `--pitch-cut-lg`, and `--pitch-gable`) apply crisp `1:3` corner chamfers and full-bleed gable silhouettes across buttons, sample cards, hero imagery, and structural callouts.
- **Material & Drafting Palette**: Light editorial sheets use warm limestone chalk (`#F4F3EE` and `#FAF9F6`) with high-contrast tar-charcoal ink (`#13171A`), punctuated by burnt copper (`#99441D` / `#DC8252`), oxidized verdigris (`#226154` / `#72C2B2`), and vermilion grease-pencil highlights (`#C5391B`).
- **Dual-Mode Home vs. Dedicated Routes**: Sections on `/` open interactive detail drawers (`ModalRoot`) so visitors can inspect scopes or projects without losing scroll position, while every sheet also maps to an indexable standalone URL (`/services/[slug]`, `/projects/[slug]`, `/free-estimate`) for direct sharing and search indexing.
- **Image Treatment (`GradedImage`)**: Local project, material, and crew photography under `public/images/` is rendered through `next/image` inside a unified wrapper enforcing consistent `referrerPolicy` behavior and atmospheric slate contrast grading.

---

## Additional Information

- **Browser Compatibility**: Tested in modern Chromium-based browsers and designed for current Safari, Firefox, and Edge releases supporting CSS `clip-path: polygon()`, CSS custom properties, and `requestAnimationFrame`.
- **Accessibility**: Includes a keyboard skip-to-content link, semantic landmarks (`header`, `nav`, `main`, `footer`), `aria-live="polite"` status regions on dynamic ZIP checks and layer inspectors, `Arrow` / `Home` / `End` keyboard roving on tabs and anatomy controls, focus-trapped overlays, and `prefers-reduced-motion` support across CSS transitions and Motion page wrappers.
- **Performance Architecture**: Root pages and subpages render as React Server Components by default, pushing `'use client'` strictly to interactive leaf islands (hero callouts, roof schematic, inspection lens, material switcher, ZIP lookup, modals, and intake form).
- **Project Status**: Complete as an independent frontend portfolio piece. Future full-stack deployment could connect `EstimateFlow` to a server-side API route for database persistence, cloud photo storage, and transactional email delivery.
