// Interactive figures for the "Is It Possible, and Is It Worth It?" series.
// #fig-routing: routing explorer. #fig-designs (optional): designs compared across separation.
// Plain script, loaded from the site itself after d3 and Plot (assets/vendor/observable).
// Needs no 'unsafe-eval', so the page keeps the site's strict security policy.
(function () {
  "use strict";
  if (typeof d3 === "undefined" || typeof Plot === "undefined") return;
  var fig1 = document.getElementById("fig-routing");
  var fig2 = document.getElementById("fig-designs");
  if (!fig1) return;

  // ---------- styles (scoped to .qc-fig) ----------
  var css = [
    ".qc-fig{margin:2rem 0;padding:1rem 1rem 0.5rem;border:1px solid #e4ddd0;border-radius:8px;background:#fff;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#2b2b2b}",
    ".qc-fig .qc-controls{display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:0.4rem 1.4rem;margin-bottom:0.8rem}",
    ".qc-fig .qc-group{grid-column:1/-1;font-size:0.78rem;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;color:#666;margin-top:0.4rem}",
    ".qc-fig label{display:block;font-size:0.82rem;line-height:1.3}",
    ".qc-fig label .qc-val{float:right;font-variant-numeric:tabular-nums;font-weight:600}",
    ".qc-fig input[type=range]{width:100%;accent-color:#8a4b1f}",
    ".qc-fig .qc-readout{font-size:0.86rem;line-height:1.5;margin:0.6rem 0;padding:0.6rem 0.8rem;background:#f6f3ee;border-radius:6px}",
    ".qc-fig .qc-readout b{font-variant-numeric:tabular-nums}",
    ".qc-fig figcaption{font-size:0.82rem;color:#555;margin:0.4rem 0 0.6rem}",
    ".qc-fig details{font-size:0.82rem;margin:0.4rem 0 0.6rem}",
    ".qc-fig table{border-collapse:collapse;font-variant-numeric:tabular-nums;margin-top:0.4rem}",
    ".qc-fig th,.qc-fig td{padding:0.2rem 0.6rem;border-bottom:1px solid #e4ddd0;text-align:right}",
    ".qc-fig th:first-child,.qc-fig td:first-child{text-align:left}",
    ".qc-fig button{font:inherit;font-size:0.8rem;padding:0.2rem 0.7rem;border:1px solid #cfc6b6;border-radius:4px;background:#fbfaf7;cursor:pointer}",
    ".qc-fig svg{max-width:100%;height:auto;overflow:visible}",
    ".qc-fig .qc-legend{display:flex;flex-wrap:wrap;gap:0.3rem 1rem;font-size:0.8rem;margin:0 0 0.4rem}",
    ".qc-fig .qc-legend span{display:inline-flex;align-items:center;gap:0.35rem}",
    "@media (max-width:700px){.qc-fig .qc-sticky{position:sticky;top:0;z-index:2;background:#fff;padding-top:0.3rem;border-bottom:1px solid #e4ddd0}}"
  ].join("\n");
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  // ---------- model ----------
  // Abramowitz and Stegun 7.1.26; absolute error below 1.5e-7.
  function erf(x) {
    var sign = x < 0 ? -1 : 1;
    x = Math.abs(x);
    var t = 1 / (1 + 0.3275911 * x);
    var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return sign * y;
  }
  function Phi(z) { return 0.5 * (1 + erf(z / Math.SQRT2)); }

  var V = 1; // value of a correct output: the unit everything is measured in

  // Items scoring at or above t go straight through; the rest are reviewed.
  function at(t, p, d) {
    var a = p.a, sep = (d === undefined ? p.d : d);
    var rightRev = a * Phi(t - sep);        // correct outputs sent to review
    var wrongRev = (1 - a) * Phi(t);        // wrong outputs sent to review
    var rightThru = a - rightRev;
    var wrongThru = (1 - a) - wrongRev;
    var ev = rightThru * V
      - wrongThru * p.k
      + rightRev * ((1 - p.o) * (V - p.r) - p.o * (p.k + p.r))
      + wrongRev * (p.c * (V - p.f) - (1 - p.c) * (p.k + p.r))
      - p.b;
    var R = rightRev + wrongRev;
    return {
      t: t, R: R, ev: ev,
      errQueue: R > 1e-9 ? wrongRev / R : 0,
      errOut: wrongThru + wrongRev * (1 - p.c) + rightRev * p.o
    };
  }

  function curve(p, d) {
    var sep = (d === undefined ? p.d : d), pts = [];
    var lo = -6, hi = sep + 6, n = 500;
    for (var i = 0; i <= n; i++) pts.push(at(lo + (hi - lo) * i / n, p, sep));
    return pts;
  }

  // Threshold at which exactly a share kappa of items is reviewed (R rises with t).
  function boundary(p, d, kappa) {
    var sep = (d === undefined ? p.d : d), lo = -12, hi = sep + 12;
    for (var i = 0; i < 80; i++) {
      var mid = (lo + hi) / 2;
      if (at(mid, p, sep).R > kappa) hi = mid; else lo = mid;
    }
    return at(lo, p, sep);
  }

  // Best feasible point: the grid maximum among points within capacity,
  // compared with the exact point on the capacity boundary.
  function bestFeasible(pts, kappa, p, d) {
    var best = null;
    for (var i = 0; i < pts.length; i++) {
      if (pts[i].R <= kappa + 1e-9 && (!best || pts[i].ev > best.ev)) best = pts[i];
    }
    if (p && kappa > 0 && kappa < 1) {
      var e = boundary(p, d, kappa);
      if (!best || e.ev > best.ev) best = e;
    }
    return best;
  }
  function bestAny(pts) {
    var best = pts[0];
    for (var i = 1; i < pts.length; i++) if (pts[i].ev > best.ev) best = pts[i];
    return best;
  }

  // ---------- parameters and controls ----------
  var defaults = { a: 0.8, d: 1.5, k: 3, s: 0.6, r: 0.15, f: 0.4, c: 0.9, o: 0.02, kappa: 0.4, b: 0.05 };
  var p = Object.assign({}, defaults);
  var pct = d3.format(".0%"), num = d3.format(".2f");

  var groups = [
    { name: "The model", items: [
      { key: "a", label: "Accuracy: share of outputs that are right", min: 0.3, max: 0.99, step: 0.01, fmt: pct },
      { key: "d", label: "Separation: how well confidence tells right from wrong", min: 0, max: 4, step: 0.05, fmt: num },
      { key: "b", label: "Cost to build and run, per item", min: 0, max: 0.5, step: 0.01, fmt: num }
    ]},
    { name: "Costs, relative to the value of a correct output (1)", items: [
      { key: "k", label: "Cost of an error that gets through", min: 0, max: 20, step: 0.1, fmt: d3.format(".1f") },
      { key: "s", label: "Cost of doing an item by hand", min: 0.05, max: 1, step: 0.01, fmt: num },
      { key: "r", label: "Cost of confirming a correct draft", min: 0, max: 1, step: 0.01, fmt: num },
      { key: "f", label: "Cost of fixing a wrong draft", min: 0, max: 1, step: 0.01, fmt: num }
    ]},
    { name: "The people", items: [
      { key: "c", label: "Reviewer catch rate: wrong drafts caught", min: 0, max: 1, step: 0.01, fmt: pct },
      { key: "o", label: "Overturn rate: correct drafts changed to wrong", min: 0, max: 0.2, step: 0.005, fmt: d3.format(".1%") },
      { key: "kappa", label: "Review capacity: share of items people can review", min: 0, max: 1, step: 0.01, fmt: pct }
    ]}
  ];

  var controls = document.createElement("div");
  controls.className = "qc-controls";
  var valueEls = {}, inputEls = {};
  groups.forEach(function (g) {
    var h = document.createElement("div");
    h.className = "qc-group";
    h.textContent = g.name;
    controls.appendChild(h);
    g.items.forEach(function (it) {
      var id = "qc-" + it.key;
      var lab = document.createElement("label");
      lab.setAttribute("for", id);
      var txt = document.createElement("span");
      txt.textContent = it.label;
      var val = document.createElement("span");
      val.className = "qc-val";
      lab.appendChild(val);
      lab.appendChild(txt);
      var inp = document.createElement("input");
      inp.type = "range"; inp.id = id;
      inp.min = it.min; inp.max = it.max; inp.step = it.step; inp.value = p[it.key];
      inp.addEventListener("input", function () {
        p[it.key] = +inp.value;
        val.textContent = it.fmt(p[it.key]);
        schedule();
      });
      val.textContent = it.fmt(p[it.key]);
      valueEls[it.key] = { el: val, fmt: it.fmt };
      inputEls[it.key] = inp;
      var wrap = document.createElement("div");
      wrap.appendChild(lab);
      wrap.appendChild(inp);
      controls.appendChild(wrap);
    });
  });
  var reset = document.createElement("button");
  reset.type = "button";
  reset.textContent = "Reset to defaults";
  reset.addEventListener("click", function () {
    Object.keys(defaults).forEach(function (k) {
      p[k] = defaults[k];
      inputEls[k].value = defaults[k];
      valueEls[k].el.textContent = valueEls[k].fmt(defaults[k]);
    });
    schedule();
  });
  var resetWrap = document.createElement("div");
  resetWrap.appendChild(reset);
  controls.appendChild(resetWrap);

  var chart1 = document.createElement("div");
  var readout = document.createElement("div");
  readout.className = "qc-readout";
  readout.setAttribute("aria-live", "polite");
  var cap1 = document.createElement("figcaption");
  cap1.textContent = "Figure 1. Expected value per item as more of the work is routed to people. Moving right lowers the confidence a draft needs to go straight through, so more items are reviewed. Left edge: full automation. Right edge: every item reviewed. Shaded: beyond review capacity. Dashed: the current process, every item done by hand. Hover the chart for values at each point.";
  var sticky1 = document.createElement("div");
  sticky1.className = "qc-sticky";
  sticky1.appendChild(chart1);
  fig1.appendChild(sticky1);
  fig1.appendChild(readout);
  fig1.appendChild(controls);
  fig1.appendChild(cap1);

  var chart2 = document.createElement("div");
  var cap2, table2;
  if (fig2) {
    cap2 = document.createElement("figcaption");
    cap2.textContent = "Figure 2. Expected value per item for four designs as the model's separation changes, using the settings in Figure 1. The vertical line marks the current separation. Reviewing every item is drawn faintly when capacity can't cover every item.";
    table2 = document.createElement("details");
    var legend = document.createElement("div");
    legend.className = "qc-legend";
    legend.setAttribute("aria-hidden", "true");
    fig2.appendChild(legend);
    fig2.appendChild(chart2);
    fig2.appendChild(cap2);
    fig2.appendChild(table2);
  }

  // ---------- drawing ----------
  var INK = "#2b2b2b", INK2 = "#666666", GRID = "#ece6db", SHADE = "#efe9df";
  var COLORS = { cond: "#257de0", all: "#f47230", hand: "#00b894", auto: "#f2a600" };
  var NAMES = { cond: "Review on conditions", all: "Review everything", hand: "By hand", auto: "Full automation" };
  var DASH = { cond: null, all: "6,3", hand: "2,3", auto: "10,3,2,3" };

  function width(el) { return Math.max(300, Math.min(760, el.clientWidth || fig1.clientWidth - 32 || 640)); }

  function draw() {
    var pts = curve(p);
    var hand = V - p.s;
    var best = bestFeasible(pts, p.kappa, p);
    var free = bestAny(pts);
    var plus = bestFeasible(pts, Math.min(1, p.kappa + 0.01), p);
    var shadow = (best && plus) ? (plus.ev - best.ev) / 0.01 : 0;

    var evs = pts.map(function (q) { return q.ev; }).concat([hand]);
    var ymin = d3.min(evs), ymax = d3.max(evs);
    var pad = Math.max(0.05, (ymax - ymin) * 0.08);

    var marks = [
      Plot.gridY({ stroke: GRID, strokeOpacity: 1 }),
      p.kappa < 1 ? Plot.rect([{ x1: p.kappa, x2: 1 }], { x1: "x1", x2: "x2", fill: SHADE }) : null,
      p.kappa < 1 ? Plot.text([{ x: (p.kappa + 1) / 2 }], { x: "x", frameAnchor: "bottom", dy: -8, text: function () { return "Over capacity"; }, fill: INK2, fontSize: 11 }) : null,
      Plot.ruleY([hand], { stroke: INK2, strokeDasharray: "4,4", strokeWidth: 1.5 }),
      Plot.text([{ y: hand }], { x: 0, y: "y", text: function () { return "By hand"; }, textAnchor: "start", dy: -8, dx: 4, fill: INK2, fontSize: 11 }),
      Plot.line(pts, { x: "R", y: "ev", stroke: COLORS.cond, strokeWidth: 2.25 }),
      best ? Plot.dot([best], { x: "R", y: "ev", r: 5.5, fill: COLORS.cond, stroke: "#fff", strokeWidth: 2 }) : null,
      best ? Plot.text([best], { x: "R", y: "ev", text: function () { return "Best within capacity"; }, dy: 16, dx: best.R > 0.5 ? -8 : 8, fill: INK, fontSize: 11, textAnchor: best.R > 0.5 ? "end" : "start", stroke: "#fff", strokeWidth: 3, paintOrder: "stroke" }) : null,
      Plot.ruleX(pts, Plot.pointerX({ x: "R", stroke: INK2, strokeOpacity: 0.5 })),
      Plot.dot(pts, Plot.pointerX({ x: "R", y: "ev", r: 4, fill: COLORS.cond })),
      Plot.tip(pts, Plot.pointerX({
        x: "R", y: "ev", fill: "#fff", stroke: "#d8d0c2", fontSize: 12,
        title: function (q) {
          return "Reviewed: " + pct(q.R) +
            "\nExpected value per item: " + num(q.ev) +
            "\nWrong outputs in the review queue: " + pct(q.errQueue) +
            "\nErrors reaching the outcome: " + d3.format(".1%")(q.errOut) +
            "\nConfidence threshold: " + num(q.t);
        }
      }))
    ].filter(Boolean);

    var w = width(chart1);
    var svg = Plot.plot({
      width: w, height: Math.round(Math.max(230, Math.min(380, w * 0.62))),
      marginLeft: 52, marginRight: 16, marginTop: 24, marginBottom: 44,
      style: { fontFamily: "system-ui,-apple-system,'Segoe UI',Roboto,sans-serif", fontSize: "12px", color: INK, background: "transparent" },
      x: { domain: [0, 1], tickFormat: pct, label: "Share of items reviewed by a person →", labelAnchor: "right", labelOffset: 36 },
      y: { domain: [ymin - pad, ymax + pad], label: "↑ Expected value per item", labelAnchor: "top", tickFormat: num },
      marks: marks
    });
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Expected value per item against the share of items reviewed by a person.");
    chart1.replaceChildren(svg);

    // readout
    var parts = [];
    if (best) {
      parts.push("Best design within capacity: review <b>" + pct(best.R) + "</b> of items, for an expected value of <b>" + num(best.ev) + "</b> per item, against <b>" + num(hand) + "</b> by hand.");
      var diff = best.ev - hand;
      parts.push(diff >= 0
        ? "That beats the current process by <b>" + num(diff) + "</b> per item."
        : "That is <b>" + num(-diff) + "</b> per item below the current process: at these settings, keep doing it by hand, or look for an allocation fix.");
      if (free.R > p.kappa + 0.005 && shadow > 0.0005) {
        parts.push("Capacity binds. Each extra point of review capacity is worth about <b>" + num(shadow) + "</b> per 100 items.");
      } else {
        parts.push("Capacity isn't binding: at these settings, more of it is worth nothing.");
      }
      parts.push("Wrong outputs in the review queue: <b>" + pct(best.errQueue) + "</b>. Errors reaching the outcome: <b>" + d3.format(".1%")(best.errOut) + "</b>.");
    }
    readout.innerHTML = parts.join(" ");

    if (fig2) drawDesigns(hand);
  }

  function drawDesigns(hand) {
    var rows = [], seps = d3.range(0, 4.0001, 0.05);
    var auto = p.a * V - (1 - p.a) * p.k - p.b;
    var all = p.a * ((1 - p.o) * (V - p.r) - p.o * (p.k + p.r)) + (1 - p.a) * (p.c * (V - p.f) - (1 - p.c) * (p.k + p.r)) - p.b;
    var allFeasible = p.kappa >= 0.999;
    seps.forEach(function (d) {
      var b = bestFeasible(curve(p, d), p.kappa, p, d);
      rows.push({ d: d, key: "cond", ev: b ? b.ev : NaN });
      rows.push({ d: d, key: "all", ev: all });
      rows.push({ d: d, key: "hand", ev: hand });
      rows.push({ d: d, key: "auto", ev: auto });
    });
    var order = ["cond", "all", "hand", "auto"];
    var ends = order.map(function (k) { return { key: k, ev: rows.filter(function (r) { return r.key === k; }).slice(-1)[0].ev }; });
    // Spread end labels so they don't collide.
    var ext = d3.extent(rows, function (r) { return r.ev; });
    var pad = Math.max(0.05, (ext[1] - ext[0]) * 0.08);
    var y0 = ext[0] - pad, y1 = ext[1] + pad;
    var w = width(chart2), h = Math.round(Math.max(240, Math.min(360, w * 0.58)));
    var narrow = w < 560;
    var minGap = (y1 - y0) * 15 / (h - 60);
    var sorted = ends.slice().sort(function (a, b) { return b.ev - a.ev; });
    for (var i = 1; i < sorted.length; i++) {
      if (sorted[i - 1].labelY === undefined) sorted[i - 1].labelY = sorted[i - 1].ev;
      sorted[i].labelY = Math.min(sorted[i].ev, sorted[i - 1].labelY - minGap);
    }
    if (sorted.length && sorted[0].labelY === undefined) sorted[0].labelY = sorted[0].ev;

    var marks = [Plot.gridY({ stroke: GRID, strokeOpacity: 1 })];
    order.forEach(function (k) {
      var data = rows.filter(function (r) { return r.key === k; });
      var faint = (k === "all" && !allFeasible);
      marks.push(Plot.line(data, {
        x: "d", y: "ev", stroke: COLORS[k], strokeWidth: 2.25,
        strokeDasharray: DASH[k], strokeOpacity: faint ? 0.35 : 1
      }));
    });
    marks.push(Plot.ruleX([p.d], { stroke: INK2, strokeOpacity: 0.6, strokeDasharray: "2,2" }));
    if (!narrow) marks.push(Plot.text(ends, {
      x: 4, y: "labelY", dx: 6, textAnchor: "start", fontSize: 11, fill: INK,
      text: function (e) { return NAMES[e.key] + ((e.key === "all" && !allFeasible) ? " (over capacity)" : ""); }
    }));
    marks.push(Plot.ruleX(rows.filter(function (r) { return r.key === "cond"; }), Plot.pointerX({ x: "d", stroke: INK2, strokeOpacity: 0.4 })));
    marks.push(Plot.tip(rows.filter(function (r) { return r.key === "cond"; }), Plot.pointerX({
      x: "d", y: "ev", fill: "#fff", stroke: "#d8d0c2", fontSize: 12,
      title: function (r) {
        return "Separation: " + num(r.d) +
          "\nReview on conditions: " + num(r.ev) +
          "\nReview everything: " + num(all) + (allFeasible ? "" : " (over capacity)") +
          "\nBy hand: " + num(hand) +
          "\nFull automation: " + num(auto);
      }
    })));

    var svg = Plot.plot({
      width: w, height: h,
      marginLeft: 52, marginRight: narrow ? 16 : Math.min(190, Math.round(w * 0.3)), marginTop: 20, marginBottom: 44,
      style: { fontFamily: "system-ui,-apple-system,'Segoe UI',Roboto,sans-serif", fontSize: "12px", color: INK, background: "transparent" },
      x: { domain: [0, 4], label: narrow ? "Separation →" : "Separation: how well confidence tells right from wrong →", labelAnchor: "right", labelOffset: 36 },
      y: { domain: [y0, y1], label: "↑ Expected value per item", labelAnchor: "top", tickFormat: num },
      marks: marks
    });
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Expected value per item for four designs as separation changes.");
    chart2.replaceChildren(svg);
    var leg = fig2.querySelector(".qc-legend");
    leg.innerHTML = order.map(function (k) {
      var faint = (k === "all" && !allFeasible);
      return '<span><svg width="26" height="8" aria-hidden="true"><line x1="1" y1="4" x2="25" y2="4" stroke="' + COLORS[k] +
        '" stroke-width="2.25"' + (DASH[k] ? ' stroke-dasharray="' + DASH[k] + '"' : '') + (faint ? ' stroke-opacity="0.35"' : '') +
        '/></svg>' + NAMES[k] + (faint ? " (over capacity)" : "") + '</span>';
    }).join("");

    // Table view
    var pick = [0, 1, 2, 3, 4];
    var html = "<summary>Show the numbers</summary><table><thead><tr><th>Separation</th>" +
      order.map(function (k) { return "<th>" + NAMES[k] + "</th>"; }).join("") + "</tr></thead><tbody>";
    pick.forEach(function (d) {
      html += "<tr><td>" + num(d) + "</td>" + order.map(function (k) {
        var r = rows.find(function (x) { return x.key === k && Math.abs(x.d - d) < 1e-6; });
        var v = r && isFinite(r.ev) ? num(r.ev) : "n/a";
        if (k === "all" && !allFeasible) v += "*";
        return "<td>" + v + "</td>";
      }).join("") + "</tr>";
    });
    html += "</tbody></table>" + (allFeasible ? "" : "<p>* Needs capacity to review every item.</p>");
    var open = table2.open;
    table2.innerHTML = html;
    table2.open = open;
  }

  var pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () { pending = false; draw(); });
  }
  draw();
  var lastW = fig1.clientWidth;
  window.addEventListener("resize", function () {
    if (Math.abs(fig1.clientWidth - lastW) > 20) { lastW = fig1.clientWidth; schedule(); }
  });
})();
