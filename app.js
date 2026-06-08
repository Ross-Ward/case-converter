/* FOUNDRY-BUILT · Text Case Converter — Foundry Tools
   Hand-written, zero dependencies. UPPER, lower, Title, Sentence, camelCase,
   PascalCase, snake_case, kebab-case, CONSTANT_CASE, aLtErNaTiNg, inverse. */
(function () {
  "use strict";
  const { el, copy } = RW;
  const app = document.getElementById("app");

  const words = s => (s.match(/[A-Za-z0-9]+/g) || []);
  const SMALL = new Set(["a","an","and","as","at","but","by","for","if","in","nor","of","on","or","per","the","to","via","vs"]);

  const T = {
    "UPPERCASE": s => s.toUpperCase(),
    "lowercase": s => s.toLowerCase(),
    "Title Case": s => s.replace(/\w\S*/g, (w, i) =>
      (i !== 0 && SMALL.has(w.toLowerCase())) ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1).toLowerCase()),
    "Sentence case": s => s.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g, c => c.toUpperCase()),
    "camelCase": s => words(s).map((w, i) => i === 0 ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1).toLowerCase()).join(""),
    "PascalCase": s => words(s).map(w => w[0].toUpperCase() + w.slice(1).toLowerCase()).join(""),
    "snake_case": s => words(s).map(w => w.toLowerCase()).join("_"),
    "kebab-case": s => words(s).map(w => w.toLowerCase()).join("-"),
    "CONSTANT_CASE": s => words(s).map(w => w.toUpperCase()).join("_"),
    "aLtErNaTiNg": s => s.split("").map((c, i) => i % 2 ? c.toUpperCase() : c.toLowerCase()).join(""),
    "InVeRsE": s => s.split("").map(c => c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()).join("")
  };

  function render() {
    const input = el("textarea", { id: "in", placeholder: "Type or paste text…", oninput: refresh });
    app.replaceChildren(
      el("div.rw-card", null,
        el("label.rw-label", null, "Input"), input,
        el("div", { id: "stats", class: "rw-note", style: { marginTop: ".5rem" } })),
      el("div.rw-card", { id: "results" }));
    document.getElementById("rw-year").textContent = new Date().getFullYear();
    document.getElementById("in").value = "the quick brown fox jumps over the lazy dog";
    refresh();
  }

  function refresh() {
    const src = document.getElementById("in").value;
    document.getElementById("stats").textContent =
      `${src.length} chars · ${words(src).length} words`;
    const res = document.getElementById("results");
    res.replaceChildren(...Object.entries(T).map(([name, fn]) => {
      const value = fn(src);
      return el("div.rw-field", { style: { marginBottom: ".55rem" } },
        el("label.rw-label", null, name),
        el("div.rw-row", null,
          el("input", { type: "text", readonly: "", value }),
          el("button.rw-btn.ghost", { onclick: async e => { await copy(value); e.target.textContent = "✓"; setTimeout(() => e.target.textContent = "Copy", 900); } }, "Copy")));
    }));
  }

  render();
})();
