# Codebase Guidelines & Agent Instructions

Welcome, Agent! This repository is a premium, high-fidelity developer portfolio workspace containing interactive 3D and visual components. Below is the comprehensive guide to understanding this codebase's architecture, technologies, styling, and implementation standards.

---

## 📂 Project Architecture

This workspace is managed using a **`pnpm` monorepo**. It is divided into shared libraries (`lib/`) and deployable applications/environments (`artifacts/`).

### 📦 Workspace Breakdown
```mermaid
graph TD
    Root[Workspace Root] --> Libs[lib/]
    Root --> Apps[artifacts/]
    Root --> Scripts[scripts/]

    Libs --> DB[db/ - PostgreSQL DB layer (Drizzle ORM)]
    Libs --> APISpec[api-spec/ - OpenAPI Spec]
    Libs --> APIZod[api-zod/ - Zod API validation schemas]
    Libs --> APIClient[api-client-react/ - React Query hooks]

    Apps --> Portfolio[portfolio/ - Main React/Vite/Tailwind v4 App]
    Apps --> APIServer[api-server/ - Express Backend]
    Apps --> Sandbox[mockup-sandbox/ - Component preview environment]
```

- **`lib/db/`**: PostgreSQL configuration and migration scripts using Drizzle ORM (not used by the active visitor counter).
- **`lib/api-spec/`**: Houses OpenAPI specifications for the backend.
- **`lib/api-zod/`**: Contains shared Zod schema validations used by both frontend and backend.
- **`lib/api-client-react/`**: Custom TanStack Query hooks mapping to the backend API endpoints.
- **`artifacts/portfolio/`**: The primary developer portfolio front-end. It features three.js graphics, custom animations, and a retro neo-brutalist cyberpunk terminal bootloader.
- **`artifacts/api-server/`**: Express.js server providing APIs (e.g., visitor counting).
- **`artifacts/mockup-sandbox/`**: A sandbox playground to isolate, develop, and preview complex UI components.

---

## 🛠️ Technology Stack

- **Frontend Core**: React 19 (via `@types/react`), Vite 7, TypeScript, Wouter (routing), TanStack React Query.
- **Styling**: Tailwind CSS v4 (using `@tailwindcss/vite` plugin), Framer Motion, Vanilla CSS.
- **Graphics & 3D**: Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`), GSAP (GreenSock Animation Platform) for high-performance animations.
- **Backend**: Express, Pino HTTP logger, CORS, TypeScript.
- **Database**: MongoDB with Mongoose ORM.
  > [!NOTE]
  > The backend server connects to MongoDB using the `MONGODB_URI` environment variable (falling back to a local `mongodb://127.0.0.1:27017/portfolio` if not set). The visitor counter collection is managed via Mongoose in `artifacts/api-server/src/lib/mongodb.ts`.

---

## 🎨 Design & Aesthetic Guidelines

All modifications or additions to the portfolio front-end **must** adhere to the project's signature visual style:

1. **Neo-Brutalist & Cyberpunk Fusion**:
   - High contrast, dark themes (deep black `#050505`, high vibrance colors).
   - Thick solid borders (`border-2 border-border` or hard-coded dark borders).
   - Neo-brutalist drop shadows (solid block shadows like `box-shadow: 6px 6px 0px 0px hsl(var(--primary))`).
   - Monospace typography (JetBrains Mono) and large futuristic headers (Space Grotesk).
2. **Visual Micro-animations**:
   - Hover effects (e.g., translation offsets `transform -translate-x-[3px] -translate-y-[3px]`).
   - Active state compression effects.
   - Particle backdrops, glitch text effects, and custom cursors.
3. **Booting/Terminal Sequence**:
   - The site utilizes a loading terminal animation (`booting_sequence` component). Ensure any modifications to loading states or entry transitions do not break the booting completion trigger.

---

## 🔧 IDE & Tooling Notes

- **Tailwind CSS v4 at-rules**:
  - The project uses Tailwind v4 `@theme`, `@plugin`, `@custom-variant`, and `@apply` rules directly inside `.css` files.
  - Standard CSS linting warnings (`unknownAtRules`) are suppressed workspace-wide in [.vscode/settings.json](file:///d:/My-Portfolio/.vscode/settings.json). Do not remove or override this configuration.

---

## 🚀 Running the Apps Locally

To run target workspaces, use the appropriate `pnpm` filter command:

- **Start Portfolio Dev Server**:
  ```bash
  pnpm --filter @workspace/portfolio run dev
  ```
- **Start Backend API Server**:
  ```bash
  pnpm --filter @workspace/api-server run dev
  ```
- **Start Sandbox Preview**:
  ```bash
  pnpm --filter @workspace/mockup-sandbox run dev
  ```

---

## ⚠️ Development Rules

- **Database Changes**:
  - Define MongoDB schemas/models under `artifacts/api-server/src/lib/mongodb.ts` (or in modular schema subfolders inside `api-server`).
- **UI Components**:
  - Reusable primitive components belong in `artifacts/portfolio/src/components/ui/`.
  - Maintain the existing visual style tokens (custom variables defined in the `@theme` block of `index.css`).
