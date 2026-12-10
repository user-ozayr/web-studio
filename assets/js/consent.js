// Cookie notice: a small glass card. The site only uses strictly necessary storage,
// so this informs rather than asks. If optional cookies are ever added, they must
// stay off until the visitor accepts them here.
(function () {
  var KEY = "cookie-notice", VERSION = "1";
  var T = {
    en: { label: "Cookie notice", title: "Cookies", text: "We only use what the site needs to work: your language choice and Cloudflare’s security cookies. No tracking, no ads.", ok: "OK", more: "Details" },
    hu: { label: "Sütitájékoztató", title: "Sütik", text: "Csak azt használjuk, ami az oldal működéséhez kell: a választott nyelvet és a Cloudflare biztonsági sütijeit. Nincs követés, nincs hirdetés.", ok: "Rendben", more: "Részletek" }
  };
  var store = {
    get: function () { try { return localStorage.getItem(KEY); } catch (e) { return null; } },
    set: function () { try { localStorage.setItem(KEY, VERSION); } catch (e) {} }
  };
  var lang = function () { return (document.documentElement.lang || "en").slice(0, 2) === "hu" ? "hu" : "en"; };
  var css = ".cc{position:fixed;z-index:2147483000;left:16px;bottom:16px;width:min(380px,calc(100vw - 32px));padding:18px 18px 16px;border-radius:18px;"
    + "background:rgba(250,248,243,.62);-webkit-backdrop-filter:blur(18px) saturate(160%);backdrop-filter:blur(18px) saturate(160%);"
    + "border:1px solid rgba(255,255,255,.7);box-shadow:0 1px 0 rgba(255,255,255,.6) inset,0 12px 32px rgba(19,19,19,.14),0 2px 6px rgba(19,19,19,.06);"
    + "color:#131313;font:14px/1.5 'Instrument Sans',system-ui,-apple-system,'Segoe UI',sans-serif;opacity:0;transform:translateY(8px);transition:opacity .24s ease,transform .24s ease}"
    + ".cc.is-in{opacity:1;transform:none}.cc[hidden]{display:none}"
    + ".cc__t{margin:0 0 4px;font-weight:600;font-size:15px;letter-spacing:-.01em}.cc__p{margin:0;color:#4a4740}"
    + ".cc__row{display:flex;align-items:center;gap:8px;margin-top:14px}"
    + ".cc__ok{font:inherit;font-weight:600;padding:8px 18px;border:0;border-radius:999px;background:#131313;color:#f3f0e8;cursor:pointer}"
    + ".cc__ok:hover{background:#2b2a27}"
    + ".cc__more{font:inherit;font-weight:500;padding:8px 12px;border-radius:999px;color:#131313;text-decoration:none}"
    + ".cc__more:hover{background:rgba(19,19,19,.06)}"
    + ".cc :focus-visible{outline:2px solid #ff5a1f;outline-offset:2px}"
    + "@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.cc{background:rgba(250,248,243,.97)}}"
    + "@media (prefers-reduced-motion:reduce){.cc{transition:none}}"
    + "@media (prefers-color-scheme:dark){.cc[data-dark]{background:rgba(28,28,30,.6);color:#f3f0e8;border-color:rgba(255,255,255,.14)}.cc[data-dark] .cc__p{color:#c9c5bc}}";
  var box;
  function build() {
    var s = document.createElement("style"); s.textContent = css; document.head.appendChild(s);
    box = document.createElement("div");
    box.className = "cc"; box.setAttribute("role", "region"); box.hidden = true;
    box.innerHTML = '<p class="cc__t"></p><p class="cc__p"></p><div class="cc__row"><button type="button" class="cc__ok"></button><a class="cc__more" href="/cookies/"></a></div>';
    box.querySelector(".cc__ok").addEventListener("click", function () { store.set(); hide(); });
    document.body.appendChild(box);
  }
  function fill() {
    if (!box) return; var t = T[lang()];
    box.setAttribute("aria-label", t.label);
    box.querySelector(".cc__t").textContent = t.title;
    box.querySelector(".cc__p").textContent = t.text;
    box.querySelector(".cc__ok").textContent = t.ok;
    box.querySelector(".cc__more").textContent = t.more;
  }
  function show(focus) {
    if (!box) build(); fill(); box.hidden = false;
    requestAnimationFrame(function () { box.classList.add("is-in"); if (focus) box.querySelector(".cc__ok").focus(); });
  }
  function hide() { if (!box) return; box.classList.remove("is-in"); setTimeout(function () { box.hidden = true; }, 240); }
  function init() {
    if (store.get() !== VERSION) show(false);
    document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-cookie-settings]"); if (b) { e.preventDefault(); show(true); } });
    new MutationObserver(fill).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
