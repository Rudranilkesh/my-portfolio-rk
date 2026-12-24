// Keep pointer updates outside React and let the browser handle touch scrolling.
const motion = matchMedia("(prefers-reduced-motion: no-preference) and (forced-colors: none)");
let frame = 0;
let fade = 0;
let x = 0, y = 0;
let page: HTMLElement | null = null;

function dim() {
  cancelAnimationFrame(frame);
  frame = 0;
  clearTimeout(fade);
  page?.removeAttribute("data-lit");
}

function illuminate(event: PointerEvent) {
  if (!motion.matches || !event.isPrimary) return;
  if (!page?.isConnected) page = document.querySelector<HTMLElement>(".page-light");
  if (!page) return;
  x = event.clientX;
  y = event.clientY;
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    if (!page) return;
    page.style.setProperty("--light-x", x + "px");
    page.style.setProperty("--light-y", y + "px");
    if (!page.hasAttribute("data-lit")) page.setAttribute("data-lit", "");
    clearTimeout(fade);
    fade = window.setTimeout(dim, 850);
  });
}

// Touch sends pointerleave immediately after a tap. Let the glow fade on its timer.
function leave(event: PointerEvent) {
  if (event.pointerType === "mouse") dim();
}

document.addEventListener("pointermove", illuminate, { passive: true });
document.addEventListener("pointerdown", illuminate, { passive: true });
document.addEventListener("pointerleave", leave);
window.addEventListener("blur", dim);
motion.addEventListener("change", dim);

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    dim();
    document.removeEventListener("pointermove", illuminate);
    document.removeEventListener("pointerdown", illuminate);
    document.removeEventListener("pointerleave", leave);
    window.removeEventListener("blur", dim);
    motion.removeEventListener("change", dim);
  });
}
