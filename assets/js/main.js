// ozayr.studio: language switch, prices, phone menu, hero entrance and the two moments.

import { STRINGS, PRICES, money } from "./i18n.js";
import { wordHighlight } from "./effects/word-highlight.js";
import { proximityWordmark } from "./effects/proximity-wordmark.js";

const root = document.documentElement;
const EMAIL = "contact@ozayr.studio";
const nav = document.querySelector("[data-nav]");
const menuBtn = nav.querySelector(".menu-btn");
const drawer = document.getElementById("drawer");
const statement = wordHighlight(document.querySelector("[data-statement]"));

/* ---------- language and prices ---------- */

const saved = {
  get() { try { return localStorage.getItem("lang"); } catch { return null; } },
  set(v) { try { localStorage.setItem("lang", v); } catch { /* storage unavailable */ } },
};

const fill = (text, lang) =>
  text
    .replace(/\{(base|small|cms|basic|full)\}/g, (_, key) => money(lang, PRICES[lang][key]))
    .replace("{year}", String(new Date().getFullYear()));

let lang = "en";

function setLang(next) {
  lang = STRINGS[next] ? next : "en";
  const t = STRINGS[lang];
  root.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = t[el.dataset.i18n];
    if (value != null) el.textContent = fill(value, lang);
  });
  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    el.dataset.i18nAttr.split(";").forEach((pair) => {
      const [attr, key] = pair.split(":");
      if (t[key] != null) el.setAttribute(attr, fill(t[key], lang));
    });
  });
  document.querySelectorAll("[data-price]").forEach((el) => {
    el.textContent = money(lang, PRICES[lang][el.dataset.price]);
  });
  const quote = `mailto:${EMAIL}?subject=${encodeURIComponent(t.quoteSubject)}&body=${encodeURIComponent(t.quoteBody)}`;
  document.querySelectorAll("[data-quote]").forEach((a) => { a.href = quote; });
  const order = `mailto:${EMAIL}?subject=${encodeURIComponent(t.orderSubject)}&body=${encodeURIComponent(t.orderBody)}`;
  document.querySelectorAll("[data-order]").forEach((a) => { a.href = order; });
  document.querySelectorAll("[data-template]").forEach((a) => {
    const name = a.dataset.template;
    a.href = `mailto:${EMAIL}?subject=${encodeURIComponent(t.tplSubject.replace("{name}", name))}&body=${encodeURIComponent(t.tplBody.replace("{name}", name))}`;
  });
  document.title = fill(t.metaTitle, lang);
  document.querySelector('meta[name="description"]')?.setAttribute("content", fill(t.metaDesc, lang));
  document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  menuBtn.setAttribute("aria-label", nav.hasAttribute("data-open") ? t.menuClose : t.menuOpen);
  statement.refresh();
  saved.set(lang);
}

document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
setLang(saved.get() || ((navigator.language || "").toLowerCase().startsWith("hu") ? "hu" : "en"));

/* ---------- phone menu ---------- */

function setMenu(open, { focus = true } = {}) {
  const t = STRINGS[lang];
  nav.toggleAttribute("data-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? t.menuClose : t.menuOpen);
  drawer.hidden = !open;
  document.body.classList.toggle("menu-open", open);
  if (!focus) return;
  if (open) drawer.querySelector("a, button")?.focus();
  else menuBtn.focus({ preventScroll: true });
}

menuBtn.addEventListener("click", () => setMenu(!nav.hasAttribute("data-open")));
drawer.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false, { focus: false }); });
document.addEventListener("keydown", (e) => {
  if (!nav.hasAttribute("data-open")) return;
  if (e.key === "Escape") { setMenu(false); return; }
  if (e.key !== "Tab") return;
  // keep keyboard focus inside the open menu
  const items = Array.from(nav.querySelectorAll("a[href], button")).filter((el) => el.offsetParent !== null);
  const first = items[0];
  const last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});
window.matchMedia("(min-width: 880px)").addEventListener("change", (e) => { if (e.matches) setMenu(false, { focus: false }); });

/* ---------- hero entrance, once ---------- */

function enter() {
  if (!root.classList.contains("m-enter")) return;
  root.classList.add("m-entering");
  requestAnimationFrame(() => requestAnimationFrame(() => {
    root.classList.remove("m-enter");
    setTimeout(() => root.classList.remove("m-entering"), 1200);
  }));
}
Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise((r) => setTimeout(r, 450))]).then(enter);

/* ---------- the footer name ---------- */

proximityWordmark(document.querySelector("[data-wordmark]"));
