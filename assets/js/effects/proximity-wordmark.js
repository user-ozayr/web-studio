// Proximity wordmark: near the pointer, letters of the footer name thin and narrow
// (variable font axes wght 700 to 400 and wdth 100 to 75), with a gaussian falloff.
// Inspired by React Bits' VariableProximity; written here in plain JavaScript.
// Fine pointers only, and off with reduced motion.

export function proximityWordmark(el, { radius = 220, smoothing = 0.25 } = {}) {
  if (!el) return;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!fine.matches || reduce.matches) return;

  const letters = Array.from(el.querySelectorAll(".l"));
  const state = letters.map(() => ({ w: 700, d: 100 }));
  const sigma = radius / 2;
  let px = -1e5;
  let py = -1e5;
  let frame = 0;

  const tick = () => {
    frame = 0;
    let settling = false;
    letters.forEach((letter, i) => {
      const r = letter.getBoundingClientRect();
      const dx = px - (r.left + r.width / 2);
      const dy = py - (r.top + r.height / 2);
      const f = Math.exp(-(dx * dx + dy * dy) / (2 * sigma * sigma));
      const s = state[i];
      const tw = 700 - 300 * f;
      const td = 100 - 25 * f;
      s.w += (tw - s.w) * (1 - smoothing);
      s.d += (td - s.d) * (1 - smoothing);
      if (Math.abs(tw - s.w) > 0.5 || Math.abs(td - s.d) > 0.2) settling = true;
      letter.style.fontVariationSettings = `"wght" ${s.w.toFixed(1)}, "wdth" ${s.d.toFixed(1)}`;
    });
    if (settling) frame = requestAnimationFrame(tick);
  };

  const move = (e) => {
    px = e.clientX;
    py = e.clientY;
    if (!frame) frame = requestAnimationFrame(tick);
  };
  const leave = () => {
    px = -1e5;
    py = -1e5;
    if (!frame) frame = requestAnimationFrame(tick);
  };

  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      window.addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
    } else {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      leave();
    }
  }).observe(el);
}
