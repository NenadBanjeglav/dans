# DANS Website Product + Technical Blueprint

Version: v8 (brand theme tokenized from #3498DB)
Stack: Next.js 16 App Router, Tailwind CSS 4, Framer Motion, Sanity Studio v3, next-intl (SR/EN), Resend

## 1) Goal, Audience, and Scope

### Primary business goal

Convert B2B visitors into:

- RFQ submissions
- sample requests
- direct email/phone inquiries

### Primary audience

- Producers of dried, semi-dry, and cooked artisan sausages/specialties
- Purchasing managers, QA managers, production engineers
- Export buyers (EU/USA) requiring clear specs and compliance proof

### Product scope guardrail (non-negotiable)

DANS focuses on casings for artisan dried/cooked specialties:

- Sewn permeable casings (for drying and maturation) - large-caliber salumi examples:
- France: Rosette de Lyon, Jesus de Lyon
- Italy: Salame Milano, Salame Napoli, Soppressata, Finocchiona, Salame Felino
- Spain: Chorizo cular, Salchichon cular
- Portugal: Paio, Salpicao
- Germany: large-format German salami (Rohwurst / Stangenware)
- Austria: large-format Alpine salami styles
- Hungary: Teliszalami (winter salami)
- Slovenia: Savinski zelodec
- Croatia/Serbia: Kulen, large-format suva kobasica styles
- Sewn construction helps support long hang times and maintains a clean cylindrical shape for even drying and consistent slicing.
- Sewn non-permeable casings (for cooking and yield) - high-caliber cooked examples:
- Mortadella (Bologna-style) / Mortadella-style
- Head cheese / pressed meat (svargla / tlacenica-style)
- Non-permeable sewn casings are optimized for cooked emulsions and formed products where yield, shape, and surface finish matter.

Out of scope marketing:

- "fresh sausage range" positioning

### Why sewn casings for these products

- High fill weights and large diameters: sewn seam supports heavy batter/meat mass.
- Shape stability: helps keep a consistent log/profile for slicing and packaging.
- Process resistance: built to handle hanging/handling, long drying, or thermal cooking (depending on casing type).
- Available in permeable and non-permeable formats: match the process (drying vs cooking/yield).

Messaging rule:

- Keep this section benefit-first; reserve deep technical specs for downloadable PDFs/datasheets.

### Natural casing replacement positioning (industrial context)

DANS sewn casings are positioned as an engineered alternative to natural casings for industrial production of regional specialties.

Core buyer-facing benefits:

- Predictable supply availability for production planning.
- Lot-to-lot consistency in caliber/length for repeatable processing.
- More hygienic and controlled input format for QA-sensitive operations.
- Better process predictability across filling, hanging, drying, and cooking workflows.
- More consistent product shape for slicing, packaging, and shelf presentation.
- Stronger traceability/documentation readiness for audits and export programs.

Messaging guardrail:

- Do not frame this as anti-tradition; position sewn casings as the practical industrial option when predictability, hygiene, and scale are priorities.

## 2) Positioning and Messaging Hierarchy

### Homepage 5-second statement

Sewn artificial casings for dried and cooked regional specialties - a predictable, hygienic alternative to natural casings for industrial production. Custom sizes, export-ready quality, ISO and HACCP certified.

### Proof points (must appear above fold or within first scroll)

- ISO certificate
- HACCP certificate
- Export-ready (EU and USA)
- Custom manufacturing / made-to-spec capability
- Predictable supply and lot consistency for industrial planning

### Copy-ready value proposition (default)

#### Homepage hero copy

```text
Eyebrow: Industrial alternative to natural casings
Headline: Sewn casings for regional specialties at industrial scale
Subheadline: Replace natural-casing variability with predictable supply, hygienic inputs, and repeatable shape and process performance.
Primary CTA: Request a Quote
Secondary CTA: View Products
```

#### RFQ sidebar copy

```text
Title: Plan stable production with sewn casings
Body: Tell us your product type, process, and caliber range. We will propose a sewn casing solution aligned to drying or cooking needs, with lot consistency and documentation readiness.
Trust line: ISO & HACCP certified. Supplier-provided material declarations are available on request.
CTA: Request Technical Offer
```

### Compliance language rule (legal/accuracy)

Supplier declarations are supplier-provided and available on request.

Do not imply DANS authored supplier declarations.

Required phrase:

- "Supplier-provided material declarations are available on request."

## 3) Frontend Design Direction (frontend-design skill)

### Design concept

Use a clear "industrial editorial" direction:

- clean but high-character layout
- strong typographic hierarchy
- tactile material/product imagery
- deliberate asymmetry (avoid generic SaaS templates)

### Typography strategy

- Display font: characterful grotesk for headlines (via `next/font`)
- Body/UI font: neutral technical sans with high readability (via `next/font`)
- Avoid generic defaults (Inter, Arial, Roboto, system stacks)

### Color and surface system

Main brand color:

- `#3498DB`

Use this locked scale:

- `--brand-50: #EAF4FB`
- `--brand-100: #D6EAF8`
- `--brand-200: #AED6F1`
- `--brand-300: #85C1E9`
- `--brand-400: #5DADE2`
- `--brand-500: #3498DB`
- `--brand-600: #2E86C1`
- `--brand-700: #2874A6`
- `--brand-800: #21618C`
- `--brand-900: #1B4F72`

Recommended semantic theme tokens (project default):

```css
:root {
  /* Core brand */
  --brand-50: #EAF4FB;
  --brand-100: #D6EAF8;
  --brand-200: #AED6F1;
  --brand-300: #85C1E9;
  --brand-400: #5DADE2;
  --brand-500: #3498DB;
  --brand-600: #2E86C1;
  --brand-700: #2874A6;
  --brand-800: #21618C;
  --brand-900: #1B4F72;

  /* Neutrals */
  --bg: #F6F8FA;
  --surface: #FFFFFF;
  --surface-muted: #EEF2F6;
  --border: #DCE3EA;
  --text-strong: #0F172A;
  --text-body: #1E293B;
  --text-muted: #475569;

  /* Interactive */
  --primary-bg: var(--brand-700);
  --primary-hover: var(--brand-800);
  --primary-active: var(--brand-900);
  --primary-text: #FFFFFF;
  --link: var(--brand-700);
  --link-hover: var(--brand-800);
  --focus-ring: #5DADE2;

  /* Informational surfaces */
  --info-bg: var(--brand-50);
  --info-border: var(--brand-200);
  --info-text: var(--brand-900);
}
```

Usage rules:

- Use `--primary-bg` (`brand-700`) for primary CTAs with white text.
- Do not use white text on `brand-500` or lighter for normal-size copy.
- Use `brand-50/100` backgrounds for badges, callouts, and spec highlights.
- Keep body copy on neutral surfaces (`--surface`, `--bg`) with `--text-body` for readability.
- Use a subtle hero atmosphere gradient from `brand-50` into `--bg`, not saturated full-screen blue.

### Brand asset status (temporary)

- uploaded logo is deprecated and treated as placeholder only
- implement the locked tokenized brand system from this section so logo/color swap is low-risk
- request final brand package before launch: SVG logo, favicon set, and approved color/font rules

### Layout and composition rules

- generous whitespace
- large product textures and facility details
- avoid repetitive card grids everywhere
- alternate dense and calm sections to keep rhythm

### Motion system

- Framer Motion for section reveal + CTA emphasis
- one strong page-load stagger sequence per key page
- subtle hover depth and accordion transitions
- always respect `prefers-reduced-motion`
- avoid heavy parallax/scroll-jacking

## 4) Information Architecture (MVP)

### Global nav

1. Products
2. Applications
3. Capabilities
4. Quality
5. About
6. Contact / RFQ (primary CTA)

### Canonical route map (locale-prefixed)

- `/{locale}` home
- `/{locale}/products`
- `/{locale}/products/collagen`
- `/{locale}/products/fibrous`
- `/{locale}/products/[category]/[slug]`
- `/{locale}/applications`
- `/{locale}/applications/[slug]`
- `/{locale}/capabilities`
- `/{locale}/quality`
- `/{locale}/about`
- `/{locale}/contact`

Locale set:

- `sr`
- `en`

## 5) Page Requirements

### Home

Must include:

- Use default hero copy from section 2 unless campaign-specific copy is approved.
1. Hero (headline, subheadline, CTAs)
2. Proof badges (ISO/HACCP/Export/Custom)
3. Application focus section (split by permeable vs non-permeable sewn solutions)
4. Product category preview (Collagen/Fibrous)
5. "How we work" (4-step process)
6. Compliance links (certificates + declaration request)
7. Contact CTA

Hero CTAs:

- Primary: Request a Quote
- Secondary: View Products
- Optional: Request Samples

### Products index

- category-first entry: Collagen/Fibrous
- filter shortcuts: process, permeability (permeable/non-permeable), and specialty taxonomy
- "Not sure?" CTA to contact

### Category pages

- intro by use-case fit
- filters: process, permeability, caliber range, printing, color
- application product listing
- sticky RFQ CTA

### Product detail pages (main conversion page)

Must include:

- process + specialty context
- key specification highlights
- variant table with DANS codes (M3/M5/G1/G2/C1/C2)
- compliance snippet linking to Quality page
- CTAs for RFQ and samples

### Applications hub and detail pages

Primary split (proof of sewn-solution fit):

#### Sewn permeable casings (for drying and maturation) - large-caliber salumi examples

- France: Rosette de Lyon, Jesus de Lyon
- Italy: Salame Milano, Salame Napoli, Soppressata, Finocchiona, Salame Felino
- Spain: Chorizo cular, Salchichon cular
- Portugal: Paio, Salpicao
- Germany: large-format German salami (Rohwurst / Stangenware)
- Austria: large-format Alpine salami styles
- Hungary: Teliszalami (winter salami)
- Slovenia: Savinski zelodec
- Croatia/Serbia: Kulen, large-format suva kobasica styles

Sewn construction helps support long hang times and maintains a clean cylindrical shape for even drying and consistent slicing.

#### Sewn non-permeable casings (for cooking and yield) - high-caliber cooked examples

- Mortadella (Bologna-style) / Mortadella-style
- Head cheese / pressed meat (svargla / tlacenica-style)

Non-permeable sewn casings are optimized for cooked emulsions and formed products where yield, shape, and surface finish matter.

Canonical application pages:

- Kulen and regional specialties
- Savinski Zeludac
- Mortadella-style
- Chorizo-style
- Salami (large caliber)
- Head cheese / pressed meat
- Smoked cooked specialties
- Liver products / liverwurst-style (optional extension page)

Savinski Zeludac is a standalone application page (not grouped under Kulen/regional).

Each application page maps to recommended categories/products.

### Capabilities

Explain:

- custom sizes/shapes/material options
- 4-step collaboration workflow
- required input for RFQ

### Quality

Must include:

- ISO certificate PDF
- HACCP certificate PDF
- QA/traceability bullets
- supplier declaration note (required phrase)
- contact CTA

### About

- founded in 1993
- Novi Sad, Serbia
- export markets (EU and USA)
- facility imagery where available

### Contact / RFQ

- full RFQ form
- include RFQ sidebar value proposition from section 2
- contact channels
- clear success and confirmation states

## 6) RFQ Form Spec (B2B-ready)

### Fields

- company name
- contact person
- email (required)
- phone (optional but recommended)
- country/destination
- casing category (Collagen/Fibrous/Not sure)
- permeability need (Permeable/Non-permeable/Not sure)
- process (Dry-cured/Semi-dry/Cooked/Smoked)
- specialty type (taxonomy above + Other)
- desired caliber range (mm)
- length (optional)
- printing required (Yes/No/Not sure)
- quantity estimate
- timeline needed
- interested in samples (checkbox)
- message/details
- file upload (optional drawing/spec/photo)

### Behavior

- client and server validation
- spam protection: honeypot + rate limiting
- send RFQ via Resend
- persist every RFQ submission to operational database storage for audit/retry/reporting
- success UI with reference message

### Next.js mutation pattern (next-best-practices)

- use Server Actions for internal form submission/mutation
- only use Route Handlers for external integrations/webhooks/public API needs

## 7) Next.js 16 Architecture Standards (next-best-practices skill)

### File conventions and routing

Use App Router conventions (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, `global-error.tsx`, `route.ts`).

For locale detection in Next.js 16 use `proxy.ts` (not `middleware.ts`).

### RSC boundaries

- default to Server Components
- add `'use client'` only where interactivity is required
- never create async Client Components
- pass only serializable props from server to client

### Async API requirements (Next.js 15+ behavior)

Treat as async and await:

- `params`
- `searchParams`
- `cookies()`
- `headers()`

### Data fetching strategy

- fetch reads directly in Server Components
- parallelize with `Promise.all` to avoid waterfalls
- use Suspense boundaries for progressive rendering
- avoid internal API roundtrips when not needed

### Error handling

- include segment-level `error.tsx`
- include global `global-error.tsx`
- include `not-found.tsx`
- keep navigation helpers (`redirect`, `notFound`) outside catch or rethrow Next internals

### Metadata/SEO

- metadata only in Server Components
- use `generateMetadata` for dynamic SEO
- add `sitemap.ts`, `robots.ts`, OG image strategy
- avoid duplicate fetches by caching shared data functions

### Image and font optimization

- use `next/image` everywhere
- configure Sanity image host in `next.config.ts`
- always provide proper `sizes` with `fill`
- use `priority` only for true above-the-fold LCP images
- use `next/font` only (no manual font links)

### Runtime defaults

- default Node.js runtime
- use Edge only with explicit, validated need

## 8) Sanity Architecture Standards (sanity-best-practices skill)

### Content boundaries

Sanity stores:

- categories
- application product pages
- variant SKU documents
- quality documents (ISO/HACCP)
- marketing page copy
- media/gallery

Sanity does not store:

- RFQ submissions (store in operational DB/CRM flow, not in Sanity)

### Localization model

Use document-level localization for presentation content (`page`, `applicationProduct`) with `language` field (`sr`/`en`).

Keep shared structured entities (`variantSku`, `category`) non-localized for MVP.

Category labels are translated in `next-intl` messages; category documents keep stable slugs/keys and shared metadata.

### Schema modeling rules

- model data, not presentation
- use `defineType`, `defineField`, `defineArrayMember`
- add strong validation rules (required, ranges, enums, cross-field)
- use references for reusable entities, objects for document-local data
- include icons on document/object types for Studio usability

### Singleton pattern

Implement singletons (`siteSettings`) via Studio Structure with fixed `documentId`, not with schema flags.

### Image rules

- every image field: `options: { hotspot: true }`
- query `asset->metadata.lqip` and dimensions for blur placeholders

### Portable Text rules

- define typed `components` mapping for block/type/mark/list rendering

### Visual Editing rules

- configure Presentation Tool correctly
- render `VisualEditing` only in draft mode
- never allow stega in metadata (`stega: false` or clean values)
- clean stega values before logic comparisons/key lookups

### Type safety workflow

- wrap GROQ with `defineQuery`
- run schema extract + TypeGen after schema/query changes
- use generated query result types in frontend code

## 9) Sanity Content Model (MVP)

### `siteSettings` (singleton)

- companyName, address, phone, email
- global SEO defaults
- badge toggles/content (ISO/HACCP/Export/Custom)
- export markets

### `category` (shared, non-localized for MVP)

- title, slug, description, heroImage, order
- labelKey (for UI translation mapping in `next-intl`)

### `applicationProduct` (localized)

- language, title, localized slug
- category reference
- permeability group (`permeable` | `nonPermeable`)
- process tags
- specialty tags
- regional examples (optional array for market-facing examples)
- intro + key properties
- spec highlights (caliber/length/smokeability/printing/color)
- Portable Text body
- variants[] reference to `variantSku`
- FAQ items
- gallery images
- SEO fields

### `variantSku` (shared)

- dansCode enum: M3/M5/G1/G2/C1/C2
- caliber range, length options
- notes
- optional datasheet PDF
- supplier declaration availability + note

### `document`

- title
- docType (ISO_CERT/HACCP_CERT/OTHER)
- file (PDF)
- updatedAt
- description
- showOnQualityPage

### `page` (localized)

- language
- title, slug
- body (Portable Text)
- SEO fields

## 10) GROQ Query Standards

All queries must be locale-aware and performance-safe.

Rules:

- start filters with optimizable clauses (`_type`, slug, defined)
- avoid join filters where possible (`ref._ref` over `ref->field` in filters)
- project only required fields
- apply `order()` before slice
- merge repeated `->` lookups
- include `_key` for arrays rendered in React

Minimum query sets:

- home
- products index
- category page
- product detail
- applications hub/detail
- quality page

Fallback rule:

- if localized document is missing, fallback to `en` (locked default)

## 11) Internationalization Strategy (SR/EN)

### UI translations

- use `next-intl`
- store messages in `messages/sr.json` and `messages/en.json`

### Routing

- always locale-prefixed URLs: `/{locale}/...`

### Locale resolution order

1. if locale exists in URL: respect it
2. else if locale cookie exists: respect it
3. else use `Accept-Language`
4. else geo fallback (`RS` -> `sr`, otherwise `en`)
5. persist user choice to cookie; never auto-flip repeatedly

Implementation note:

- implement in `proxy.ts` matcher for missing-locale paths only

Missing-content fallback:

- always fallback to `en` when a locale-specific document is missing

## 12) SEO, Trust, Performance, Accessibility

### SEO and trust

- unique title/description per page
- product pages optimized for application/process intent, not only SKU terms
- organization schema + product schema where applicable
- visible NAP/contact and certificate links
- compliant supplier declaration phrasing

### Performance targets

- Lighthouse mobile >= 90
- minimal client JS on marketing pages
- lazy load below-the-fold content
- optimized images with Sanity + Next pipeline

### Accessibility targets

- keyboard navigation for all menus/forms/dialogs
- visible focus states
- proper semantics and heading order
- reduced-motion support
- color contrast compliance for text and controls

## 13) Security and Ops Basics

- keep Sanity and Resend tokens in server env only
- never expose write tokens to client bundles
- rate-limit form submission endpoints/actions
- store RFQ submissions in operational DB so email is not the only source of truth
- add structured logging for RFQ delivery success/failure

## 14) Delivery Plan (Build Order)

1. Route architecture + locale framework (`/{locale}` + `proxy.ts`)
2. Shared layout, nav, footer, design tokens, font system
3. Sanity Studio setup + schema implementation
4. Query layer with `defineQuery` + typed results
5. Build MVP pages (Home, Products, Applications, Capabilities, Quality, About, Contact)
6. RFQ form + Server Action + Resend + DB persistence integration
7. Visual Editing + draft mode
8. SEO metadata + sitemap + robots + schema.org
9. Performance and accessibility pass
10. content QA and launch checklist

## 15) Definition of Done (MVP)

- all MVP routes implemented in SR/EN
- Sanity-managed content editable for all marketing/product pages
- RFQ submissions delivered reliably and validated
- ISO/HACCP assets downloadable and easy to find
- no fresh sausage messaging anywhere
- Lighthouse and accessibility targets met

## 16) Locked Decisions (February 20, 2026)

1. `category` documents are shared (non-localized) in Sanity for MVP; labels are translated via `next-intl`.
2. Savinski Zeludac is a standalone application page.
3. RFQ pipeline uses Resend email plus operational DB persistence from day one.
4. Current uploaded logo is deprecated placeholder; implementation must stay tokenized for fast brand-asset replacement.
5. Missing-translation content fallback is always `en`.
