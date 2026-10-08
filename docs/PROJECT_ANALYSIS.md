# Portfolio development reference

Verified from the working checkout on 2026-10-08. This document records the existing implementation for continued development; it is not a redesign specification. Existing uncommitted application changes were preserved. Base checkout: `main`, HEAD `dfaac87`.

## Scan scope and coverage

The baseline inventory contains **261 files in 53 subfolders**, plus the workspace root. See `PROJECT_SCAN.csv` for every path, size, SHA256, and review method, and `PROJECT_FOLDERS.txt` for folder coverage.

- 185 source, configuration, generated API source, documentation, reference-text, and empty-placeholder files were read in full.
- All 55 sandbox UI files were checked against their portfolio counterparts: 50 are byte-identical; five differ. Badge and button were read directly; complete diffs for chart, input-group, and sidebar were reviewed alongside the complete portfolio sources. Differences in the latter three are comments.
- 14 PNG/JPG images were visually inspected. These include the portrait, historical screenshots, social preview, logo, and placeholder.
- Both one-page resume PDFs had their complete text extracted and identical SHA256 verified. Rendered PDF pages were not visually inspected.
- Three lockfiles were inspected as dependency metadata rather than read line by line. The pnpm snapshot has 6,880 lines; the boot npm snapshot has 373 package records; the voice Bun snapshot has 322 package records.
- The ICO was inventoried and hashed. The reserved Windows path `nul` was inventoried but its contents were not read.

Excluded from source coverage: installed `node_modules`, Git internals, generated `dist` output, TypeScript build caches, `.local` runtime/cache/state material, and `.claude` including the separate `unruffled-turing-8741bd` worktree. These are not claimed as fully read. The three analysis files created by this scan are excluded from the baseline count. This scan covers the current checkout's project files, not every dependency or another checkout.

## Workspace map

| Area | Actual responsibility |
| --- | --- |
| `artifacts/portfolio` | Main React/Vite portfolio, custom visual components, theme, static content, visitor API integration |
| `artifacts/api-server` | Express API, logging, health route, MongoDB visitor count |
| `artifacts/mockup-sandbox` | Isolated component preview app, generated mockup registry, Vite preview plugin |
| `lib/api-spec` | OpenAPI contract and Orval generation configuration |
| `lib/api-client-react` | Generated TanStack Query health hook and custom fetch transport |
| `lib/api-zod` | Generated Zod health schemas and shared exports |
| `lib/db` | PostgreSQL/Drizzle scaffold with empty schema; not the active visitor persistence |
| `scripts` | Workspace helper package, sample script, post-merge helper |
| `attached_assets` | Original vanilla HTML/CSS/JS portfolio, portrait/resume, historical screenshots, redesign brief |
| `.agents`, root `AGENTS.md` | Repository development and design guidance |
| `.vscode` | CSS at-rule warning suppression; retain it for Tailwind v4 |
| Root manifests/config | pnpm workspace/catalog, shared TypeScript configuration, npm behavior, running instructions |

The nested boot and voice directories are standalone imported prototypes with their own manifests. Workspace globs select `artifacts/*`, `lib/*`, `lib/integrations/*`, and `scripts`; these nested projects are not independent pnpm workspace packages.

## Technology and library roles

Versions below distinguish main workspace lock resolutions from declared ranges. They are observations of this checkout, not recommendations to upgrade.

| Layer | Libraries and role |
| --- | --- |
| Workspace/tooling | pnpm (installed 11.6), TypeScript 5.9.3, Vite 7.3.5, React Vite plugin, esbuild backend bundling, tsx scripts |
| Frontend | React/React DOM 19.1.0; Wouter for `/` and fallback routing; TanStack Query 5.101.0 provider and generated hooks |
| Styling | Tailwind CSS 4.3.1 with Vite plugin, CSS `@theme`, custom CSS, `tw-animate-css`, typography plugin |
| UI system | shadcn-style `new-york` components built on Radix; 55 primitives per app; `clsx`, `tailwind-merge`, class-variance-authority |
| Motion | GSAP declared `^3.15.0`, ScrollTrigger, Lenis `^1.3.23`; Framer Motion resolved 12.40.0 |
| 3D | Three.js `^0.184.0`, React Three Fiber `^9.6.1`, Drei `^10.7.7`; active in boot scene |
| Icons/fonts | Lucide React primitives; Remixicon CDN for main social icons; Space Grotesk and JetBrains Mono; Inter also requested in HTML |
| Backend | Express 5.2.1, Mongoose 9.7.4, CORS, Pino/Pino HTTP; cookie-parser is declared but not mounted |
| Contract/data tooling | OpenAPI 3.1, Orval, Zod 3.25.76; separate Drizzle/pg scaffold |

Other installed UI capabilities include React Hook Form and resolvers, cmdk commands, date-fns/react-day-picker calendars, Embla carousel, Recharts charts, input-otp, react-resizable-panels, Vaul drawers, Sonner and next-themes. Their presence does not mean every primitive is mounted on Home. The active custom theme provider is separate from next-themes, and Contact uses local React state rather than the form abstraction.

