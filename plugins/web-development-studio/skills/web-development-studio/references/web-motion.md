# Web motion tools

For interface work, identify the state change or action the motion should explain. Test keyboard operation, repeated or interrupted animations, and reduced motion in the live UI. For exported media, render a sample at the target size and inspect the sequence.

## Choose a tool

| Deliverable | Start here |
| --- | --- |
| React UI components and in-page motion | Use the AffectUI skill to discover components when they match the brief. Use the project's React motion library or Motion for state transitions. Consider Anime.js or GSAP for timelines and sequenced effects. |
| Canvas, vector graphics, and small animation utilities | Use Konva for interactive canvas scenes, Two.js for 2D drawing, or Lume for DOM-based 3D. Use Shifty, TweenJS, or Ola for smaller interpolation needs. Use gifenc when the output needs to be a GIF. |
| Lottie assets | Use the LottieFiles Motion Design skill for Lottie workflows and lottie-web for playback when it fits the project. |
| Product demos and exported video | Use Stageshow for an authored UI visual or cursor walkthrough, Remotion for React compositions and programmatic rendering, or Hyperframes for HTML-based motion graphics and videos. Use Motion Canvas for code-driven animated explainers and Manim for mathematical animation. |
| Web 3D and games | Use Three.js for web 3D and Game Studio for an actual game brief. Use Blender source as a reference for asset workflows. |
| Design handoff and media assets | Use Figma when the user supplies a design or requests Figma work and access is available. Use ImageGen for generated raster assets, Speech for narration, and Hatch Pet for Codex pets. Use Whisper source as a reference when transcription is in scope. |

Read installed specialist skills for the selected workflow before implementing. Install any application dependency within the project that uses it, following that project's package manager and existing conventions.

## Source inventory

Personal source checkouts, when available, live under `~/.codex/resources/web-motion/<owner>/<repo>`. Look up the repository tree or upstream docs when a file is outside a sparse checkout. Read the repository's own installation and licensing guidance before adopting code, components, or assets.

| Area | Sources |
| --- | --- |
| Product UI and motion | [AffectUI](https://github.com/flohoeller/affectui), [Motion](https://github.com/motiondivision/motion), [Anime.js](https://github.com/juliangarnier/anime), [GSAP](https://github.com/greensock/GSAP) |
| Animation and encoding | [lottie-web](https://github.com/airbnb/lottie-web), [LottieFiles Motion Design skill](https://github.com/LottieFiles/motion-design-skill), [Konva](https://github.com/konvajs/konva), [Two.js](https://github.com/jonobr1/two.js), [gifenc](https://github.com/mattdesl/gifenc), [Shifty](https://github.com/jeremyckahn/shifty), [Lume](https://github.com/lume/lume), [TweenJS](https://github.com/CreateJS/TweenJS), [Ola](https://github.com/franciscop/ola) |
| Video and explainers | [Remotion](https://github.com/remotion-dev/remotion), [Remotion skills](https://github.com/remotion-dev/skills), [Motion Canvas](https://github.com/motion-canvas/motion-canvas), [Manim](https://github.com/ManimCommunity/manim), [Sora sample app](https://github.com/openai/openai-sora-sample-app) |
| 3D | [Three.js](https://github.com/mrdoob/three.js), [Blender](https://github.com/blender/blender), [Shap-E](https://github.com/openai/shap-e) |
| Codex and plugins | [Codex](https://github.com/openai/codex), [OpenAI plugin catalog](https://github.com/openai/plugins), [Remotion plugin](https://github.com/openai/plugins/tree/main/plugins/remotion), [Hyperframes plugin](https://github.com/openai/plugins/tree/main/plugins/hyperframes), [Game Studio plugin](https://github.com/openai/plugins/tree/main/plugins/game-studio), [Figma plugin](https://github.com/openai/plugins/tree/main/plugins/figma) |
| Skills, audio, and app examples | [ImageGen](https://github.com/openai/skills/tree/main/skills/.system/imagegen), [Hatch Pet](https://github.com/openai/skills/tree/main/skills/.curated/hatch-pet), [Speech](https://github.com/openai/skills/tree/main/skills/.curated/speech), [OpenAI.fm](https://github.com/openai/openai-fm), [Whisper](https://github.com/openai/whisper), [Apps SDK examples](https://github.com/openai/openai-apps-sdk-examples) |

Source posts: [Max](https://x.com/maxinspo/status/2132094639792423271), [Niko](https://x.com/nikosolenne/status/2132251194533822661), [Ethan](https://x.com/Ethanm876/status/2132415924561121647), and [Stopslopai](https://x.com/stopslopai/status/2132502133333242105). Eight shortened links in Ethan's post point to incomplete GitHub paths. The inventory uses the matching complete links in the other posts.
