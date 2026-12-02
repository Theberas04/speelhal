// // Rush Hour moeilijk: Veel blokken, weinig ruimte.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {"n": 6, "cel": 60};
  var N = CFG.n || 6, cel = CFG.cel || 60;
  var voertuigen, start, gekozen = -1, afgelopen, startTijd, zetten;
  var KLEUR = ["#f87171", "#60a5fa", "#fbbf24", "#34d399", "#c084fc", "#f472b6", "#22d3ee", "#a3e635"];

  var houder = document.createElement("div");
  houder.style.cssText = "display:inline-block;";
  vlak.appendChild(houder);
  var bestuur = document.createElement("div");
  bestuur.style.cssText = "margin-top:12px;text-align:center;display:flex;gap:6px;justify-content:center;flex-wrap:wrap;";
  vlak.appendChild(bestuur);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik een auto aan en beweeg hem met de pijltjes of de knoppen. Rij de rode auto naar de uitgang.";
  vlak.appendChild(klad);
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  vlak.appendChild(meld);

  function bezet(voertuigen, uit) {
    var v = []; for (var i = 0; i < N * N; i++) v.push(-1);
    voertuigen.forEach(function (vt, k) {
      for (var t = 0; t < vt.len; t++) {
        var r = vt.horiz ? vt.r : vt.pos + t;
        var c = vt.horiz ? vt.pos + t : vt.c;
        v[r * N + c] = k;
      }
    });
    if (uit) return v;
    return v;
  }
  function sleutel(vt) { return vt.map(function (x) { return x.pos; }).join(","); }

  function zetPos(vt, pos) {
    var kopie = vt.map(function (x) { return { r: x.r, c: x.c, len: x.len, horiz: x.horiz, pos: x.pos, id: x.id }; });
    kopie[pos.i].pos = pos.p;
    return kopie;
  }

  function zettenVan(vt) {
    var v = bezet(vt, false);
    var uit = [];
    vt.forEach(function (x, i) {
      [-1, 1].forEach(function (d) {
        var np = x.pos + d;
        if (np < 0) return;
        if (np + x.len > N) return;
        // controleer de nieuwe kopcel(len)
        var ok = true;
        for (var t = 0; t < x.len; t++) {
          var r = x.horiz ? x.r : np + t, c = x.horiz ? np + t : x.c;
          if (r < 0 || c < 0 || r >= N || c >= N || (v[r * N + c] !== -1 && v[r * N + c] !== i)) { ok = false; break; }
        }
        if (ok) uit.push({ i: i, p: np });
      });
    });
    return uit;
  }

  function opgelost(vt) {
    var doel = vt.find(function (x) { return x.id === "X"; });
    return doel.horiz && doel.pos + doel.len === N && doel.r === 2;
  }

  function oplos(vt) {
    var startS = sleutel(vt);
    if (opgelost(vt)) return 0;
    var wacht = [vt], gezien = {}; gezien[startS] = 0;
    var kop = 0, stappen = 0;
    while (kop < wacht.length && stappen < 300000) {
      var cur = wacht[kop++]; var diepte = gezien[sleutel(cur)];
      var kids = zettenVan(cur);
      for (var k = 0; k < kids.length; k++) {
        stappen++;
        var nxt = zetPos(cur, kids[k]);
        var s = sleutel(nxt);
        if (gezien[s] !== undefined) continue;
        if (opgelost(nxt)) return diepte + 1;
        gezien[s] = diepte + 1;
        wacht.push(nxt);
      }
    }
    return -1;
  }

  function maakPuzzel() {
    for (var poging = 0; poging < 120; poging++) {
      var vt = maakOnopgelost();
      if (!vt) continue;
      if (opgelost(vt)) continue;
      var st = oplos(vt);
      if (st >= 8) { return vt; }
    }
    // laatste redmiddel: leeg bord met alleen de rode auto
    return [{ id: "X", r: 2, c: 0, len: 2, horiz: true, pos: 1 }];
  }
  function maakOnopgelost() {
    var vt = [{ id: "X", r: 2, c: 0, len: 2, horiz: true, pos: Math.floor(Math.random() * 2) }];
    var aantal = 6 + Math.floor(Math.random() * 3);
    var probeer = 0;
    while (vt.length < aantal && probeer++ < 200) {
      var horiz = Math.random() < 0.5;
      var len = Math.random() < 0.7 ? 2 : 3;
      var vast = Math.floor(Math.random() * N);
      var pos = Math.floor(Math.random() * (N - len + 1));
      var kand = { id: "" + vt.length, r: 0, c: 0, len: len, horiz: horiz, pos: pos };
      if (horiz) { kand.r = vast; } else { kand.c = vast; }
      var vrij = true;
      for (var t = 0; t < len && vrij; t++) {
        var r = horiz ? vast : pos + t, c = horiz ? pos + t : vast;
        if (vt.some(function (x) {
          for (var q = 0; q < x.len; q++) {
            var xr = x.horiz ? x.r : x.pos + q, xc = x.horiz ? x.pos + q : x.c;
            if (xr === r && xc === c) return true;
          }
          return false;
        })) vrij = false;
      }
      if (vrij) vt.push(kand);
    }
    return vt;
  }

  function teken() {
    houder.innerHTML = "";
    var v = bezet(voertuigen, false);
    var blok = document.createElement("div");
    blok.style.cssText = "display:grid;grid-template-columns:repeat(" + N + "," + cel + "px);border:3px solid #334155;position:relative;";
    houder.appendChild(blok);
    var gebruikt = {};
    voertuigen.forEach(function (x, i) {
      for (var t = 0; t < x.len; t++) {
        var r = x.horiz ? x.r : x.pos + t, c = x.horiz ? x.pos + t : x.c;
        var vak = document.createElement("div");
        var bg = x.id === "X" ? "#dc2626" : KLEUR[i % KLEUR.length];
        vak.style.cssText = "box-sizing:border-box;width:" + cel + "px;height:" + cel + "px;border:1px solid #e5e7eb;background:" + bg + ";display:grid;place-items:center;" +
          (gekozen === i ? "outline:4px solid #111827;outline-offset:-4px;" : "") + "color:#fff;font-weight:700;";
        if (t === 0) vak.textContent = x.id === "X" ? "" : x.id;
        vak.addEventListener("click", function () { gekozen = i; teken(); });
        blok.appendChild(vak);
      }
    });
    // uitgang markeren
    var ex = document.createElement("div");
    ex.style.cssText = "position:absolute;right:-3px;top:" + (2 * cel) + "px;height:" + cel + "px;width:3px;background:#0f9d58;";
    blok.appendChild(ex);
    bestuur.innerHTML = "";
    [["↑", -1, 0], ["↓", 1, 0], ["←", 0, -1], ["→", 0, 1]].forEach(function (k) {
      var kn = document.createElement("button");
      kn.type = "button"; kn.className = "knopje klein"; kn.style.cssText = "min-width:52px;min-height:48px;font-size:1.2rem;";
      kn.textContent = k[0];
      kn.addEventListener("click", function () { beweeg(k[1], k[2]); });
      bestuur.appendChild(kn);
    });
  }

  function beweeg(dr, dc) {
    if (afgelopen || gekozen < 0) return;
    var x = voertuigen[gekozen];
    if (x.horiz && dr !== 0) return;
    if (!x.horiz && dc !== 0) return;
    var d = x.horiz ? dc : dr;
    if (d === 0) return;
    var np = x.pos + d;
    if (np < 0 || np + x.len > N) return;
    var v = bezet(voertuigen, false);
    for (var t = 0; t < x.len; t++) {
      var r = x.horiz ? x.r : np + t, c = x.horiz ? np + t : x.c;
      if (v[r * N + c] !== -1 && v[r * N + c] !== gekozen) return;
    }
    x.pos = np; zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (opgelost(voertuigen)) {
      afgelopen = true;
      meld.textContent = "De rode auto is vrij!";
      Speelhal.klaar({ score: Math.max(0, 600 - zetten * 15), tijdMs: Date.now() - startTijd, zetten: zetten, gewonnen: true, detail: "rush hour in " + zetten + " zetten" });
    }
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key;
    if (k === "ArrowUp") beweeg(-1, 0);
    else if (k === "ArrowDown") beweeg(1, 0);
    else if (k === "ArrowLeft") beweeg(0, -1);
    else if (k === "ArrowRight") beweeg(0, 1);
  });

  function nieuw() {
    afgelopen = false; startTijd = Date.now(); zetten = 0; gekozen = -1; meld.textContent = "";
    voertuigen = maakPuzzel();
    Speelhal.bezig(0); teken();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