The prototypes declare Vite 6, React `^19.0.1`, Three `^0.185.1`, TypeScript `~5.8.2`, `motion`, and Google GenAI. Those versions are not the main workspace versions. No current app source implements a Gemini conversation. There is no active Next.js application, Prisma backend, Zustand store, auth dashboard, blog, or AI case-study service. Such references in the redesign brief describe proposed work.

## Application flow and component ownership

`src/main.tsx` loads the main stylesheet and mounts `App`. App wraps ThemeProvider, QueryClientProvider, and TooltipProvider. The boot animation renders first; its completion callback switches to the glitch backdrop and routed page. The toaster exists outside this gate.

The active boot implementation is `src/booting_sequence/src/App.tsx` and its components, not the deleted old top-level BootSequence. Progress is a timed visual sequence, not measured asset-loading progress. The completion guard and GSAP fade callback are essential. Current source has no `?skip` bypass or session-storage boot bypass.

Home owns smooth scrolling, scroll animations, magnetic buttons, cursor, progress bar, navbar, and this sequence:

1. **Hero:** stacked name/shadows, typewriter roles, portrait, status/stat panels, visitor counter, social and section/CV links.
2. **About:** biography, interests and stats inside custom BorderGlow presentation.
3. **Projects:** six local project records and All/Easy/Medium/Hard/Creative filtering. Current presentation is a grid, without implemented case-study pages.
4. **Skills:** four groups and 18 skills with static levels and animated bars.
5. **Resume:** three education records, two certificates, timeline motion, and CV download.
6. **Contact:** local form state and a prefilled `mailto:` handoff. No backend mail delivery exists; the success label does not prove delivery.

`HeroCanvas` and `NavbarThreeScene` exist but are not mounted by the current page. Three.js still has an active boot use and cannot be removed on that basis. The voice prototype is also unmounted: it is an audio UI with a torus-knot scene and simulated playback-reactive motion, not a working microphone/AI agent. Its referenced audio asset is absent from the inventory.

The sandbox has its own CSS and duplicated primitives, plus a LetterGlitch preview. Its preview registry/plugin is development infrastructure, not the production router.

## Visual contract to preserve

The main style is neo-brutalist cyberpunk: sharp corners, strong borders, hard offset shadows, oversized geometric headings, uppercase monospace terminal labels, glitch/scanline effects, status indicators, and compression/translation interactions.

| Main dark token | Value |
| --- | --- |
| Background | `#0A0A0A` |
| Foreground | `#F5F5F5` |
| Card | `#111111` |
| Border | White |
| Primary | `#F4D03F` yellow |
| Secondary | `#4DA3FF` blue |
| Success | `#00FF66` green |
| Danger | `#FF4D4D` red |
| Base radius | `0` |

Space Grotesk supports headings/body sans; JetBrains Mono supports labels/code-like copy. Light mode overrides variables through `data-theme`. Boot uses a separate palette (`#050505`, `#0047FF`, `#FF3366`, `#00FF66`, `#FFCC00`), white thick borders, and animated 3D blocks. Preserve that intentional distinction. BorderGlow currently introduces an 8px radius and some components use glows/gradients; the actual source has exceptions to the broad square-card rule.

The Tailwind `dark` custom variant targets `.dark`, while the custom provider sets `data-theme`. Variable-based styles work through that attribute, but `dark:` utilities in primitives do not share the same activation mechanism. Verify this before extending theme-dependent primitives.

Use existing theme variables and UI primitives for additions. Maintain section anchors and the boot completion path. Avoid introducing another scroll engine, theme authority, cursor system, or animation framework. Mobile navbar links currently disappear below `lg`; a mobile menu is not implemented.

## Animation lifecycle and performance

- Lenis updates through the GSAP ticker and coordinates ScrollTrigger. Framer Motion handles declarative entrance, in-view, repeating, and filtering/digit transitions.
- Sections commonly scope GSAP through contexts and revert them. Repeated tilt behavior uses quickTo tweens.
- `useScrollAnimations` contains selectors for older project/skill/stat/timeline class names that no longer match current section markup. Its cleanup clears the timer but does not explicitly remove all created scroll triggers.
- CustomCursor avoids touch/hover-none devices. Element-level hover listeners are attached on mount but not removed with the document/RAF cleanup; newly filtered cards may not receive them.
- The main LetterGlitch is a Canvas2D animation configured with a 15ms update interval and full device pixel ratio. Boot's separate implementation caps DPR and frame rate and pauses for document visibility. These implementations should not be merged without preserving behavior/performance differences.
- Some nodes receive both GSAP and Framer transforms. Changes should establish which system owns each transform before adding animation.

## Backend and contracts

The API connects to MongoDB before listening. `PORT` must be configured; `MONGODB_URI` falls back to `mongodb://127.0.0.1:27017/portfolio`. `src/lib/mongodb.ts` owns the visitor model: unique key, count defaulting to zero, timestamps.

- `GET /api/healthz`: health response.
- `GET /api/visitors`: current count or zero.
- `POST /api/visitors/hit`: atomic increment with upsert and returned updated count.

