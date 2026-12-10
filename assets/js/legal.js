// Legal pages: show the English or Hungarian version, sharing the site's saved language
(function () {
  var get = function () { try { return localStorage.getItem("lang"); } catch (e) { return null; } };
  var set = function (v) { try { localStorage.setItem("lang", v); } catch (e) {} };
  function show(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-legal]").forEach(function (el) { el.hidden = el.getAttribute("data-legal") !== lang; });
    document.querySelectorAll("[data-set-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-set-lang") === lang)); });
    var h = document.querySelector('[data-legal="' + lang + '"] h1');
    if (h) document.title = h.textContent + " · ozayr.studio";
  }
  var start = get() || ((navigator.language || "").toLowerCase().indexOf("hu") === 0 ? "hu" : "en");
  show(start === "hu" ? "hu" : "en");
  document.querySelectorAll("[data-set-lang]").forEach(function (b) {
    b.addEventListener("click", function () { var l = b.getAttribute("data-set-lang"); set(l); show(l); document.dispatchEvent(new Event("langchange")); });
  });
})();
