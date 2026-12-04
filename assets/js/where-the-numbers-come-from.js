// Sensitivity figure for posts/2026-11-29-where-the-numbers-come-from.md
// Uses the shared model in assets/js/worth-it-model.js. Plain script, no 'unsafe-eval'.
(function () {
  "use strict";
  if (typeof d3 === "undefined" || typeof Plot === "undefined" || typeof window.WorthIt === "undefined") return;
  var fig = document.getElementById("fig-sensitivity");
  if (!fig) return;
  var M = window.WorthIt;

  var css = [
    ".qc-fig{margin:2rem 0;padding:1rem 1rem 0.5rem;border:1px solid #e4ddd0;border-radius:8px;background:#fff;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#2b2b2b}",
    ".qc-fig .qc-readout{font-size:0.86rem;line-height:1.5;margin:0.6rem 0;padding:0.6rem 0.8rem;background:#f6f3ee;border-radius:6px}",
    ".qc-fig .qc-readout b{font-variant-numeric:tabular-nums}",
    ".qc-fig figcaption{font-size:0.82rem;color:#555;margin:0.4rem 0 0.6rem}",
    ".qc-fig details{font-size:0.84rem;margin:0.4rem 0 0.6rem}",
    ".qc-fig summary{cursor:pointer;font-weight:600}",
    ".qc-fig table.qc-ranges{border-collapse:collapse;margin-top:0.5rem;width:100%;font-size:0.82rem}",
    ".qc-fig table.qc-ranges th,.qc-fig table.qc-ranges td{padding:0.2rem 0.3rem;border-bottom:1px solid #eee6d8;text-align:right}",
    ".qc-fig table.qc-ranges th:first-child,.qc-fig table.qc-ranges td:first-child{text-align:left}",
    ".qc-fig table.qc-ranges input{width:4.4rem;font:inherit;font-variant-numeric:tabular-nums;padding:0.1rem 0.25rem;border:1px solid #cfc6b6;border-radius:4px;text-align:right}",
    ".qc-fig table.qc-ranges input.qc-bad{border-color:#c0392b;background:#fdf0ee}",
    ".qc-fig .qc-msg{color:#a0301f;font-size:0.8rem;min-height:1em}",
    ".qc-fig button{font:inherit;font-size:0.8rem;padding:0.2rem 0.7rem;border:1px solid #cfc6b6;border-radius:4px;background:#fbfaf7;cursor:pointer;margin-top:0.4rem}",
    ".qc-fig svg{max-width:100%;height:auto;overflow:visible}"
  ].join("\n");
  if (!document.getElementById("qc-fig-style-sens")) {
    var st = document.createElement("style");
    st.id = "qc-fig-style-sens";
    st.textContent = css;
    document.head.appendChild(st);
  }

  // Inputs for the refund example: dollars per request, minutes, and rates.
  // A correct decision is worth what it costs today ($10), held fixed.
  // fmt says how to print the input's value at each end of its bar.
  var VOLUME = 100000, VALUE = 10;
  var defs = [
    { key: "k", label: "Cost of a wrong decision", fmt: "usd", lo: 20, m: 50, hi: 200, min: 0, max: 1e6 },
    { key: "hourly", label: "Cost of a rep's hour", fmt: "usd", lo: 40, m: 50, hi: 60, min: 0, max: 1e4 },
    { key: "mhand", label: "Minutes to handle one by hand", fmt: "min", lo: 9, m: 12, hi: 15, min: 0, max: 1e4 },
    { key: "mconf", label: "Minutes to confirm a good draft", fmt: "min", lo: 2, m: 3, hi: 5, min: 0, max: 1e4 },
    { key: "mfix", label: "Minutes to fix a bad draft", fmt: "min", lo: 4, m: 6, hi: 10, min: 0, max: 1e4 },
    { key: "b", label: "Running cost per request", fmt: "usd2", lo: 0.25, m: 0.5, hi: 1, min: 0, max: 1e4 },
    { key: "a", label: "How often the model is right", fmt: "pct", lo: 0.7, m: 0.8, hi: 0.85, min: 0, max: 1 },
    { key: "d", label: "How well it flags its mistakes", fmt: "score", lo: 1.0, m: 1.5, hi: 2.0, min: 0, max: 6 },
    { key: "c", label: "Bad drafts reviewers catch", fmt: "pct", lo: 0.75, m: 0.9, hi: 0.95, min: 0, max: 1 },
    { key: "o", label: "Good drafts reviewers make wrong", fmt: "pct", lo: 0.02, m: 0.05, hi: 0.1, min: 0, max: 1 },
    { key: "kappa", label: "Share of drafts reps can check", fmt: "pct", lo: 0.4, m: 0.5, hi: 0.6, min: 0, max: 1 }
  ];
  // Converts inputs in minutes and an hourly cost into the model's dollar costs.
  function toModel(x) {
    return { value: VALUE, k: x.k, s: x.mhand / 60 * x.hourly, r: x.mconf / 60 * x.hourly, f: x.mfix / 60 * x.hourly,
             b: x.b, a: x.a, d: x.d, c: x.c, o: x.o, kappa: x.kappa };
  }
  var initial = defs.map(function (d) { return { lo: d.lo, m: d.m, hi: d.hi }; });

  var chart = document.createElement("div");
  var readout = document.createElement("div");
  readout.className = "qc-readout";
  readout.setAttribute("aria-live", "polite");
  var details = document.createElement("details");
  var summary = document.createElement("summary");
  summary.textContent = "Edit the ranges";
  details.appendChild(summary);
  var msg = document.createElement("div");
  msg.className = "qc-msg";
  var table = document.createElement("table");
  table.className = "qc-ranges";
  table.innerHTML = "<thead><tr><th>Input</th><th>Low</th><th>Likely</th><th>High</th></tr></thead>";
  var tbody = document.createElement("tbody");
  var inputs = {};
  defs.forEach(function (d) {
    var tr = document.createElement("tr");
    var th = document.createElement("td");
    th.textContent = d.label;
    tr.appendChild(th);
    inputs[d.key] = {};
    ["lo", "m", "hi"].forEach(function (w) {
      var td = document.createElement("td");
      var inp = document.createElement("input");
      inp.type = "number"; inp.step = "any"; inp.value = d[w];
      inp.setAttribute("aria-label", d.label + " " + (w === "lo" ? "low" : w === "m" ? "likely" : "high"));
      inp.addEventListener("input", schedule);
      inputs[d.key][w] = inp;
      td.appendChild(inp);
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  var reset = document.createElement("button");
  reset.type = "button";
  reset.textContent = "Reset to defaults";
  reset.addEventListener("click", function () {
    defs.forEach(function (d, i) {
      inputs[d.key].lo.value = initial[i].lo; inputs[d.key].m.value = initial[i].m; inputs[d.key].hi.value = initial[i].hi;
    });
    schedule();
  });
  details.appendChild(msg);
  details.appendChild(table);
  details.appendChild(reset);
  var cap = document.createElement("figcaption");
  cap.textContent = "Each bar is one input. It shows the system's yearly savings, compared with reps handling all 100,000 requests by hand, as that input moves across its range and everything else stays at the example's values. The labels at the ends of a bar are the input's value there. The dot is the example as written ($454,000 a year). Left of the dashed line the system loses money; a darker bar that crosses it belongs to an input that can flip the answer on its own. Edit the ranges to use your own numbers.";
  fig.appendChild(chart);
  fig.appendChild(readout);
  fig.appendChild(details);
  fig.appendChild(cap);

  function read() {
    var ok = true, vals = {};
    defs.forEach(function (d) {
      var lo = parseFloat(inputs[d.key].lo.value), m = parseFloat(inputs[d.key].m.value), hi = parseFloat(inputs[d.key].hi.value);
      var bad = !(isFinite(lo) && isFinite(m) && isFinite(hi)) || lo > m || m > hi || lo < d.min || hi > d.max;
      ["lo", "m", "hi"].forEach(function (w) { inputs[d.key][w].classList.toggle("qc-bad", bad); });
      if (bad) ok = false;
      vals[d.key] = { lo: lo, m: m, hi: hi };
    });
    return ok ? vals : null;
  }

  function point(vals, which) {
    var p = {};
    defs.forEach(function (d) { p[d.key] = vals[d.key][which]; });
    return p;
  }

  // Seeded generator so the simulation doesn't jitter between redraws.
  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function triangular(u, lo, m, hi) {
    if (hi <= lo) return m;
    var fc = (m - lo) / (hi - lo);
    return u < fc ? lo + Math.sqrt(u * (hi - lo) * (m - lo)) : hi - Math.sqrt((1 - u) * (hi - lo) * (hi - m));
  }

  var pct = d3.format(".0%");
  // Prints an input's value in its own units, for the bar-end labels.
  function fmtVal(d, v) {
    if (d.fmt === "usd") return "$" + d3.format(",.0f")(v);
    if (d.fmt === "usd2") return "$" + d3.format(",.2f")(v);
    if (d.fmt === "min") return d3.format("~g")(v) + " min";
    if (d.fmt === "pct") return d3.format("~%")(Math.round(v * 1000) / 1000);
    return v <= d.m ? "weaker" : "stronger";
  }
  function num(x) { return (x < 0 ? "-$" : "$") + d3.format(",.0f")(Math.abs(x)); }
  function short(x) { return (x < 0 ? "-$" : "$") + d3.format("~s")(Math.abs(x)); }
  var INK = "#2b2b2b", INK2 = "#666666", GRID = "#ece6db", BAR = "#9cc3ef", BAR_FLIP = "#257de0";

  function draw() {
    var vals = read();
    if (!vals) { msg.textContent = "Each row needs low <= likely <= high. Shares and rates go from 0 to 1."; return; }
    msg.textContent = "";
    var base = point(vals, "m");
    var mid = M.advantage(toModel(base)) * VOLUME;
    var rows = defs.map(function (d) {
      var pl = Object.assign({}, base), ph = Object.assign({}, base);
      pl[d.key] = vals[d.key].lo; ph[d.key] = vals[d.key].hi;
      var al = M.advantage(toModel(pl)) * VOLUME, ah = M.advantage(toModel(ph)) * VOLUME;
      var lo = Math.min(al, ah), hi = Math.max(al, ah);
      var lowEnd = al <= ah;
      return { label: d.label, name: d.label + " (" + (d.fmt === "min" ? d3.format("~g")(vals[d.key].lo) : fmtVal(d, vals[d.key].lo)) + " to " + fmtVal(d, vals[d.key].hi) + ")",
               loText: fmtVal(d, vals[d.key].lo), hiText: fmtVal(d, vals[d.key].hi),
               atLow: al, atHigh: ah, lo: lo, hi: hi, swing: hi - lo, flips: lo < 0 && hi > 0,
               leftText: lowEnd ? fmtVal(d, vals[d.key].lo) : fmtVal(d, vals[d.key].hi),
               rightText: lowEnd ? fmtVal(d, vals[d.key].hi) : fmtVal(d, vals[d.key].lo) };
    }).sort(function (x, y) { return y.swing - x.swing; });

    // Simulation: all inputs drawn together from triangular distributions.
    var rand = mulberry32(20261129), N = 1000, wins = 0, sum = 0;
    for (var i = 0; i < N; i++) {
      var p = {};
      defs.forEach(function (d) { p[d.key] = triangular(rand(), vals[d.key].lo, vals[d.key].m, vals[d.key].hi); });
      var adv = M.advantage(toModel(p), 120) * VOLUME;
      sum += adv;
      if (adv > 0) wins++;
    }

    var ext = d3.extent(rows.flatMap(function (r) { return [r.lo, r.hi]; }).concat([0, mid]));
    var w = Math.max(300, Math.min(760, chart.clientWidth || fig.clientWidth - 32 || 640));
    var narrow = w < 560;
    var pad = Math.max(10000, (ext[1] - ext[0]) * (narrow ? 0.2 : 0.14));
    var x0 = ext[0] - pad, x1 = ext[1] + pad;
    var order = rows.map(function (r) { return r.name; });
    var halo = { fill: INK, stroke: "#fff", strokeWidth: 3, paintOrder: "stroke" };
    var svg = Plot.plot({
      width: w, height: 56 + rows.length * (narrow ? 38 : 30),
      marginLeft: narrow ? 8 : 300, marginRight: 12, marginTop: 30, marginBottom: 40,
      style: { fontFamily: "system-ui,-apple-system,'Segoe UI',Roboto,sans-serif", fontSize: "12px", color: INK, background: "transparent" },
      x: { domain: [x0, x1], label: "Yearly savings from the system, compared with today", labelAnchor: "center", labelArrow: "none", tickFormat: short, grid: true, ticks: narrow ? 4 : 7 },
      y: { domain: order, label: null, axis: narrow ? null : "left", padding: 0.35 },
      marks: [
        Plot.gridX({ stroke: GRID, strokeOpacity: 1, ticks: narrow ? 4 : 7 }),
        Plot.barX(rows, { y: "name", x1: "lo", x2: "hi", fill: function (r) { return r.flips ? BAR_FLIP : BAR; }, rx: 3, insetTop: narrow ? 14 : 0 }),
        Plot.ruleX([0], { stroke: INK, strokeDasharray: "4,3", strokeWidth: 1.5 }),
        Plot.text(["loses money"], { x: 0, frameAnchor: "top", dy: -22, dx: -6, textAnchor: "end", fontSize: 11, fill: INK2 }),
        Plot.text(["saves money"], { x: 0, frameAnchor: "top", dy: -22, dx: 6, textAnchor: "start", fontSize: 11, fill: INK2 }),
        Plot.dot(rows, { y: "name", x: function () { return mid; }, r: 4, fill: INK, stroke: "#fff", strokeWidth: 1.5, dy: narrow ? 7 : 0 }),
        // End labels sit past the bar or the dot, whichever reaches further, so a short bar's labels don't land on the dot.
        Plot.text(rows, Object.assign({ y: "name", x: function (r) { return Math.min(r.lo, mid); }, text: "leftText", textAnchor: "end", dx: -8, dy: narrow ? 7 : 0, fontSize: 11 }, halo)),
        Plot.text(rows, Object.assign({ y: "name", x: function (r) { return Math.max(r.hi, mid); }, text: "rightText", textAnchor: "start", dx: 8, dy: narrow ? 7 : 0, fontSize: 11 }, halo)),
        narrow ? Plot.text(rows, Object.assign({ y: "name", x: x0, text: function (r) { return r.name + (r.flips ? ": can flip" : ""); }, textAnchor: "start", dy: -10, fontSize: 11, fontWeight: function (r) { return r.flips ? 700 : 400; } }, halo)) : null,
        Plot.tip(rows, Plot.pointerY({
          y: "name", x: "hi", fill: "#fff", stroke: "#d8d0c2", fontSize: 12,
          title: function (r) {
            function says(v) { return v >= 0 ? "saves " + num(v) : "loses " + num(-v); }
            return r.label +
              "\nAt " + r.loText + ": the system " + says(r.atLow) + " a year" +
              "\nAt " + r.hiText + ": the system " + says(r.atHigh) + " a year" +
              (r.flips ? "\nThis input alone can flip the answer" : "");
          }
        }))
      ].filter(Boolean)
    });
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Yearly savings as each input moves across its range, one bar per input, widest swing first.");
    chart.replaceChildren(svg);

    var flipRows = rows.filter(function (r) { return r.flips; });
    var flips = flipRows.map(function (r) { return r.label.toLowerCase(); });
    var parts = [];
    parts.push("At the likely values, the system " + (mid >= 0 ? "saves <b>" + num(mid) + "</b> a year." : "loses <b>" + num(-mid) + "</b> a year: today's process wins."));
    parts.push("Drawing every number from its range at once, " + N.toLocaleString("en-US") + " times, the system beats today's process in <b>" + pct(wins / N) + "</b> of draws.");
    parts.push(flips.length
      ? "Measure first: <b>" + flips.join("</b>, <b>") + "</b>. " + (flips.length === 1 ? "It is the only input that" : "Each") + " can flip the answer on its own" +
        (flips.length === 1 ? ": at " + flipRows[0].loText + " the system " + (flipRows[0].atLow >= 0 ? "saves " + num(flipRows[0].atLow) : "loses " + num(-flipRows[0].atLow)) + " a year; at " + flipRows[0].hiText + " it " + (flipRows[0].atHigh >= 0 ? "saves " + num(flipRows[0].atHigh) : "loses " + num(-flipRows[0].atHigh)) + "." : ".")
      : "No single input flips the answer within its range. Measure the widest bars first if the stakes justify it.");
    readout.innerHTML = parts.join(" ");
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
