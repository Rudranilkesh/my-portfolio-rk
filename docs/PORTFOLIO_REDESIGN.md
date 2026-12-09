# Portfolio flow and implementation design

## Context and goals
Adapt the information flow observed at https://jyotirmoy-portfolio.onrender.com/ to Rudranil Kesh's existing portfolio. Keep the cyberpunk yellow/blue/black theme, semantic theme variables, terminal labels, Space Grotesk, JetBrains Mono, and hard borders. Preserve the new resume and MongoDB visitor/like APIs.

The reference was inspected live: oversized two-line wordmark with a portrait beside the surname; introduction and social actions; visual two-column project gallery with detail overlays; six-step process; categorized skill lists; GitHub activity; education; journal; collaboration CTA; social footer. The supplied count of 366 cards includes repeated/animated DOM content and must not be interpreted as a requirement to create 366 cards.

## Approaches and implementation choice
An exact visual clone would lose the user's identity. Keeping the old layout would miss the requested hierarchy. The implementation adapts the reference structure using existing React and CSS, retaining original content and interactive primitives where appropriate. This choice follows the user's explicit request to implement the reference flow in the existing theme.

## Tokens and foundations
Components must use semantic foreground, muted-foreground, background, card, primary, secondary and border tokens. Shared layout spacing uses 4/8/12/16/24/32/48/64/96px increments. Page gutters must adapt from 20px to 4vw. Body copy must remain at least 16px; small terminal metadata must not carry essential information. Motion uses 180ms feedback and 400ms entrances. Content must remain readable without an entrance animation.

## Components and behavior
- Navigation must expose Work, Process, Stack, Activity, Education, Journal and Connect anchors, a direct resume link, theme control and an accessible mobile menu. Native hash anchors must work with keyboard and touch.
- Hero must feature the full-width first name, portrait and surname composition, concise personal introduction, direct work/resume/social actions and existing counters. The wordmark must have one semantic h1. Canvas enhancement must have a text fallback. Quick-link interactions must not conceal essential actions.
- Project gallery must show the six existing projects with descriptive titles, preview artwork, category, summary, and direct live/source links. Detail dialogs must support Escape, focus containment, close and focus restoration. Native details must expose implementation notes without invented results.
- Process must explain six practical stages, without unverified experience claims. Skills must use grouped lists rather than subjective percentage scores.
- Activity must load public GitHub data only when near the viewport, have loading/error/retry states, and never fabricate streaks or contributions. No token must be bundled.
- Education must retain existing institutions, dates and certificates. Journal must present honest project notes rather than invented publication dates or copied articles.
- Connect must offer direct email, resume, social links, a properly labeled optional mail composer and an honest status that does not claim mail was sent.

## State and input rules
All interactive elements must have default, hover, focus-visible and active states; disabled/busy controls must remain visibly distinct. Data sections must have loading and retryable error states. Static informational sections have no loading/disabled/error state. Hover movement must be limited to fine pointers; touch must expose the same actions by tapping. Long titles, emails and tags must wrap. Empty results must explain what is missing.

## Accessibility acceptance
- Tab must reach all actions; focus must remain visible. Mobile menu must report expanded state and close with Escape.
- Dialog focus must be trapped by the native dialog, Escape must close it, and the trigger must regain focus.
- One h1, ordered h2/h3 headings, labeled form controls and a skip-to-content link must exist.
- At 320/390/768/1024/1440px the document must not scroll horizontally.
- Normal text must meet 4.5:1 contrast and large text/UI boundaries 3:1 against their surface. Theme variables must apply in both themes.
- Reduced motion must disable nonessential canvas/entrance/scroll effects. Content must never depend on hover or animation completion to be available.

## Performance and prohibited implementations
Use native scrolling, bounded wordmark effects, lazy images and deferred public-data fetches. The main portfolio must not create a continuous Three.js scene, per-card RAF loops, fake contribution grids or continuously translating journal marquees. Boot completion must remain idempotent and offer a skip action; low-power/reduced-motion devices must avoid boot WebGL. No site can guarantee zero lag on every possible device: report actual checks and their limits.

## QA checklist
- [ ] TypeScript and production build pass.
- [ ] Desktop/mobile screenshots show the intended hierarchy.
- [ ] Menu, anchors, theme, project dialog/Escape, journal and mail composer work.
- [ ] Resume remains the new PDF; private env files remain ignored.
- [ ] API failures are honest, and GitHub failures expose retry.
- [ ] Check responsive overflow and reduced-motion fallback.
- [ ] Compare production bundle and automated background performance regression check.
