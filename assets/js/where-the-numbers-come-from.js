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

  // Inputs: key, label, low, likely, high, bounds.
  var defs = [
    { key: "a", label: "Accuracy", lo: 0.7, m: 0.8, hi: 0.88, min: 0, max: 1 },
    { key: "d", label: "Separation", lo: 1.0, m: 1.5, hi: 2.2, min: 0, max: 6 },
    { key: "k", label: "Cost of an error that gets through", lo: 1, m: 3, hi: 8, min: 0, max: 1000 },
    { key: "s", label: "Cost of doing an item by hand", lo: 0.4, m: 0.6, hi: 0.8, min: 0, max: 100 },
    { key: "r", label: "Cost of confirming a correct draft", lo: 0.08, m: 0.15, hi: 0.3, min: 0, max: 100 },
    { key: "f", label: "Cost of fixing a wrong draft", lo: 0.25, m: 0.4, hi: 0.6, min: 0, max: 100 },
    { key: "c", label: "Reviewer catch rate", lo: 0.7, m: 0.9, hi: 0.97, min: 0, max: 1 },
    { key: "o", label: "Overturn rate", lo: 0, m: 0.02, hi: 0.06, min: 0, max: 1 },
    { key: "kappa", label: "Review capacity", lo: 0.3, m: 0.4, hi: 0.5, min: 0, max: 1 },
    { key: "b", label: "Running cost per item", lo: 0.02, m: 0.05, hi: 0.1, min: 0, max: 100 }
  ];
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
  cap.textContent = "Figure 1. How far the system's advantage over the current process moves as each input goes from its low to its high value, with the others at their likely values. The dot marks the likely case; the dashed line is break-even. Inputs whose bar crosses break-even can flip the decision on their own and are drawn darker. Units are relative to the value of a correct output.";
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

  var num = d3.format(".2f"), pct = d3.format(".0%");
  var INK = "#2b2b2b", INK2 = "#666666", GRID = "#ece6db", BAR = "#9cc3ef", BAR_FLIP = "#257de0";

  function draw() {
    var vals = read();
    if (!vals) { msg.textContent = "Each row needs low ≤ likely ≤ high, within sensible bounds (rates between 0 and 1)."; return; }
    msg.textContent = "";
    var base = point(vals, "m");
    var mid = M.advantage(base);
    var rows = defs.map(function (d) {
      var pl = Object.assign({}, base), ph = Object.assign({}, base);
      pl[d.key] = vals[d.key].lo; ph[d.key] = vals[d.key].hi;
      var al = M.advantage(pl), ah = M.advantage(ph);
      var lo = Math.min(al, ah), hi = Math.max(al, ah);
      return { label: d.label, atLow: al, atHigh: ah, lo: lo, hi: hi, swing: hi - lo, flips: lo < 0 && hi > 0 };
    }).sort(function (x, y) { return y.swing - x.swing; });

    // Simulation: all inputs drawn together from triangular distributions.
    var rand = mulberry32(20261129), N = 1000, wins = 0, sum = 0;
    for (var i = 0; i < N; i++) {
      var p = {};
      defs.forEach(function (d) { p[d.key] = triangular(rand(), vals[d.key].lo, vals[d.key].m, vals[d.key].hi); });
      var adv = M.advantage(p, 120);
      sum += adv;
      if (adv > 0) wins++;
    }

    var ext = d3.extent(rows.flatMap(function (r) { return [r.lo, r.hi]; }).concat([0, mid]));
    var pad = Math.max(0.05, (ext[1] - ext[0]) * 0.06);
    var w = Math.max(300, Math.min(760, chart.clientWidth || fig.clientWidth - 32 || 640));
    var narrow = w < 560;
    var order = rows.map(function (r) { return r.label; });
    var svg = Plot.plot({
      width: w, height: 40 + rows.length * (narrow ? 34 : 30),
      marginLeft: narrow ? 8 : 230, marginRight: 16, marginTop: narrow ? 8 : 24, marginBottom: 40,
      style: { fontFamily: "system-ui,-apple-system,'Segoe UI',Roboto,sans-serif", fontSize: "12px", color: INK, background: "transparent" },
      x: { domain: [ext[0] - pad, ext[1] + pad], label: "Advantage per item over the current process →", labelAnchor: "right", tickFormat: num, grid: true },
      y: { domain: order, label: null, axis: narrow ? null : "left", padding: 0.35 },
      marks: [
        Plot.gridX({ stroke: GRID, strokeOpacity: 1 }),
        Plot.barX(rows, { y: "label", x1: "lo", x2: "hi", fill: function (r) { return r.flips ? BAR_FLIP : BAR; }, rx: 3, insetTop: narrow ? 12 : 0 }),
        Plot.ruleX([0], { stroke: INK, strokeDasharray: "4,3", strokeWidth: 1.5 }),
        Plot.dot(rows, { y: "label", x: function () { return mid; }, r: 4, fill: INK, stroke: "#fff", strokeWidth: 1.5, dy: narrow ? 6 : 0 }),
        narrow ? Plot.text(rows, { y: "label", x: ext[0] - pad, text: function (r) { return r.label + (r.flips ? " (can flip)" : ""); }, textAnchor: "start", dy: -9, fontSize: 11, fill: INK, stroke: "#fff", strokeWidth: 3, paintOrder: "stroke" }) : null,
        !narrow ? Plot.text(rows.filter(function (r) { return r.flips; }), { y: "label", x: "hi", text: function () { return "can flip"; }, textAnchor: "start", dx: 6, fontSize: 11, fill: INK }) : null,
        Plot.tip(rows, Plot.pointerY({
          y: "label", x: "hi", fill: "#fff", stroke: "#d8d0c2", fontSize: 12,
          title: function (r) {
            return r.label +
              "\nAt its low value: " + num(r.atLow) +
              "\nAt its high value: " + num(r.atHigh) +
              "\nSwing: " + num(r.swing) + (r.flips ? "\nCan flip the decision on its own" : "");
          }
        }))
      ].filter(Boolean)
    });
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Sensitivity of the system's advantage to each input, sorted by swing.");
    chart.replaceChildren(svg);

    var flips = rows.filter(function (r) { return r.flips; }).map(function (r) { return r.label.toLowerCase(); });
    var parts = [];
    parts.push("At the likely values, the system's advantage is <b>" + num(mid) + "</b> per item" + (mid >= 0 ? "." : ": the current process wins."));
    parts.push("Drawing all ten inputs from their ranges together, the system beats the current process in <b>" + pct(wins / N) + "</b> of " + N.toLocaleString() + " draws, with an average advantage of <b>" + num(sum / N) + "</b>.");
    parts.push(flips.length
      ? "Measure first: <b>" + flips.join("</b>, <b>") + "</b>. " + (flips.length === 1 ? "It can" : "Each can") + " flip the decision on its own within its range."
      : "No single input flips the decision within its range; measure the widest bars first if the stakes justify it.");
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
