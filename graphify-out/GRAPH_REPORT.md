# Graph Report - EXTRO-AGENCY  (2026-11-16)

## Corpus Check
- 98 files · ~71,156 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .example 1, .css 1)

## Summary
- 652 nodes · 1295 edges · 72 communities (28 shown, 44 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 25 edges (avg confidence: 0.91)
- Token cost: 1,129,367 input · 0 output

## Graph Freshness
- Built from commit: `2c2f7d3c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- booking/route.ts
- [lang]/page.tsx
- prefersReducedMotion
- time.ts
- devDependencies
- dependencies
- TypeScript Build Config
- Motion System Pillars
- contracts.ts
- Package Manifest
- posts.ts
- OpenCode MCP Config
- Motion Tokens & Budget
- config.ts
- Ecommerce Dashboard Case Study
- Camera Movement Map
- CI Pipeline & E2E Tests
- Medical Dashboard Case Study
- LegalTabs.tsx
- SAS & Trademark Legal Procedures
- steps
- Second Brain Governance
- Performance Core Promise
- Narrative Scroll Rules
- next.config.js
- CRM Dashboard Case Study
- Google Meet Room Creation
- Calendar OAuth Modes
- eslint.config.mjs
- tailwindcss
- App Icon Design
- Visual Design References
- Simplified Preloader
- Stagger Scale Tokens
- Tailwind + Custom CSS
- Production Monitoring
- package.json
- [[...index]]/page.tsx
- HomeFx
- Apple Touch Icon
- Dash Burger Portfolio Image
- Kinn Collective Portfolio Image
- Lucci Lambrusco Portfolio Image
- HappyRobot Portfolio Image
- Chisel Roofing Portfolio Image
- Flite Cockpit Portfolio Image
- Assemble Portfolio Image
- ReOrc Dashboard Portfolio Image
- Lorenzo Cabra Portfolio Image
- Oakline Studio Portfolio Image
- Fixa Planner Portfolio Image
- Oryzo Coaster Portfolio Image
- Human Social Club Portfolio Image
- Samara Backyard Portfolio Image
- OG Share Image
- home-fx.ts
- EX·TRON Project
- resend
- sharp@^0.35.3

## God Nodes (most connected - your core abstractions)
1. `Locale` - 25 edges
2. `next` - 20 edges
3. `POST()` - 19 edges
4. `getServerEnv()` - 19 edges
5. `isLocale()` - 18 edges
6. `Home()` - 16 edges
7. `absoluteUrl()` - 16 edges
8. `compilerOptions` - 16 edges
9. `HomeBooking()` - 14 edges
10. `localizedPath()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `robots.txt Configuration` --shares_data_with--> `EX·TRON Project`  [INFERRED]
  public/robots.txt → README.md
- `generateStaticParams()` --calls--> `listPosts()`  [EXTRACTED]
  app/(site)/[lang]/blog/[slug]/page.tsx → lib/content/posts.ts
- `generateMetadata()` --calls--> `getPost()`  [EXTRACTED]
  app/(site)/[lang]/blog/[slug]/page.tsx → lib/content/posts.ts
- `PostPage()` --calls--> `getPost()`  [EXTRACTED]
  app/(site)/[lang]/blog/[slug]/page.tsx → lib/content/posts.ts
- `BlogPage()` --calls--> `listPosts()`  [EXTRACTED]
  app/(site)/[lang]/blog/page.tsx → lib/content/posts.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Narrative Pricing Journey (arc, scroll architecture, camera zoom, pricing section)** — docs_01_creative_direction_narrative_arc, docs_08_narrative_scroll_narrative_architecture, docs_04_camera_language_pricing_zoom_out, docs_08_narrative_scroll_pricing_section [INFERRED 0.80]
- **EXTRO Motion System Pillars (living system, spatial law, tokens, camera)** — docs_01_creative_direction_living_system, docs_02_spatial_design_language_camera_tells_story, docs_03_motion_system_duration_scale, docs_04_camera_language_movement_verbs [INFERRED 0.85]
- **Performance Budget Consistency (manifesto, architecture, camera fallback)** — docs_06_performance_manifesto_resource_budget, docs_05_technical_architecture_css_design_tokens, docs_06_performance_manifesto_fallback_tiers, docs_04_camera_language_responsive_behavior [INFERRED 0.85]

## Communities (72 total, 44 thin omitted)

### Community 0 - "booking/route.ts"
Cohesion: 0.07
Nodes (65): dynamic, GET(), runtime, POST(), runtime, POST(), runtime, clientErrorSchema (+57 more)

### Community 1 - "[lang]/page.tsx"
Cohesion: 0.08
Nodes (49): BlogPage(), COPY, dynamic, generateMetadata(), dynamic, generateMetadata(), PostPage(), COPY (+41 more)

### Community 2 - "prefersReducedMotion"
Cohesion: 0.35
Nodes (8): prefersReducedMotion(), scrollBehavior(), scrollToId(), attachHoverSound(), getAudioContext(), playHoverSound(), unlockAudio(), useReveal()

### Community 3 - "time.ts"
Cohesion: 0.09
Nodes (41): Back(), backBtn, field, HomeBooking(), Icon(), label, Step, useLang() (+33 more)

### Community 4 - "devDependencies"
Cohesion: 0.09
Nodes (19): devDependencies, autoprefixer@^10.4.19, cross-env@^10.1.0, eslint@^9.39.2, @eslint/eslintrc@^3.3.1, @next/bundle-analyzer@^16.3.0, @playwright/test@^1.49.1, postcss@^8.4.38 (+11 more)

### Community 5 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, geist@^1.7.2, google-auth-library@10.5.0, @googleapis/calendar@^16.0.0, lucide-react@^0.400.0, next@^16.3.0, react-dom@^19.2.8, @sanity/client@^7.26.2 (+15 more)

### Community 6 - "TypeScript Build Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 7 - "Motion System Pillars"
Cohesion: 0.09
Nodes (20): The EXTRO Signature, Movement Language, Narrative Arc (Entrance→Credibility→Capability→Trust→Conversion), 12-Beat Scroll Rhythm, Ambient Grid — Elastic Deformation, Living Typography, Volumetric Light System, Camera Movement Verbs (Push, Orbit, Pan, Dolly...) (+12 more)

### Community 8 - "contracts.ts"
Cohesion: 0.14
Nodes (16): DATE_RE, TIME_RE, availabilityQuerySchema, BookingInput, bookingSchema, ContactInput, contactSchema, email (+8 more)

### Community 9 - "Package Manifest"
Cohesion: 0.18
Nodes (11): scripts, analyze, build, dev, lint, start, test, test:e2e (+3 more)

### Community 10 - "posts.ts"
Cohesion: 0.07
Nodes (44): generateStaticParams(), revalidate, sitemap(), BlogPostMeta, FallbackPost, fallbackPosts, PostTranslation, BLOG_SLUGS (+36 more)

### Community 11 - "OpenCode MCP Config"
Cohesion: 0.25
Nodes (7): mcp, runtime_orchestrator, args, command, enabled, type, $schema

### Community 12 - "Motion Tokens & Budget"
Cohesion: 0.29
Nodes (5): Motion Budget (max concurrent animations), Motion Hierarchy (Narrative/Interface/Environmental), Duration Scale tokens, Easing Curves tokens, CSS Design Tokens

### Community 13 - "config.ts"
Cohesion: 0.11
Nodes (31): dynamic, Home(), EN, ES, FaqItem, getFaqItems(), CaseImg(), caseImgStyle (+23 more)

### Community 14 - "Ecommerce Dashboard Case Study"
Cohesion: 0.29
Nodes (7): AI Insight Panel, Customer Traffic Donut/Bar Chart, Dribbble Shot Page, eCommerce Software Dashboard UI, Excellent Webworld (design studio), KPI Summary Cards (Revenue, Orders, Conversion, Active Customers), Revenue Performance Bar Chart

### Community 15 - "Camera Movement Map"
Cohesion: 0.40
Nodes (5): Hero — Push In, Pricing — Zoom Out, Section Camera Map, Services — Orbit, Pricing (70-80%) — Narrative Journey

### Community 16 - "CI Pipeline & E2E Tests"
Cohesion: 0.50
Nodes (3): MAIL_DRY_RUN env var, Playwright E2E Tests, CI Workflow

### Community 17 - "Medical Dashboard Case Study"
Cohesion: 0.40
Nodes (5): Activity and Productivity Panel (EEG-style waveform chart), Dribbble Showcase Page (Medical Data Visualization Dashboard), Medical Data Visualization Dashboard UI, TheMotionDot (design studio, credited creator), Time Spend Panel (categorical bar chart)

### Community 18 - "LegalTabs.tsx"
Cohesion: 0.12
Nodes (16): BlogError(), BlogCardPost, COPY, COVERS, ICONS, LegalDatos(), LegalSeguridad(), COPY (+8 more)

### Community 19 - "SAS & Trademark Legal Procedures"
Cohesion: 0.67
Nodes (4): Clasificación de Niza — Clase 42, Registro de Marca EXTRO (SIC), Orden Recomendado de Trámites, Constituir la SAS (Cámara de Comercio Medellín)

### Community 20 - "steps"
Cohesion: 0.07
Nodes (35): concurrency, cancel-in-progress, group, name, needs, runs-on, steps, timeout-minutes (+27 more)

### Community 26 - "CRM Dashboard Case Study"
Cohesion: 0.67
Nodes (3): CRM Dashboard Screenshot, Dribbble Shot Page, Velo (CRM Product)

### Community 32 - "eslint.config.mjs"
Cohesion: 0.29
Nodes (5): eslintConfig, eslint-config-next@^16.3.0, eslint-plugin-unused-imports@^4.1.4, eslint-config-next, eslint-plugin-unused-imports

### Community 33 - "tailwindcss"
Cohesion: 0.50
Nodes (3): tailwindcss@^3.4.3, tailwindcss, config

### Community 48 - "package.json"
Cohesion: 0.14
Nodes (13): next-sanity@^13.3.2, @upstash/redis@^1.34.3, @types/react@^19.2.18, @types/react-dom@^19.2.4, engines, node, name, private (+5 more)

### Community 49 - "[[...index]]/page.tsx"
Cohesion: 0.22
Nodes (8): dynamic, StudioPage(), Studio(), isSanityConfigured, sanity@^6.9.2, sanity, schemaTypes, postType

### Community 68 - "home-fx.ts"
Cohesion: 0.25
Nodes (7): HomeFx(), gsap@^3.12.5, lenis@^1.3.27, motion@^14.12.0, gsap, lenis, motion

### Community 69 - "EX·TRON Project"
Cohesion: 0.25
Nodes (7): freebusy Availability Check, robots.txt Configuration, EX·TRON Project, NextAuth v4, Next.js 14, Resend, Sanity CMS

## Knowledge Gaps
- **61 isolated node(s):** `Motion Hierarchy (Narrative/Interface/Environmental)`, `AI Insight Panel`, `Customer Traffic Donut/Bar Chart`, `Dribbble Shot Page`, `Excellent Webworld (design studio)` (+56 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 259 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **44 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `[lang]/page.tsx` to `booking/route.ts`, `dependencies`, `posts.ts`, `config.ts`, `package.json`, `[[...index]]/page.tsx`, `LegalTabs.tsx`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **What connects `Motion Hierarchy (Narrative/Interface/Environmental)`, `AI Insight Panel`, `Customer Traffic Donut/Bar Chart` to the rest of the system?**
  _61 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `booking/route.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07465108730931516 - nodes in this community are weakly interconnected._
- **Why does `react` connect `LegalTabs.tsx` to `[lang]/page.tsx`, `prefersReducedMotion`, `time.ts`, `home-fx.ts`, `config.ts`, `package.json`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `[lang]/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07629288274449565 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `posts.ts` to `contracts.ts`, `package.json`, `time.ts`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Should `time.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0858843537414966 - nodes in this community are weakly interconnected._