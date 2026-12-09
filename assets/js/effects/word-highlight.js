// Word highlight: the statement's words go from faint to full as it scrolls up the screen.
// Inspired by React Bits' ScrollReveal; written here in plain JavaScript for this static site.
// Without JavaScript, or with reduced motion, the text simply stays at full strength.

const BASE = 0.16; // opacity of a word that has not been reached yet
const BLUR = 4; // px of blur on a word that has not been reached yet

export function wordHighlight(el) {
  if (!el) return { refresh() {} };
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let words = [];
  let frame = 0;
  let listening = false;

  const split = () => {
    const text = el.textContent.replace(/\s+/g, " ").trim();
    el.textContent = "";
    words = text.split(" ").map((word, i) => {
      const span = document.createElement("span");
      span.className = "w";
      span.textContent = word;
      if (i) el.append(" ");
      el.append(span);
      return span;
    });
  };

  const paint = () => {
    frame = 0;
    if (reduce.matches) {
      words.forEach((w) => { w.style.opacity = ""; w.style.filter = ""; });
      return;
    }
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const start = vh * 0.85; // the first word starts when the text's top reaches 85% of the screen
    const end = vh * 0.4; // the last word is full when the text's bottom reaches 40%
    const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end + rect.height)));
    const lit = progress * words.length;
    for (let i = 0; i < words.length; i++) {
      const t = Math.min(1, Math.max(0, lit - i));
      words[i].style.opacity = String(BASE + (1 - BASE) * t);
      words[i].style.filter = t >= 1 ? "" : `blur(${(BLUR * (1 - t)).toFixed(2)}px)`;
    }
  };

  const queue = () => { if (!frame) frame = requestAnimationFrame(paint); };
  const listen = (on) => {
    if (on === listening) return;
    listening = on;
    const fn = on ? window.addEventListener : window.removeEventListener;
    fn("scroll", queue, { passive: true });
    fn("resize", queue);
  };

  split();
  new IntersectionObserver(([entry]) => { listen(entry.isIntersecting); queue(); }, { rootMargin: "20% 0px" }).observe(el);
  reduce.addEventListener?.("change", queue);
  queue();

  return { refresh() { split(); queue(); } };
}
