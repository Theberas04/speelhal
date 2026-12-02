// Kettingreactie: klik een bol en alles wat eraan vast zit van dezelfde kleur knalt mee.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 8, H = 8, KLEUREN = ["#2563eb", "#0f9d58", "#c0272d", "#f59e0b"];
  var bord, score, klaar, begin;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + B + ", 40px)";
  rooster.style.gap = "4px";
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  vlak.appendChild(rooster); vlak.appendChild(uitleg);

  function nieuw() {
    klaar = false; score = 0; begin = Date.now();
    bord = [];
    for (var i = 0; i < B * H; i++) bord.push(Math.floor(Math.random() * KLEUREN.length));
    // geen leeg bord bij de start
    teken();
    uitleg.textContent = "Klik op een bol. Alle bollen van dezelfde kleur die eraan vast zitten, knallen weg. Leeg het bord.";
    Speelhal.bezig(0);
  }

  function buren(i) {
    var x = i % B, y = Math.floor(i / B), uit = [];
    if (x > 0) uit.push(i - 1);
    if (x < B - 1) uit.push(i + 1);
    if (y > 0) uit.push(i - B);
    if (y < H - 1) uit.push(i + B);
    return uit;
  }

  function groep(start) {
    var kleur = bord[start], gezien = {}, stapel = [start], uit = [];
    while (stapel.length) {
      var i = stapel.pop();
      if (gezien[i] || bord[i] !== kleur) continue;
      gezien[i] = true; uit.push(i);
      buren(i).forEach(function (j) { if (!gezien[j]) stapel.push(j); });
    }
    return uit;
  }

  function klik(i) {
    if (klaar || bord[i] === null) return;
    var g = groep(i);
    if (g.length < 2) { uitleg.textContent = "Die bol zit alleen. Kies een bol met buren van dezelfde kleur."; return; }
    score += g.length * (g.length - 1) * 5;
    g.forEach(function (j) { bord[j] = null; });
    zak();
    Speelhal.bezig(score);
    teken();
    if (bord.every(function (v) { return v === null; })) return einde(true);
    if (!heeftZet()) einde(false);
  }

  function zak() {
    var nieuw = new Array(B * H).fill(null);
    var kolom = 0;
    for (var x = 0; x < B; x++) {
      var stapel = [];
      for (var y = H - 1; y >= 0; y--) if (bord[y * B + x] !== null) stapel.push(bord[y * B + x]);
      if (!stapel.length) continue;
      for (var k = 0; k < stapel.length; k++) nieuw[(H - 1 - k) * B + kolom] = stapel[k];
      kolom++;
    }
    bord = nieuw;
  }

  function heeftZet() {
    for (var i = 0; i < B * H; i++) if (bord[i] !== null && groep(i).length >= 2) return true;
    return false;
  }

  function einde(gewonnen) {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: gewonnen, detail: gewonnen ? "bord leeg" : "geen zetten meer" });
  }

  function teken() {
    rooster.innerHTML = "";
    bord.forEach(function (kleur, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:40px;height:40px;border-radius:50%;";
      if (kleur !== null) b.style.background = KLEUREN[kleur];
      else { b.style.background = "#f1f2f7"; b.style.border = "1px dashed #d7dcec"; }
      b.addEventListener("click", function () { klik(i); });
      rooster.appendChild(b);
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
