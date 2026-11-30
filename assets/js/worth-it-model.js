// Shared model for the "Is It Possible, and Is It Worth It?" series figures.
// Money is in any one unit, such as dollars. value defaults to 1 (relative units).
// Parameters p: value value of a correct output, a accuracy, d separation, k cost of an error that reaches the outcome,
// s cost by hand, r cost to confirm a correct draft, f cost to fix a wrong draft,
// c catch rate, o overturn rate, kappa review capacity (share of items), b running cost per item.
(function () {
  "use strict";
  var V = 1;

  // Abramowitz and Stegun 7.1.26; absolute error below 1.5e-7.
  function erf(x) {
    var sign = x < 0 ? -1 : 1;
    x = Math.abs(x);
    var t = 1 / (1 + 0.3275911 * x);
    var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return sign * y;
  }
  function Phi(z) { return 0.5 * (1 + erf(z / Math.SQRT2)); }

  // Items scoring at or above t go straight through; the rest are reviewed.
  function at(t, p, d) {
    var a = p.a, sep = (d === undefined ? p.d : d), o = p.o || 0, v = (p.value === undefined ? V : p.value);
    var rightRev = a * Phi(t - sep);
    var wrongRev = (1 - a) * Phi(t);
    var rightThru = a - rightRev;
    var wrongThru = (1 - a) - wrongRev;
    var ev = rightThru * v
      - wrongThru * p.k
      + rightRev * ((1 - o) * (v - p.r) - o * (p.k + p.r))
      + wrongRev * (p.c * (v - p.f) - (1 - p.c) * (p.k + p.r))
      - p.b;
    var R = rightRev + wrongRev;
    return { t: t, R: R, ev: ev, errQueue: R > 1e-9 ? wrongRev / R : 0, errOut: wrongThru + wrongRev * (1 - p.c) + rightRev * o };
  }

  function curve(p, d, n) {
    var sep = (d === undefined ? p.d : d), pts = [], N = n || 500;
    var lo = -6, hi = sep + 6;
    for (var i = 0; i <= N; i++) pts.push(at(lo + (hi - lo) * i / N, p, sep));
    return pts;
  }

  // Threshold at which exactly a share kappa of items is reviewed (R rises with t).
  function boundary(p, d, kappa) {
    var sep = (d === undefined ? p.d : d), lo = -12, hi = sep + 12;
    for (var i = 0; i < 60; i++) {
      var mid = (lo + hi) / 2;
      if (at(mid, p, sep).R > kappa) hi = mid; else lo = mid;
    }
    return at(lo, p, sep);
  }

  // Best point within capacity: the grid maximum among feasible points,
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

  // The decision quantity used by the sensitivity figure: expected value per item of the best
  // design within capacity, minus doing the work by hand. Positive means the system beats the current process.
  function advantage(p, n) {
    var b = bestFeasible(curve(p, undefined, n || 300), p.kappa, p);
    return (b ? b.ev : -Infinity) - ((p.value === undefined ? V : p.value) - p.s);
  }

  window.WorthIt = { V: V, Phi: Phi, at: at, curve: curve, boundary: boundary, bestFeasible: bestFeasible, bestAny: bestAny, advantage: advantage };
})();
