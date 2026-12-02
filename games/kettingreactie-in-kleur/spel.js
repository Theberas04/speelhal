// Kettingreactie in kleur: klik een bol en laat alle buren van dezelfde kleur knallen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var K = 8, Rg = 8, CEL = 52;
  var doek = document.createElement("canvas");
  doek.width = K * CEL; doek.height = Rg * CEL;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var meld = document.createElement("p");
  meld.className = "klad";
  meld.textContent = "Klik op een bol met een gelijke buur; de hele groep van die kleur verdwijnt.";
  vlak.appendChild(meld);

  var KLEUREN = ["#2563eb", "#dc2626", "#0f9d58", "#f59e0b", "#7c3aed"];
  var bord, score, klaar, zetten;

  function nieuw() {
    bord = [];
    for (var i = 0; i < K * Rg; i++) bord.push(Math.floor(Math.random() * KLEUREN.length));
    score = 0; klaar = false; zetten = 0;
    Speelhal.bezig(0);
    teken();
  }

  function buren(i) {
    var x = i % K, y = Math.floor(i / K), uit = [];
    if (x > 0) uit.push(i - 1);
    if (x < K - 1) uit.push(i + 1);
    if (y > 0) uit.push(i - K);
    if (y < Rg - 1) uit.push(i + K);
    return uit;
  }

  function groep(start) {
    var kleur = bord[start], gezien = {}, stapel = [start], uit = [];
    gezien[start] = true;
    while (stapel.length) {
      var i = stapel.pop(); uit.push(i);
      buren(i).forEach(function (b) {
        if (!gezien[b] && bord[b] === kleur) { gezien[b] = true; stapel.push(b); }
      });
    }
    return uit;
  }

  function nogEenZet() {
    for (var i = 0; i < K * Rg; i++) if (bord[i] >= 0) if (groep(i).length >= 2) return true;
    return false;
  }

  function klik(start) {
    if (klaar || start < 0 || bord[start] < 0) return;
    var g = groep(start);
    if (g.length < 2) return;
    g.forEach(function (i) { bord[i] = -1; });
    score += g.length * (g.length - 1);
    zetten++;
    Speelhal.bezig(score);
    teken();
    var leeg = bord.every(function (k) { return k < 0; });
    if (leeg) {
      klaar = true;
      Speelhal.klaar({ score: score, zetten: zetten, gewonnen: true, detail: "alles geknald" });
    } else if (!nogEenZet()) {
      klaar = true;
      Speelhal.klaar({ score: score, zetten: zetten, gewonnen: false, detail: "geen zetten meer" });
    }
  }

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    for (var i = 0; i < K * Rg; i++) {
      if (bord[i] < 0) continue;
      var x = (i % K) * CEL + CEL / 2, y = Math.floor(i / K) * CEL + CEL / 2;
      stift.fillStyle = KLEUREN[bord[i]];
      stift.beginPath(); stift.arc(x, y, CEL / 2 - 5, 0, Math.PI * 2); stift.fill();
      stift.fillStyle = "rgba(255,255,255,0.35)";
      stift.beginPath(); stift.arc(x - 7, y - 7, CEL / 6, 0, Math.PI * 2); stift.fill();
    }
  }

  function cel(e) {
    var r = doek.getBoundingClientRect();
    var cx = ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) * (doek.width / r.width);
    var cy = ((e.touches ? e.touches[0].clientY : e.clientY) - r.top) * (doek.height / r.height);
    var x = Math.floor(cx / CEL), y = Math.floor(cy / CEL);
    if (x < 0 || y < 0 || x >= K || y >= Rg) return -1;
    return y * K + x;
  }
  doek.addEventListener("click", function (e) { klik(cel(e)); });
  doek.addEventListener("touchstart", function (e) { klik(cel(e)); e.preventDefault(); }, { passive: false });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
