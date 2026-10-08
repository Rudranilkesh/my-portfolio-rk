# Portfolio motion and performance

Updated 2026-10-09. Projects uses an adaptation of the supplied React Bits ScrollStack with native sticky cards and scroll-driven scaling. It shares the existing page scroll controller rather than constructing another Lenis instance. Filters remount the stack, measurements are cached on resize, and frame work runs only after scroll events. Below 768px, on short viewports, or with reduced motion, cards remain in normal document flow.

The matrix canvas repaints changing tiles instead of the entire screen, caps backing resolution, and pauses while scrolling or hidden. Touch devices use native scrolling and lighter effects. Reduced motion disables decorative canvas animation. Portrait WebP variants reduce the displayed image from 1,671,309 bytes to 23,832 or 71,374 bytes. The 3D boot scene and folder physics load in separate chunks. Cursor and glow pointer updates avoid repeated React renders.

## Controlled canvas benchmark

Three samples per viewport, 30 warm-up frames and 120 measured frames each, in the local Chromium browser. Both versions requested a 15ms glitch interval; the optimized renderer enforces a calmer 80ms minimum. Baseline was the committed full-grid renderer. These measurements isolate the background, not the full portfolio.

| Viewport | Renderer | Mean frame time, samples (ms) | Glyph draws, samples | Frames over 25ms |
| --- | --- | --- | --- | --- |
| 1366 x 768 | Baseline | 77.08 / 72.64 / 73.06 | 1,282,320 / 1,282,320 / 1,282,320 | 120 / 120 / 120 |
| 1366 x 768 | Optimized | 16.67 / 16.67 / 16.67 | 9,987 / 9,779 / 10,348 | 0 / 0 / 0 |
| 340 x 668 | Baseline | 18.33 / 17.92 / 17.92 | 265,880 / 265,880 / 265,880 | 8 / 8 / 9 |
| 340 x 668 | Optimized | 16.67 / 16.81 / 16.67 | 2,169 / 2,156 / 2,188 | 0 / 1 / 0 |

Approximately 99% fewer glyph draws. Viewport resizing is not physical-device testing; no guarantee of a particular frame rate on every device is implied.

## Repeatable check

Run `node scripts/check-background-performance.cjs`. It verifies repaint budgets, fine/coarse pointer resolution caps, reduced-motion behavior, scroll/visibility pauses, and cleanup using deterministic animation ticks. Run `pnpm --filter @workspace/portfolio run typecheck` and `pnpm --filter @workspace/portfolio run build` for application checks.

The large Three.js chunk remains a build warning and still downloads during the boot screen. Further full-page profiling on physical low-end phones would be needed to establish a device performance budget.
