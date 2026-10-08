/**
 * ╔═══════════════════════════════════════════════════════════════════════════════╗
 * ║                   PORTFOLIO LOADING PAGE INTEGRATION GUIDE                    ║
 * ╚═══════════════════════════════════════════════════════════════════════════════╝
 */

// ─────────────────────────────────────────────────────────────────────────────────
// 📋 PROJECT STRUCTURE
// ─────────────────────────────────────────────────────────────────────────────────

portfolio/
├── src/
│   ├── App.tsx                          ← MAIN APP (now with loading screen)
│   ├── main.tsx                         ← ENTRY POINT (imports loading styles)
│   ├── components/
│   │   ├── LoadingScreenClient.tsx      ← Loading screen with Matrix rain
│   │   ├── DecryptedText.tsx            ← Animated text decryption effect
│   │   ├── LetterGlitch.tsx             ← Background glitch effect
│   │   ├── Navbar.tsx                   ← Navigation bar
│   │   ├── Hero.tsx                     ← Hero section
│   │   ├── CustomCursor.tsx             ← Custom cursor with theme-aware colors
│   │   └── ... (other components)
│   ├── styles/
│   │   ├── index.css                    ← Global styles
│   │   └── loading-screen.css           ← Loading screen specific styles (NEW)
│   ├── pages/
│   │   ├── Home.tsx                     ← Main home page
│   │   └── not-found.tsx                ← 404 page
│   ├── contexts/
│   │   └── ThemeContext.tsx             ← Dark/Light theme management
│   └── lib/
│       └── utils.ts
│
└── loding page/                         ← (Legacy Next.js loading page - reference only)
    └── src/
        ├── app/
        │   ├── components/
        │   │   ├── LoadingScreenClient.tsx  ← Original Next.js version
        │   │   └── DecryptedText.tsx        ← Original Next.js version
        │   └── page.tsx
        └── package.json


// ─────────────────────────────────────────────────────────────────────────────────
// 🔗 CONNECTION FLOW
// ─────────────────────────────────────────────────────────────────────────────────

1. USER VISITS SITE
   └─> main.tsx loads
       └─> imports App.tsx + loading-screen.css
           └─> App.tsx initializes

2. APP INITIALIZATION (App.tsx)
   ├─> ThemeProvider wraps everything
   ├─> QueryClient setup
   ├─> LoadingScreenClient component shows (if loadingComplete === false)
   │   ├─> Matrix code rain animation starts
   │   ├─> Portrait reveal with cinematic transitions
   │   ├─> DecryptedText animation for name reveal
   │   ├─> Progress bar animation (0-100%)
   │   ├─> Exit sequence: gradient dissolve, content fade
   │   └─> onComplete callback triggers handleLoadingComplete()
   │
   └─> Main Portfolio Content shows (if loadingComplete === true)
       ├─> LetterGlitch background effect
       ├─> Navbar with 3D hover effects + particle system
       ├─> Home page routes (Hero, Projects, Skills, etc.)
       └─> CustomCursor with theme-aware colors

3. SESSION PERSISTENCE
   └─> sessionStorage.setItem("hasSeenLoading", "true")
       └─> On page refresh, loading screen skips automatically


// ─────────────────────────────────────────────────────────────────────────────────
// 🎨 LOADING SCREEN FEATURES
// ─────────────────────────────────────────────────────────────────────────────────

✓ Matrix Code Rain Canvas
  - Premium dark steel palette (not neon green)
  - Cold white-blue head with gradient trails
  - Resizable, responsive, high-performance
  - Custom character set (Latin + Japanese)

✓ Portrait Reveal
  - Cinematic mask slide-up effect
  - Subtle vignetting and tinting
  - Professional shadow effects
  - Object-fit image optimization

✓ Encrypted Name Animation
  - DecryptedText component reveals "RUDRANIL KESH"
  - Sequential character reveal
  - Smooth color transitions
  - Glowing text effects

✓ Progress Bar
  - 3.2 second duration with eased animation
  - Gradient fill with glow effect
  - Animated counter (000-100%)
  - "Initializing" label

✓ Cinematic Exit
  - Content drifts up and fades
  - Portrait re-masks with scale effect
  - Matrix rain fades out
  - Corner brackets dissolve
  - Letterbox bars retract
  - Gradient dissolve overlay with scale

✓ Frame Elements
  - Corner brackets [TL, TR, BL, BR]
  - Letterbox top/bottom bars
  - Scan lines effect (animated drift)
  - Vignette overlay

✓ Responsive Design
  - Mobile-optimized dimensions
  - Flexible layouts with clamp() units
  - Touch-friendly (disables on touch devices)
  - Handles all viewport sizes


// ─────────────────────────────────────────────────────────────────────────────────
// ⚙️ CUSTOMIZATION OPTIONS
// ─────────────────────────────────────────────────────────────────────────────────