This is a hit counter without unique visitor identification/deduplication. The old JSON file is leftover data, not active persistence. The PostgreSQL package requires DATABASE_URL when imported but is not imported by the active server sources.

OpenAPI currently describes only health. Visitor routes have no generated contract/hook. The main VisitorCounter uses raw fetch, while the generated client/custom transport is available separately. Orval-generated file headers mention 8.5.3 while the generator manifest declares 8.9.1; regeneration may change output. Preserve the existing generation pipeline rather than manually editing generated files.

Static integration concern: VisitorCounter does not check `response.ok`; an HTTP error JSON can be treated as success and yield an invalid displayed count. Its fallback GET only runs on rejected fetch. This was identified from source, not reproduced against a live API.

## Development commands and verification

```sh
pnpm --filter @workspace/portfolio run dev
pnpm --filter @workspace/api-server run dev
pnpm --filter @workspace/mockup-sandbox run dev
pnpm run typecheck
pnpm --filter @workspace/portfolio run build
pnpm --filter @workspace/api-server run build
pnpm --filter @workspace/mockup-sandbox run build
```

Portfolio Vite uses port 5173 unless PORT is set, strict port behavior, base `/`, and an `/api` proxy to localhost:5000. Match the API PORT to the proxy. Sandbox also defaults to 5173, so simultaneous development requires a distinct port. Portfolio builds into `dist/public`. API dev builds then starts the server; it is not a file-watching development loop. Many UI dependencies are declared in devDependencies, so production builds require those dependencies installed at build time.

Checks run in this scan:

| Check | Observed result |
| --- | --- |
| Root `pnpm run typecheck` | Failed: `VoiceIntro.tsx(4,43) TS2307`, cannot resolve `motion/react` |
| Shared TypeScript build and API/sandbox/scripts type checks | Passed before the portfolio failure |
| Portfolio production build | Passed; 2,755 modules; JS 1,569.90 kB / gzip 464.97 kB; CSS 118.43 kB / gzip 20.18 kB; portrait 1,671.31 kB; large-chunk warning |
| API production build | Passed; esbuild output and Pino workers produced |
| Sandbox production build | Passed; 33 modules |
| Browser/device behavior, live MongoDB API, deployment | Not tested in this scan |
| `git diff --check` | Existing whitespace issues in API index/visitor route and portfolio App/CustomCursor; left untouched |

The root build runs type checking first and remains blocked by the existing portfolio type error. A successful Vite build does not replace TypeScript verification. The nested voice project is within the parent `src/**/*` include even though it is not mounted; its own motion dependency declaration does not satisfy parent workspace resolution.

## Ponytail complexity observations (no refactor applied)

Ranked by scope and concrete evidence:

1. **[duplicate / medium] Two complete UI trees:** 110 primitive files across portfolio and sandbox; 50 counterpart pairs are identical. A shared UI package may reduce duplication if both apps continue evolving. Do not create it merely to move static files; first confirm shared ownership and stylesheet compatibility.
2. **[boundary / medium] Standalone projects embedded in production source:** nested manifests, Vite configs, alternate lockfiles and runtime versions complicate resolution, and the voice import currently breaks parent type checking. Establish a clear prototype boundary or integrate its actual dependencies deliberately.
3. **[dead-path / low] Legacy selectors and unused visual components:** old animation selectors, unmounted HeroCanvas/NavbarThreeScene, and inactive JSON/PostgreSQL scaffolds merit cleanup only after confirming intended future use. Their presence is recorded, not deleted.
4. **[repetition / low] Section tilt setup:** similar handlers occur across sections. Extract only stable shared behavior if a requested change needs it; retain distinct timings and transform ownership.

No line/dependency savings are claimed because no removal/refactor was implemented or measured.

## Source versus historical material

The loading integration guide refers to missing Next.js-style files, alternate loading components, and session bypass behavior. It is not an accurate map of the present boot implementation. The attached master redesign prompt is a feature/design proposal; proposed Next.js, Prisma, auth, blog and AI features are not evidence of implementation.

The original attached HTML/CSS/JS is a predecessor, not the active bundle. Historical screenshots show older boot failures, timeline/light-mode iterations, and a Replit publishing network failure; they do not verify today's app runtime or deployment. Both resume PDFs are identical, while their project list and LinkedIn slug differ from current page content; check intended content before synchronizing either.

## Guidance for continued development

Start from the current source and repository AGENTS guidance. Reuse the custom theme, active boot callback, existing primitives, Lenis/GSAP coordination and MongoDB persistence. Keep prototypes and historical documentation distinguishable from the main app. For UI work, verify both themes, mobile navigation, keyboard behavior, reduced motion and boot-to-page transition in a browser. For API work, verify MongoDB and HTTP error behavior with the real server. Fix or explicitly account for the existing motion import/type-check blocker before claiming a clean workspace build.

This reference and the scan inventory are durable project artifacts for future sessions; they do not imply that all details will remain in conversational memory. Refresh paths/hashes and runtime checks when the checkout changes.
