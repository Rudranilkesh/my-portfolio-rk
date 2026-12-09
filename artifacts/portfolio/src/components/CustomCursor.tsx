import { useEffect, useRef } from "react";
import "./CustomCursor.css";

const precisionPointer =
  "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)";
const nativeControls =
  "input, textarea, select, [contenteditable]:not([contenteditable='false']), dialog, iframe, video[controls], audio[controls], [draggable='true'], :disabled, [aria-disabled='true']";
const actions = "a[href], button, summary, [role='button'], [role='checkbox'], [role='switch']";

export default function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reticle = ref.current;
    if (!reticle) return;

    const scope = reticle.closest(".portfolio-flow");
    const media = window.matchMedia(precisionPointer);
    let frame = 0;
    let x = 0;
    let y = 0;

    function hide() {
      cancelAnimationFrame(frame);
      frame = 0;
      reticle!.removeAttribute("data-active");
      reticle!.removeAttribute("data-pressed");
    }

    function track(event: PointerEvent) {
      const target = event.target;
      if (
        !media.matches ||
        event.pointerType !== "mouse" ||
        !(target instanceof Element) ||
        !scope?.contains(target) ||
        target.closest(nativeControls) ||
        document.querySelector("dialog[open]")
      ) {
        hide();
        return;
      }

      const mode = target.closest(actions) ? "lock" : "aim";
      if (reticle!.dataset.mode !== mode) reticle!.dataset.mode = mode;
      x = event.clientX;
      y = event.clientY;
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          reticle!.style.transform = `translate3d(${x}px, ${y}px, 0)`;
          reticle!.setAttribute("data-active", "");
        });
      }
    }

    function press(event: PointerEvent) {
      if (event.button === 0 && event.pointerType === "mouse" && reticle!.hasAttribute("data-active")) {
        reticle!.setAttribute("data-pressed", "");
      }
    }

    function release() {
      reticle!.removeAttribute("data-pressed");
    }

    function leave(event: PointerEvent) {
      if (!event.relatedTarget) hide();
    }

    const listeners = new AbortController();
    const options = { signal: listeners.signal, passive: true };
    document.addEventListener("pointermove", track, options);
    document.addEventListener("pointerover", track, options);
    window.addEventListener("pointerdown", press, options);
    window.addEventListener("pointerup", release, options);
    window.addEventListener("pointercancel", hide, options);
    document.addEventListener("pointerout", leave, options);
    document.addEventListener("visibilitychange", hide, options);
    document.addEventListener("keydown", hide, options);
    document.addEventListener("contextmenu", hide, options);
    window.addEventListener("blur", hide, options);
    media.addEventListener("change", hide, options);
    return () => {
      listeners.abort();
      hide();
    };
  }, []);

  return (
    <div ref={ref} className="flight-reticle" aria-hidden="true">
      <svg viewBox="0 0 48 48" width="48" height="48" fill="none">
        <path
          className="flight-reticle-ring"
          d="M17 7h-5L7 12v5m24-10h5l5 5v5m0 14v5l-5 5h-5m-14 0h-5l-5-5v-5"
        />
        <path className="flight-reticle-axis" d="M2 24h12m20 0h12M24 2v10m0 24v10" />
        <circle className="flight-reticle-point" cx="24" cy="24" r="1.75" />
        <path className="flight-reticle-lock" d="m20 24 4-4 4 4-4 4z" />
      </svg>
    </div>
  );
}