1. MODIFY LOADING TIMELINE (LoadingScreenClient.tsx)
   - Adjust timing: change duration values in GSAP timeline
   - Phase 0: Corners appear (0.6s)
   - Phase 1: Matrix fade in (2.0s)
   - Phase 2: Portrait reveal (1.2s)
   - Phase 3: Divider line (0.8s)
   - Phase 4: Name container (0.6s)
   - Phase 5: Role subtitle (0.6s)
   - Phase 6: Progress bar (3.2s)

2. MODIFY COLORS & PALETTE (LoadingScreenClient.tsx)
   - STEEL_BRIGHT: '#c8d6e5'
   - STEEL_MID: '#6b7f94'
   - STEEL_DIM: '#1e2a35'
   - ACCENT_BRIGHT: '#8ba7c0'
   - ACCENT_MID: '#4a6070'

3. MODIFY STYLES (loading-screen.css)
   - All CSS variables and values are clearly labeled
   - Media queries for mobile responsive design
   - Will-change properties for performance

4. MODIFY CONTENT
   - Portrait image path: LoadingScreenClient.tsx line ~340
   - Name text: "Rudranil Kesh" (search/replace)
   - Role text: "Designer & Developer"
   - Init label: "Initializing"


// ─────────────────────────────────────────────────────────────────────────────────
// 🚀 DEPLOYMENT CHECKLIST
// ─────────────────────────────────────────────────────────────────────────────────

Before production:

□ Verify portrait image path is correct
  └─> `/assets/images/image-1783655669500.png`

□ Test on multiple browsers
  └─> Chrome, Firefox, Safari, Edge

□ Test on mobile devices
  └─> iOS, Android, tablets

□ Performance check
  └─> DevTools Performance tab
  └─> FCP < 3s, LCP < 4s

□ Accessibility
  └─> ARIA labels on portrait
  └─> Font sizes readable on mobile

□ Session storage handling
  └─> Clear cookies/storage to re-test loading

□ Theme switching
  └─> Toggle dark/light mode during loading
  └─> Verify cursor colors adapt


// ─────────────────────────────────────────────────────────────────────────────────
// 🔧 KNOWN CONSIDERATIONS
// ─────────────────────────────────────────────────────────────────────────────────

1. First Load Performance
   - Canvas rendering is heavy; uses requestAnimationFrame
   - Matrix effects are GPU-accelerated
   - All assets should be preloaded/optimized

2. Mobile Experience
   - Touch devices skip custom cursor
   - Reduced animation complexity may be needed on low-end devices
   - Font sizes use clamp() for responsiveness

3. Browser Compatibility
   - Requires modern browser (ES2020+)
   - Canvas 2D context support
   - CSS transforms and gradients

4. Styling Conflicts
   - Loading screen uses fixed positioning (z-index: 9999)
   - Portal-like isolation from main app
   - No style leakage to main portfolio


// ─────────────────────────────────────────────────────────────────────────────────
// 📊 COMPONENT DEPENDENCIES
// ─────────────────────────────────────────────────────────────────────────────────

App.tsx
├─> LoadingScreenClient.tsx
│   ├─> DecryptedText.tsx (framer-motion)
│   ├─> AppImage.tsx (custom image component)
│   └─> gsap (animation library)
├─> ThemeProvider
├─> TooltipProvider
├─> LetterGlitch.tsx
└─> Home.tsx + Router

LoadingScreenClient Dependencies:
- framer-motion / motion/react
- gsap
- Custom CSS classes from loading-screen.css
- Portrait image asset


// ─────────────────────────────────────────────────────────────────────────────────
// 🎯 NEXT STEPS
// ─────────────────────────────────────────────────────────────────────────────────

1. ✅ Integration complete - Loading page connected
2. Test the full flow:
   - pnpm --filter @workspace/portfolio run dev
   - Visit http://localhost:5173
   - Watch loading animation play
   - Verify transition to main portfolio
3. Customize colors and timing as desired
4. Deploy to production


// ─────────────────────────────────────────────────────────────────────────────────
// 📞 SUPPORT FILES
// ─────────────────────────────────────────────────────────────────────────────────

Created/Modified:
- src/App.tsx                          [MODIFIED] - Added loading state management
- src/main.tsx                         [MODIFIED] - Imported loading-screen.css
- src/styles/loading-screen.css        [CREATED]  - All loading screen styles
- src/components/LoadingScreenClient.tsx         [EXISTS] - Already adapted for React
- src/components/DecryptedText.tsx               [EXISTS] - Already adapted for React


Made by: AI Assistant
Date: 2026-07-10
Version: 1.0
*/

/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * END OF INTEGRATION GUIDE
 * ═══════════════════════════════════════════════════════════════════════════════
 */
