// Laureo – kleines Script: Jahr-Chips und Suche über search.json. Ohne Script bleiben alle Jahrgänge sichtbar.
// Keine Cookies, kein Speicher im Browser, keine fremden Server.
(function () {
  "use strict";
  var root = document.documentElement.getAttribute("data-root") || "";

  // Jahr-Chips: ein Jahrgang gewählt (anfangs der neueste oder der aus #jahr-XXXX); erneut tippen oder „Alle“ zeigt alle.
  document.querySelectorAll("[data-years]").forEach(function (box) {
    var chips = Array.prototype.slice.call(box.querySelectorAll("button[data-chip]"));
    var sections = Array.prototype.slice.call(document.querySelectorAll("section[data-year]"));
    var current = null;
    function show(year) {
      current = year;
      chips.forEach(function (c) {
        c.setAttribute("aria-pressed", String(year === null ? c.dataset.chip === "alle" : c.dataset.chip === year));
      });
      sections.forEach(function (s) { s.hidden = year !== null && s.dataset.year !== year; });
    }
    chips.forEach(function (c) {
      c.addEventListener("click", function () {
        var y = c.dataset.chip;
        show(y === "alle" || y === current ? null : y);
      });
    });
    box.hidden = false;
    var m = /^#jahr-(\d{4})$/.exec(location.hash);
    var start = m && sections.some(function (s) { return s.dataset.year === m[1]; }) ? m[1] : (chips[1] && chips[1].dataset.chip);
    show(start || null);
    if (m) {
      var target = document.getElementById("jahr-" + m[1]);
      if (target) target.scrollIntoView();
    }
  });

  // Suche
  var index = null;
  function load() {
    if (!index) {
      index = fetch(root + "search.json").then(function (r) { return r.json(); }).catch(function () { return []; });
    }
    return index;
  }
  function norm(s) {
    return (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "ss");
  }
  function find(items, q) {
    var words = norm(q).split(/\s+/).filter(Boolean);
    if (!words.length || norm(q).length < 2) return [];
    var hits = [];
    for (var i = 0; i < items.length && hits.length < 40; i++) {
      var it = items[i];
      var hay = it._n || (it._n = norm(it.t + " " + it.s + " " + it.k));
      if (words.every(function (w) { return hay.indexOf(w) >= 0; })) hits.push(it);
    }
    return hits;
  }
  function render(box, hits) {
    box.textContent = "";
    hits.forEach(function (it) {
      var a = document.createElement("a");
      a.className = "row";
      a.href = root + it.u;
      var text = document.createElement("span");
      text.className = "row-text";
      var kind = document.createElement("span");
      kind.className = "hit-kind";
      kind.textContent = it.k;
      var title = document.createElement("span");
      title.className = "row-title" + (it.k === "Buch" ? " serif" : "");
      title.textContent = it.t;
      var sub = document.createElement("span");
      sub.className = "row-sub";
      sub.textContent = it.s;
      text.appendChild(kind);
      text.appendChild(title);
      if (it.s) text.appendChild(sub);
      a.appendChild(text);
      box.appendChild(a);
    });
    box.classList.add("rows");
  }

  var head = document.querySelector("form.search");
  if (head) {
    var input = head.querySelector("input");
    var out = head.querySelector(".search-results");
    input.addEventListener("input", function () {
      var q = input.value;
      load().then(function (items) {
        var hits = find(items, q).slice(0, 12);
        render(out, hits);
        out.hidden = hits.length === 0;
      });
    });
    document.addEventListener("click", function (e) { if (!head.contains(e.target)) out.hidden = true; });
    input.addEventListener("keydown", function (e) { if (e.key === "Escape") out.hidden = true; });
  }

  var page = document.querySelector("form.search-page");
  if (page) {
    var field = page.querySelector("input");
    var list = document.getElementById("treffer");
    var none = document.getElementById("keine");
    var update = function () {
      var q = field.value;
      load().then(function (items) {
        var hits = find(items, q);
        render(list, hits);
        list.hidden = hits.length === 0;
        none.hidden = hits.length > 0 || norm(q).length < 2;
      });
    };
    field.value = new URLSearchParams(location.search).get("q") || "";
    field.addEventListener("input", update);
    page.addEventListener("submit", function (e) { e.preventDefault(); update(); });
    update();
    if (!field.value) field.focus();
  }
})();
