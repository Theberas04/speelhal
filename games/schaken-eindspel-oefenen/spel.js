// schaken: eindspel oefenen: Koning en toren tegen een koning: jaag de zwarte koning weg en geef hem mat.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var bord, gekozen, legaal, beurt, klaar = false, zetten = 0, begin = 0;
  var OPSTELLING = [[60, "w", "K"], [56, "w", "R"], [4, "z", "K"]];

  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(8, 44px);gap:2px;justify-content:center;";
  vlak.appendChild(rooster);
  var voet = document.createElement("p");
  voet.className = "klad";
  voet.style.textAlign = "center";
  vlak.appendChild(voet);

  var WAARDE = { P: 1, N: 3, B: 3, R: 5, Q: 9, K: 100 };

  function startBord() {
    var b = new Array(64).fill(null);
    if (OPSTELLING) {
      OPSTELLING.forEach(function (p) { b[p[0]] = { k: p[1], s: p[2] }; });
      return b;
    }
    var volgorde = ["R", "N", "B", "Q", "K", "B", "N", "R"];
    for (var c = 0; c < 8; c++) {
      b[c] = { k: "z", s: volgorde[c] };
      b[8 + c] = { k: "z", s: "P" };
      b[48 + c] = { k: "w", s: "P" };
      b[56 + c] = { k: "w", s: volgorde[c] };
    }
    return b;
  }

  function nieuw() {
    bord = startBord(); gekozen = -1; legaal = []; beurt = "w"; klaar = false; zetten = 0; begin = Date.now();
    Speelhal.bezig(0);
    teken();
  }

  function eigen(i, k) { return bord[i] && bord[i].k === k; }

  function zettenVan(i) {
    var st = bord[i];
    if (!st) return [];
    var r = Math.floor(i / 8), c = i % 8, uit = [], k = st.k, s = st.s;
    function doel(t) { return !bord[t] || bord[t].k !== k; }
    function schuif(dirs) {
      dirs.forEach(function (d) {
        var rr = r + d[0], cc = c + d[1];
        while (rr >= 0 && rr < 8 && cc >= 0 && cc < 8) {
          var t = rr * 8 + cc;
          if (!bord[t]) uit.push(t);
          else { if (bord[t].k !== k) uit.push(t); break; }
          rr += d[0]; cc += d[1];
        }
      });
    }
    if (s === "P") {
      var voor = k === "w" ? -1 : 1, start = k === "w" ? 6 : 1;
      if (r + voor >= 0 && r + voor < 8 && !bord[(r + voor) * 8 + c]) {
        uit.push((r + voor) * 8 + c);
        if (r === start && !bord[(r + 2 * voor) * 8 + c]) uit.push((r + 2 * voor) * 8 + c);
      }
      [-1, 1].forEach(function (dc) {
        var rr = r + voor, cc = c + dc;
        if (rr >= 0 && rr < 8 && cc >= 0 && cc < 8) {
          var t = rr * 8 + cc;
          if (bord[t] && bord[t].k !== k) uit.push(t);
        }
      });
    } else if (s === "N") {
      [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]].forEach(function (d) {
        var rr = r + d[0], cc = c + d[1];
        if (rr >= 0 && rr < 8 && cc >= 0 && cc < 8 && doel(rr * 8 + cc)) uit.push(rr * 8 + cc);
      });
    } else if (s === "K") {
      [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]].forEach(function (d) {
        var rr = r + d[0], cc = c + d[1];
        if (rr >= 0 && rr < 8 && cc >= 0 && cc < 8 && doel(rr * 8 + cc)) uit.push(rr * 8 + cc);
      });
    } else if (s === "R") { schuif([[-1, 0], [1, 0], [0, -1], [0, 1]]); }
    else if (s === "B") { schuif([[-1, -1], [-1, 1], [1, -1], [1, 1]]); }
    else if (s === "Q") { schuif([[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [-1, 1], [1, -1], [1, 1]]); }
    return uit;
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < 64; i++) {
      var r = Math.floor(i / 8), c = i % 8;
      var b = document.createElement("button");
      b.type = "button";
      var donker = (r + c) % 2 === 1;
      var bg = donker ? "#b58863" : "#f0d9b5";
      if (gekozen === i) bg = "#f6c94a";
      if (legaal.indexOf(i) >= 0) bg = bord[i] ? "#d9534f" : "#9bd07f";
      b.style.cssText = "width:44px;height:44px;font-size:1.5rem;font-weight:700;font-family:Georgia,serif;padding:0;border-radius:4px;background:" + bg + ";";
      var st = bord[i];
      if (st) {
        b.textContent = st.s === "N" ? (st.k === "w" ? "\u2658" : "\u265e")
          : st.s === "B" ? (st.k === "w" ? "\u2657" : "\u265d")
          : st.s === "R" ? (st.k === "w" ? "\u2656" : "\u265c")
          : st.s === "Q" ? (st.k === "w" ? "\u2655" : "\u265b")
          : st.s === "K" ? (st.k === "w" ? "\u2654" : "\u265a")
          : (st.k === "w" ? "\u2659" : "\u265f");
        b.style.color = st.k === "w" ? "#fff" : "#111";
        b.style.textShadow = st.k === "w" ? "0 0 3px #000,0 0 2px #000" : "0 0 2px #fff";
      }
      (function (index) { b.addEventListener("click", function () { klik(index); }); })(i);
      rooster.appendChild(b);
    }
    voet.textContent = beurt === "w" ? "Jij bent wit. Klik een stuk en dan een vak." : "Zwart denkt na\u2026";
  }

  function klik(i) {
    if (klaar || beurt !== "w") return;
    if (gekozen >= 0 && legaal.indexOf(i) >= 0) { doeZet(gekozen, i); return; }
    if (eigen(i, "w")) { gekozen = i; legaal = zettenVan(i); teken(); return; }
    gekozen = -1; legaal = [];
    teken();
  }

  function doeZet(van, naar) {
    bord[naar] = bord[van]; bord[van] = null;
    if (bord[naar].s === "P" && (Math.floor(naar / 8) === 0 || Math.floor(naar / 8) === 7)) bord[naar].s = "Q";
    zetten++; gekozen = -1; legaal = [];
    if (controle()) return;
    beurt = "z";
    Speelhal.bezig(0);
    teken();
    setTimeout(computerZet, 250);
  }

  function computerZet() {
    if (klaar || beurt !== "z") return;
    var keuzes = [];
    for (var i = 0; i < 64; i++) if (eigen(i, "z")) {
      zettenVan(i).forEach(function (t) { keuzes.push([i, t, bord[t] ? WAARDE[bord[t].s] : 0]); });
    }
    if (!keuzes.length) return einde(false);
    keuzes.sort(function (a, b) { return b[2] - a[2]; });
    var beste = keuzes.filter(function (x) { return x[2] === keuzes[0][2]; });
    var z = beste[Math.floor(Math.random() * beste.length)];
    bord[z[1]] = bord[z[0]]; bord[z[0]] = null;
    if (bord[z[1]].s === "P" && Math.floor(z[1] / 8) === 7) bord[z[1]].s = "Q";
    zetten++; beurt = "w";
    if (!controle()) { Speelhal.bezig(0); teken(); }
  }

  function controle() {
    var zk = bord.some(function (x) { return x && x.s === "K" && x.k === "z"; });
    var wk = bord.some(function (x) { return x && x.s === "K" && x.k === "w"; });
    if (!zk) { einde(true); return true; }
    if (!wk) { einde(false); return true; }
    return false;
  }

  function einde(gewonnen) {
    klaar = true;
    Speelhal.klaar({
      score: gewonnen ? Math.max(0, 400 - zetten * 5) : 0,
      tijdMs: Date.now() - begin,
      zetten: zetten,
      gewonnen: gewonnen,
      detail: gewonnen ? "de zwarte koning verslagen" : "de witte koning verloren"
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
