/**
 * Footer scene: the SVG plays its own SMIL and CSS loops. This only pauses them while the
 * footer is off screen (or for reduced motion) and adds a light pointer parallax.
 */
export function initFooter() {
  const stage = document.querySelector<SVGSVGElement>("[data-ft-stage]");
  const footer = stage?.closest<HTMLElement>(".ft");
  if (!stage || !footer) return;

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  // Riders start mid-tape so a paused scene still shows tees on the way to the shoppers.
  const still = () => {
    stage.pauseAnimations();
    stage.setCurrentTime(5.2);
  };

  let visible = false;
  const sync = () => {
    const play = visible && !reduced.matches;
    footer.classList.toggle("is-playing", play);
    if (play) stage.unpauseAnimations();
    else stage.pauseAnimations();
  };
  still();
  new IntersectionObserver(
    ([e]) => {
      visible = e.isIntersecting;
      sync();
    },
    { rootMargin: "120px 0px" },
  ).observe(footer);
  reduced.addEventListener("change", () => {
    if (reduced.matches) still();
    sync();
  });

  // Parallax: each layer drifts by its depth, eased toward the pointer.
  if (!matchMedia("(pointer: fine)").matches) return;
  const layers = [...stage.querySelectorAll<SVGGElement>("[data-depth]")].map((el) => ({
    el,
    depth: Number(el.dataset.depth) || 0,
  }));
  let tx = 0;
  let ty = 0;
  let x = 0;
  let y = 0;
  let raf = 0;
  const tick = () => {
    x += (tx - x) * 0.08;
    y += (ty - y) * 0.08;
    for (const { el, depth } of layers) el.setAttribute("transform", `translate(${(x * depth).toFixed(2)} ${(y * depth).toFixed(2)})`);
    raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.01 ? requestAnimationFrame(tick) : 0;
  };
  const kick = () => {
    if (!raf) raf = requestAnimationFrame(tick);
  };
  footer.addEventListener("pointermove", (e) => {
    if (reduced.matches) return;
    const r = stage.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    kick();
  });
  footer.addEventListener("pointerleave", () => {
    tx = 0;
    ty = 0;
    kick();
  });
}
