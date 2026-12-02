// Veroveraars: verover het bord door slim te zetten (reversi).
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 8, IK = 0, AI = 1;
  var RICHT = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
  var bord, klaar, begin, beurt;

  var kader = document.createElement("div");
  kader.style.cssText = "max-width:420px;width:100%;display:flex;flex-direction:column;gap:.6rem;align-items:center;";
  vlak.appendChild(kader);
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 1fr)";
  rooster.style.width = "100%"; rooster.style.gap = "3px"; rooster.style.background = "#0b6b3a";
  rooster.style.padding = "5px"; rooster.style.borderRadius = "10px";
  kader.appendChild(rooster);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.minHeight = "1.2em";
  kader.appendChild(tussen);

  function op(i) { return bord[i]; }
  function richting(i, d) {
    var r = Math.floor(i / N), c = i % N;
    var nr = r + d[0], nc = c + d[1];
    if (nr < 0 || nc < 0 || nr >= N || nc >= N) return -1;
    return nr * N + nc;
  }
  function slagen(i, speler) {
    var uit = [];
    if (bord[i] !== -1) return uit;
    RICHT.forEach(function (d) {
      var rij = [], b = richting(i, d);
      while (b >= 0 && bord[b] === 1 - speler) { rij.push(b); b = richting(b, d); }
      if (rij.length && b >= 0 && bord[b] === speler) uit = uit.concat(rij);
    });
    return uit;
  }
  function zetten(speler) {
    var uit = [];
    for (var i = 0; i < N * N; i++) if (slagen(i, speler).length) uit.push(i);
    return uit;
  }
  function teken() {
    var geldig = beurt === IK ? zetten(IK) : [];
    rooster.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var d = document.createElement("div");
      d.style.cssText = "aspect-ratio:1;border-radius:6px;background:#0e7a42;display:grid;place-items:center;";
      if (bord[i] === IK || bord[i] === AI) {
        var s = document.createElement("span");
        s.style.cssText = "width:80%;height:80%;border-radius:50%;display:block;background:" + (bord[i] === IK ? "#1b1f2a" : "#ffffff") + ";border:1px solid #0b5c33;";
        d.appendChild(s);
      } else if (geldig.indexOf(i) >= 0) {
        var hint = document.createElement("span");
        hint.style.cssText = "width:26%;height:26%;border-radius:50%;background:rgba(255,255,255,.55);";
        d.appendChild(hint);
        (function (index) { d.style.cursor = "pointer"; d.addEventListener("click", function () { speel(index); }); })(i);
      }
      rooster.appendChild(d);
    }
    var mijn = bord.filter(function (x) { return x === IK; }).length;
    var zijn = bord.filter(function (x) { return x === AI; }).length;
    tussen.textContent = "Jij " + mijn + " -- computer " + zijn;
  }
  function speel(i) {
    if (klaar || beurt !== IK) return;
    var om = slagen(i, IK);
    if (!om.length) return;
    bord[i] = IK;
    om.forEach(function (p) { bord[p] = IK; });
    Speelhal.bezig(bord.filter(function (x) { return x === IK; }).length);
    beurt = AI; teken();
    setTimeout(aiZet, 700);
  }
  function aiZet() {
    if (klaar) return;
    var z = zetten(AI);
    if (!z.length) { return beurtEinde(); }
    var beste = z[0], besteAantal = -1;
    z.forEach(function (i) { var n = slagen(i, AI).length; if (n > besteAantal) { besteAantal = n; beste = i; } });
    bord[beste] = AI;
    slagen(beste, AI).forEach(function (p) { bord[p] = AI; });
    beurt = IK;
    if (!zetten(IK).length) { if (!zetten(AI).length) return beurtEinde(); beurt = AI; teken(); return setTimeout(aiZet, 700); }
    teken();
  }
  function beurtEinde() {
    klaar = true;
    var mijn = bord.filter(function (x) { return x === IK; }).length;
    var zijn = bord.filter(function (x) { return x === AI; }).length;
    tussen.textContent = "Klaar: " + mijn + " tegen " + zijn + ".";
    Speelhal.klaar({ score: mijn, tijdMs: Date.now() - begin, zetten: 0, gewonnen: mijn > zijn, detail: mijn + " tegen " + zijn });
  }
  function nieuw() {
    bord = new Array(N * N).fill(-1);
    bord[27] = IK; bord[36] = IK; bord[28] = AI; bord[35] = AI;
    klaar = false; beurt = IK; begin = Date.now();
    tussen.textContent = "";
    Speelhal.bezig(2); teken();
  }

  window.spelOpnieuw = nieuw; nieuw();
})();