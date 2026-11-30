// Simple figure for posts/2026-11-29-is-it-possible-and-is-it-worth-it.md
// Four sliders over the refund example; everything else held at its values.
// Uses the shared model in assets/js/worth-it-model.js. Plain script, no 'unsafe-eval'.
(function () {
  "use strict";
  if (typeof d3 === "undefined" || typeof Plot === "undefined" || typeof window.WorthIt === "undefined") return;
  var fig = document.getElementById("fig-simple");
  if (!fig) return;
  var M = window.WorthIt;

  var css = [
    ".qc-fig{margin:2rem 0;padding:1rem 1rem 0.5rem;border:1px solid #e4ddd0;border-radius:8px;background:#fff;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#2b2b2b}",
    ".qc-fig .qc-controls{display:grid;grid-template-columns:repeat(auto-fit,minmax(14rem,1fr));gap:0.5rem 1.4rem;margin-top:0.8rem}",
    ".qc-fig label{display:block;font-size:0.85rem;line-height:1.3}",
    ".qc-fig label .qc-val{float:right;font-variant-numeric:tabular-nums;font-weight:600}",
    ".qc-fig input[type=range]{width:100%;accent-color:#8a4b1f}",
    ".qc-fig .qc-designs{width:100%;border-collapse:collapse;font-size:0.88rem;margin:0.6rem 0;font-variant-numeric:tabular-nums}",
    ".qc-fig .qc-designs td{padding:0.3rem 0.4rem;border-bottom:1px solid #eee6d8}",
    ".qc-fig .qc-designs td:last-child{text-align:right;white-space:nowrap;font-weight:600}",
    ".qc-fig .qc-designs tr.qc-best td{background:#f3efe7}",
    ".qc-fig figcaption{font-size:0.82rem;color:#555;margin:0.6rem 0}",
    ".qc-fig button{font:inherit;font-size:0.8rem;padding:0.2rem 0.7rem;border:1px solid #cfc6b6;border-radius:4px;background:#fbfaf7;cursor:pointer}",
    ".qc-fig svg{max-width:100%;height:auto;overflow:visible}",
    "@media (max-width:700px){.qc-fig .qc-sticky{position:sticky;top:0;z-index:2;background:#fff;padding-top:0.3rem}}",
    "@media (max-width:600px){.qc-fig .qc-designs td{display:block;border:0;padding:0.1rem 0.4rem}.qc-fig .qc-designs td:last-child{text-align:left;padding-bottom:0.45rem;border-bottom:1px solid #eee6d8}}"
  ].join("\n");
  if (!document.getElementById("qc-fig-style-simple")) {
    var st = document.createElement("style");
    st.id = "qc-fig-style-simple";
    st.textContent = css;
    document.head.appendChild(st);
  }

  // The refund example. Money in dollars per request; times in minutes.
  var HOURLY = 50, VOLUME = 100000, BUILD = 200000, BUILD_MONTHS = 4;
  var fixed = { value: 10, s: 12 / 60 * HOURLY, r: 3 / 60 * HOURLY, b: 0.5, d: 1.5, c: 0.9, o: 0.02 };
  var defaults = { a: 0.8, k: 50, fixMin: 6, kappa: 0.4 };
  var p = Object.assign({}, defaults);

  function usd(x) {
    var s = "$" + d3.format(",.0f")(Math.abs(x));
    return x < 0 ? "-" + s : s;
  }
  function savesOrLoses(x) {
    return (x >= 0 ? "save " : "lose ") + usd(Math.abs(x));
  }
  var pct = d3.format(".0%");

  var sliders = [
    { key: "a", label: "How often the model is right", min: 0.5, max: 0.99, step: 0.01, fmt: pct },
    { key: "k", label: "Cost of a wrong decision that reaches a customer", min: 0, max: 300, step: 5, fmt: usd },
    { key: "fixMin", label: "Minutes to fix a bad draft", min: 3, max: 15, step: 0.5, fmt: function (x) { return d3.format(".1f")(x) + " min"; } },
    { key: "kappa", label: "Share of drafts reps have time to check", min: 0.05, max: 1, step: 0.05, fmt: pct }
  ];

  var sticky = document.createElement("div");
  sticky.className = "qc-sticky";
  var chart = document.createElement("div");
  sticky.appendChild(chart);
  var table = document.createElement("table");
  table.className = "qc-designs";
  table.setAttribute("aria-live", "polite");
  var controls = document.createElement("div");
  controls.className = "qc-controls";
  var inputs = {}, outs = {};
  sliders.forEach(function (s) {
    var id = "qs-" + s.key;
    var wrap = document.createElement("div");
    var lab = document.createElement("label");
    lab.setAttribute("for", id);
    var val = document.createElement("span");
    val.className = "qc-val";
    lab.appendChild(val);
    lab.appendChild(document.createTextNode(s.label));
    var inp = document.createElement("input");
    inp.type = "range"; inp.id = id; inp.min = s.min; inp.max = s.max; inp.step = s.step; inp.value = p[s.key];
    inp.addEventListener("input", function () { p[s.key] = +inp.value; val.textContent = s.fmt(p[s.key]); schedule(); });
    val.textContent = s.fmt(p[s.key]);
    inputs[s.key] = inp; outs[s.key] = { el: val, fmt: s.fmt };
    wrap.appendChild(lab); wrap.appendChild(inp);
    controls.appendChild(wrap);
  });
  var reset = document.createElement("button");
  reset.type = "button";
  reset.textContent = "Back to the refund example";
  reset.addEventListener("click", function () {
    Object.keys(defaults).forEach(function (k) {
      p[k] = defaults[k]; inputs[k].value = defaults[k]; outs[k].el.textContent = outs[k].fmt(defaults[k]);
    });
    schedule();
  });
  var resetWrap = document.createElement("div");
  resetWrap.appendChild(reset);
  controls.appendChild(resetWrap);
  var cap = document.createElement("figcaption");
  cap.textContent = "Yearly savings compared with support reps handling all 100,000 requests by hand, as reps check more of the drafts, starting with the ones the model is least sure of. Left edge: no checking. Right edge: every draft checked. The shaded area is more checking than the team has time for. Held at the example's values: $50 an hour, 12 minutes by hand, 3 minutes to confirm a draft, $0.50 per request to run, and a $200,000 build taking four months.";
  fig.appendChild(sticky);
  fig.appendChild(table);
  fig.appendChild(controls);
  fig.appendChild(cap);

  function params() {
    return Object.assign({}, fixed, { a: p.a, k: p.k, f: p.fixMin / 60 * HOURLY, kappa: p.kappa });
  }

  var INK = "#2b2b2b", INK2 = "#666666", GRID = "#ece6db", SHADE = "#efe9df", LINE = "#257de0";

  function draw() {
    var q = params();
    var base = q.value - q.s;
    var pts = M.curve(q).map(function (pt) { return { R: pt.R, save: (pt.ev - base) * VOLUME }; });
    var best = M.bestFeasible(M.curve(q), q.kappa, q);
    var bestSave = (best.ev - base) * VOLUME;
    var none = (M.at(-50, q).ev - base) * VOLUME;
    var all = (M.at(50, q).ev - base) * VOLUME;

    var ys = pts.map(function (d) { return d.save; }).concat([0]);
    var lo = d3.min(ys), hi = d3.max(ys), pad = Math.max(10000, (hi - lo) * 0.08);
    var w = Math.max(300, Math.min(760, chart.clientWidth || fig.clientWidth - 32 || 640));
    var svg = Plot.plot({
      width: w, height: Math.round(Math.max(220, Math.min(340, w * 0.55))),
      marginLeft: 70, marginRight: 14, marginTop: 20, marginBottom: 40,
      style: { fontFamily: "system-ui,-apple-system,'Segoe UI',Roboto,sans-serif", fontSize: "12px", color: INK, background: "transparent" },
      x: { domain: [0, 1], tickFormat: pct, label: "Share of drafts a rep checks", labelAnchor: "right", labelOffset: 34 },
      y: { domain: [lo - pad, hi + pad], tickFormat: function (x) { return (x < 0 ? "-$" : "$") + d3.format("~s")(Math.abs(x)); }, label: "Savings per year", labelAnchor: "top" },
      marks: [
        Plot.gridY({ stroke: GRID, strokeOpacity: 1 }),
        q.kappa < 1 ? Plot.rect([{ x1: q.kappa, x2: 1 }], { x1: "x1", x2: "x2", fill: SHADE }) : null,
        Plot.ruleY([0], { stroke: INK2, strokeDasharray: "4,4" }),
        Plot.text([{ y: 0 }], { x: 0, y: "y", text: function () { return "Today"; }, textAnchor: "start", dx: 4, dy: -8, fill: INK2, fontSize: 11 }),
        Plot.line(pts, { x: "R", y: "save", stroke: LINE, strokeWidth: 2.25 }),
        Plot.dot([{ R: best.R, save: bestSave }], { x: "R", y: "save", r: 5.5, fill: LINE, stroke: "#fff", strokeWidth: 2 }),
        Plot.ruleX(pts, Plot.pointerX({ x: "R", stroke: INK2, strokeOpacity: 0.4 })),
        Plot.tip(pts, Plot.pointerX({
          x: "R", y: "save", fill: "#fff", stroke: "#d8d0c2", fontSize: 12,
          title: function (d) { return "Check " + pct(d.R) + " of drafts\n" + savesOrLoses(d.save) + " a year"; }
        }))
      ].filter(Boolean)
    });
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Yearly savings against the share of drafts checked.");
    chart.replaceChildren(svg);

    var rows = [
      ["Let the model decide everything", none, false],
      ["Check every draft" + (q.kappa < 0.999 ? " (more than the team has time for)" : ""), all, false],
      ["Check the " + pct(best.R) + " the model is least sure of", bestSave, true]
    ];
    table.innerHTML = rows.map(function (r) {
      return "<tr" + (r[2] ? " class=\"qc-best\"" : "") + "><td>" + r[0] + "</td><td>" + savesOrLoses(r[1]) + " a year</td></tr>";
    }).join("") + "<tr><td>Wrong decisions that still reach customers, best design</td><td>" + d3.format(".1%")(best.errOut) + "</td></tr>" + "<tr><td>Months for the best design to pay back a $200,000 build, after launch</td><td>" + (bestSave > 0 ? d3.format(".1f")(BUILD / (bestSave / 12)) + " months" : "never") + "</td></tr>";
  }

  var pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () { pending = false; draw(); });
  }
  draw();
  var lastW = fig.clientWidth;
  window.addEventListener("resize", function () {
    if (Math.abs(fig.clientWidth - lastW) > 20) { lastW = fig.clientWidth; schedule(); }
  });
})();
