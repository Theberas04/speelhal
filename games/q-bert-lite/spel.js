// Q*bert-lite: spring over de piramide en kleur alle blokjes.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var R = 6, TW = 46, TH = 34;
  var doek = document.createElement("canvas");
  doek.width = TW * R + 80; doek.height = TH * R + 90;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var tegels, speler, bal, score, klaar, loop;

  function midden(r, c) { return { x: doek.width / 2 + (c - r / 2) * TW, y: 44 + r * TH }; }

  function nieuw() {
    tegels = [];
    for (var r = 0; r < R; r++) { var rij = []; for (var c = 0; c <= r; c++) rij.push(0); tegels.push(rij); }
    speler = { r: 0, c: 0 };
    bal = { r: 0, c: 0, wacht: 4 };
    score = 0; klaar = false;
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 320);
  }

  function verplaats(r, c) {
    if (klaar || r < 0 || r >= R || c < 0 || c > r) return;
    speler = { r: r, c: c };
    tegels[r][c] = tegels[r][c] ? 0 : 1;
    score += 5;
    Speelhal.bezig(score);
    if (bal.r === r && bal.c === c) return einde(false);
    if (allesGekleurd()) return einde(true);
    teken();
  }

  function allesGekleurd() {
    for (var r = 0; r < R; r++) for (var c = 0; c <= r; c++) if (!tegels[r][c]) return false;
    return true;
  }

  function stap() {
    if (klaar) return;
    if (bal.wacht > 0) { bal.wacht--; return; }
    var keuzes = [bal.c, bal.c + 1];
    bal.r++;
    if (bal.r >= R) bal.r = 0;
    bal.c = Math.min(keuzes[Math.floor(Math.random() * 2)], bal.r);
    bal.wacht = 3;
    if (bal.r === speler.r && bal.c === speler.c) return einde(false);
    teken();
  }

  function einde(gewonnen) {
    klaar = true;
    clearInterval(loop);
    Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: gewonnen ? "piramide gekleurd" : "geraakt door de bal" });
  }

  function teken() {
    stift.fillStyle = "#141a2e";
    stift.fillRect(0, 0, doek.width, doek.height);
    for (var r = 0; r < R; r++) for (var c = 0; c <= r; c++) {
      var m = midden(r, c);
      stift.beginPath();
      stift.moveTo(m.x, m.y - TH / 2);
      stift.lineTo(m.x + TW / 2, m.y);
      stift.lineTo(m.x, m.y + TH / 2);
      stift.lineTo(m.x - TW / 2, m.y);
      stift.closePath();
      stift.fillStyle = tegels[r][c] ? "#34c37a" : "#3b4a7a";
      stift.fill();
      stift.strokeStyle = "#0b1020";
      stift.stroke();
    }
    var ms = midden(speler.r, speler.c);
    stift.fillStyle = "#ffd166";
    stift.beginPath(); stift.arc(ms.x, ms.y - TH * 0.35, TH * 0.32, 0, Math.PI * 2); stift.fill();
    var mb = midden(bal.r, bal.c);
    stift.fillStyle = "#ef476f";
    stift.beginPath(); stift.arc(mb.x, mb.y - TH * 0.35, TH * 0.22, 0, Math.PI * 2); stift.fill();
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowleft" || k === "a") verplaats(speler.r + 1, speler.c);
    else if (k === "arrowright" || k === "d") verplaats(speler.r + 1, speler.c + 1);
    else if (k === "arrowup" || k === "w") verplaats(speler.r - 1, Math.min(speler.c, speler.r - 1));
    else if (k === "arrowdown" || k === "s") verplaats(speler.r - 1, Math.max(0, speler.c - 1));
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
