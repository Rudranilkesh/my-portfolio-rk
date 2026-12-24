---
name: web-development-studio
description: Design, build, or improve interactive websites and full-stack web apps. Use for web pages, dashboards, responsive components, web motion, product demos, UI visuals, and user flows that span browser, API, and data storage.
---

# Web Development Studio

## Design for the user's task

- Identify the audience, the main action, and what successful completion looks like. In an existing project, inspect the relevant routes, components, tokens, and conventions before changing them. Preserve the project's visual identity and interaction contracts unless the request changes them.
- For a new surface, choose typography, spacing, color, and imagery that support the content and its hierarchy. Build responsive layouts around real content with clear actions and visible feedback. Use motion where it explains a state change or relationship, and preserve a usable reduced-motion path.
- Choose specialist guidance only for the decisions at hand. Use Taste Skill for visual direction when the brief fits, Emil Kowalski's UI skills for interaction details and stress testing, Transitions.dev for motion recipes, and Jakub Krehel's skills for accessibility, typography, and interface review. Use the installed Unslop skill when an existing interface feels generic or AI-generated, or when the user requests a visual cleanup. Apply its design audit to the affected screens and preserve their established brand and behavior. Apply the project brief and existing conventions when guidance conflicts.

- For product demos and UI visuals, load the installed `stageshow` skill before designing the asset. Use it for product walkthroughs, animated cursor demos, and UI illustrations in heroes or feature cards. Match the product's visual language and check the asset at its intended display size. Use the implementation workflow below for functional interfaces.
- For animation-heavy UI, motion graphics, exported video, or web 3D, consult [Web motion tools](references/web-motion.md). Choose a tool for the deliverable and the project's stack. Prefer the project's current motion primitives when they meet the brief, and use the specialist skills or libraries when they fill a concrete gap.

## Implement complete flows

- Trace the interaction from each control to its actual route, handler, storage, or external service as applicable. Make loading, success, empty, and error states clear where users can encounter them. Use existing components, service boundaries, and data conventions before adding new ones.
- For a backend change, keep input validation and authorization at the server boundary. Use the project's established persistence and migration mechanisms. Consider how the flow behaves on a retry or a partial failure whenever it writes data.
- When real services or data are unavailable, use clearly identified fixtures if the task allows a preview. State which integrations remain unverified.

## Verify the result

- Run the project's relevant checks, then exercise the main flow in a real browser when available. Check a narrow and a wide viewport, keyboard navigation and visible focus, and reduced motion when motion changes.
- Exercise affected state transitions through the normal entry point. For full-stack work, verify that a successful write is reflected after refresh and that failures produce useful feedback without losing input where recovery is possible.
- Report checks actually run and any runtime conditions that prevented verification.
