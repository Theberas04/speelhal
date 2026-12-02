(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var OPL = ["...............", ".......#.......", "......###......", ".....#####.....", "....#######....", "...#########...", "...#########...", "...#..###..#...", "...#..###..#...", "...###...###...", "...###...###...", "...###...###...", "...###...###...", "...............", "..............."];                 // rijen met "#" en "."
  var N = OPL.length;

  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);
  var bord = document.createElement("div");
  bord.style.cssText = "display:grid;gap:2px;justify-content:center";
  vlak.appendChild(bord);

  var gevuld, vakken, klaar, start;

  function opl(y, x) { return OPL[y].charAt(x) === "#"; }
  function rij(y) { return OPL[y].split("").map(function (c) { return c === "#"; }); }

  function reeks(vals) {
    var uit = [], n = 0;
    for (var i = 0; i < vals.length; i++) {
      if (vals[i]) n++;
      else if (n) { uit.push(n); n = 0; }
    }
    if (n) uit.push(n);
    return uit.length ? uit : [0];
  }

  function bouw() {
    bord.innerHTML = ""; vakken = [];
    var cs = Math.max(18, Math.min(34, Math.floor((Math.min(window.innerWidth, 760) - 90) / N)));
    bord.style.gridTemplateColumns = "auto repeat(" + N + "," + cs + "px)";
    var hoek = document.createElement("div");
    bord.appendChild(hoek);
    for (var x = 0; x < N; x++) {
      var kol = [];
      for (var yy = 0; yy < N; yy++) kol.push(opl(yy, x));
      var d = document.createElement("div");
      d.style.cssText = "display:flex;flex-direction:column;justify-content:flex-end;align-items:center;" +
        "font-size:11px;color:#6b7280;line-height:1.05;white-space:pre";
      d.textContent = reeks(kol).join("\n");
      bord.appendChild(d);
    }
    for (var y2 = 0; y2 < N; y2++) {
      var r = document.createElement("div");
      r.style.cssText = "display:flex;justify-content:flex-end;align-items:center;gap:4px;" +
        "font-size:11px;color:#6b7280;padding-right:5px;white-space:nowrap";
      r.textContent = reeks(rij(y2)).join(" ");
      bord.appendChild(r);
      for (var x2 = 0; x2 < N; x2++) {
        var b = document.createElement("button");
        b.type = "button";
        b.style.cssText = "width:" + cs + "px;height:" + cs + "px;border:1px solid #c9cdd6;background:#fff;border-radius:4px;padding:0";
        (function (xx, yy) { b.addEventListener("click", function () { klik(yy, xx); }); })(x2, y2);
        vakken.push(b);
        bord.appendChild(b);
      }
    }
    beeld();
  }

  function klik(y, x) {
    if (klaar) return;
    gevuld[y][x] = !gevuld[y][x];
    beeld();
    controleer();
  }

  function beeld() {
    var teller = 0;
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      vakken[y * N + x].style.background = gevuld[y][x] ? "#2563eb" : "#fff";
      if (gevuld[y][x]) teller++;
    }
    kop.textContent = "Kleur de vakjes volgens de getallen. Gevuld: " + teller;
  }

  function controleer() {
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) if (gevuld[y][x] !== opl(y, x)) return;
    stop();
  }

  function stop() {
    klaar = true;
    var ms = Date.now() - start;
    Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, zetten: 0, gewonnen: true,
      detail: "puzzel opgelost in " + Math.round(ms / 1000) + " s" });
  }

  function nieuw() {
    gevuld = [];
    for (var y = 0; y < N; y++) { gevuld.push([]); for (var x = 0; x < N; x++) gevuld[y].push(false); }
    klaar = false; start = Date.now();
    Speelhal.bezig(0);
    bouw();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
