// Zoek de tweeling: tussen alle plaatjes zitten er twee precies gelijk. Tik ze aan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUREN = ["#e05353", "#4b7bec", "#0f9d58", "#f59e0b", "#8b5cf6", "#0e7490", "#d946a0", "#78350f"];
  var VORMEN = ["rond", "vierkant", "driehoek"];
  var KOL = 4, RIJ = 3, cellen = [], gekozen = [], ronde = 0, RONDES = 3, klaar = false, zetten = 0;
  var doek = document.createElement("canvas"); doek.width = 320; doek.height = 240;
  doek.style.cssText = "background:#f7f8fc;border-radius:12px;cursor:pointer;";
  var ctx = doek.getContext("2d");
  var kop = document.createElement("p"); kop.className = "vraag";
  vlak.appendChild(kop); vlak.appendChild(doek);

  function vorm(cx, cy, k, v) {
    ctx.fillStyle = k; ctx.beginPath();
    if (v === "rond") { ctx.arc(cx, cy, 22, 0, Math.PI * 2); ctx.fill(); }
    else if (v === "vierkant") { ctx.fillRect(cx - 20, cy - 20, 40, 40); }
    else { ctx.moveTo(cx, cy - 22); ctx.lineTo(cx + 22, cy + 18); ctx.lineTo(cx - 22, cy + 18); ctx.closePath(); ctx.fill(); }
  }
  function maakCellen() {
    var combos = [];
    for (var i = 0; i < KLEUREN.length; i++) for (var j = 0; j < VORMEN.length; j++) combos.push({ k: KLEUREN[i], v: VORMEN[j] });
    combos.sort(function () { return Math.random() - 0.5; });
    var nodig = KOL * RIJ, uniek = combos.slice(0, nodig - 1);
    var dubbel = uniek[Math.floor(Math.random() * uniek.length)];
    cellen = uniek.concat([dubbel]);
    cellen.sort(function () { return Math.random() - 0.5; });
  }
  function teken() {
    ctx.clearRect(0, 0, 320, 240);
    for (var i = 0; i < cellen.length; i++) {
      var c = cellen[i], kol = i % KOL, rij = Math.floor(i / KOL);
      var cx = 40 + kol * 80, cy = 40 + rij * 80;
      vorm(cx, cy, c.k, c.v);
      if (gekozen.indexOf(i) >= 0) { ctx.strokeStyle = "#111827"; ctx.lineWidth = 4; ctx.strokeRect(cx - 32, cy - 32, 64, 64); }
    }
  }
  function nieuw() { ronde = 0; zetten = 0; klaar = false; Speelhal.bezig(0); nieuweRonde(); }
  function nieuweRonde() {
    if (ronde >= RONDES) return einde();
    gekozen = []; maakCellen();
    kop.textContent = "Zoek de twee gelijke plaatjes (" + (ronde + 1) + " van " + RONDES + ").";
    teken();
  }
  doek.addEventListener("click", function (e) {
    if (klaar) return;
    var r = doek.getBoundingClientRect();
    var x = (e.clientX - r.left) * doek.width / r.width, y = (e.clientY - r.top) * doek.height / r.height;
    var kol = Math.round((x - 40) / 80), rij = Math.round((y - 40) / 80);
    if (kol < 0 || rij < 0 || kol >= KOL || rij >= RIJ) return;
    var i = rij * KOL + kol;
    if (gekozen.indexOf(i) >= 0) return;
    gekozen.push(i); zetten++;
    Speelhal.bezig(gekozen.length);
    if (gekozen.length === 2) {
      var a = cellen[gekozen[0]], b = cellen[gekozen[1]];
      if (a.k === b.k && a.v === b.v) { ronde++; Speelhal.bezig(ronde * 33); setTimeout(function () { if (!klaar) { gekozen = []; nieuweRonde(); } }, 700); return; }
      kop.textContent = "Niet gelijk. Probeer opnieuw.";
      gekozen = [];
    }
    teken();
  });
  function einde() { klaar = true; Speelhal.klaar({ zetten: zetten, gewonnen: true, detail: "tweeling gevonden in " + zetten + " tikken" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
