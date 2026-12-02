// Driehoekjes tellen: hoeveel driehoeken tel je in de figuur?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var FIGUREN = ["vierkant", "waaier", "groot"];
  var ANTWOORDEN = { vierkant: 8, waaier: 6, groot: 5 };
  var ronde = 0, goed = 0, klaar = false, bezig = false, begin = Date.now();
  var vraag = document.createElement("p"); vraag.style.cssText = "font-size:1.05rem;text-align:center;";
  var doek = document.createElement("canvas");
  doek.width = 300; doek.height = 240; doek.style.cssText = "max-width:100%;";
  var bord = document.createElement("div"); bord.className = "grid"; bord.style.cssText = "grid-template-columns:repeat(4,1fr);gap:8px;max-width:440px;width:100%;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(vraag); vlak.appendChild(doek); vlak.appendChild(bord); vlak.appendChild(melding);
  var ctx = doek.getContext("2d");

  function lijn(a, b) { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  function teken(soort) {
    ctx.clearRect(0, 0, doek.width, doek.height);
    ctx.strokeStyle = "#1b1f2a"; ctx.lineWidth = 2;
    if (soort === "vierkant") {
      var A = [60, 40], B = [240, 40], C = [240, 200], D = [60, 200];
      [A, B, C, D].forEach(function (p, i, arr) { lijn(p, arr[(i + 1) % 4]); });
      lijn(A, C); lijn(B, D);
    } else if (soort === "waaier") {
      var top = [150, 40], voet = [[70, 200], [123, 200], [177, 200], [230, 200]];
      lijn(voet[0], voet[3]); lijn(top, voet[0]); lijn(top, voet[3]);
      lijn(top, voet[1]); lijn(top, voet[2]);
    } else {
      var P = [150, 40], Q = [50, 210], R = [250, 210];
      lijn(P, Q); lijn(Q, R); lijn(R, P);
      lijn([100, 125], [200, 125]); lijn([100, 125], [175, 210]); lijn([200, 125], [125, 210]);
    }
  }
  function start() {
    var soort = FIGUREN[ronde];
    teken(soort);
    vraag.textContent = "Ronde " + (ronde + 1) + ": hoeveel driehoeken zie je?";
    var juist = ANTWOORDEN[soort];
    var opties = [juist], poging = 0;
    while (opties.length < 4 && poging < 40) { poging++; var k = tussen(2, 12); if (opties.indexOf(k) < 0) opties.push(k); }
    opties.sort(function () { return Math.random() - 0.5; });
    bord.innerHTML = "";
    opties.forEach(function (w) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "aspect-ratio:auto;padding:14px;font-size:1.2rem;font-weight:700;";
      b.textContent = w;
      b.addEventListener("click", function () { antwoord(w, juist); });
      bord.appendChild(b);
    });
    melding.textContent = "";
  }
  function tussen(l, h) { return l + Math.floor(Math.random() * (h - l + 1)); }
  function antwoord(g, juist) {
    if (klaar || bezig) return;
    bezig = true;
    if (g === juist) { goed++; melding.textContent = "Goed!"; } else { melding.textContent = "Helaas, het zijn er " + juist + "."; }
    ronde++; Speelhal.bezig(goed);
    setTimeout(function () { bezig = false; if (ronde >= FIGUREN.length) { einde(); return; } start(); }, 800);
  }
  function einde() { klaar = true; Speelhal.klaar({ score: goed, tijdMs: Date.now() - begin, zetten: ronde, gewonnen: goed >= 2, detail: goed + " van " + FIGUREN.length + " goed" }); }
  function nieuw() { ronde = 0; goed = 0; klaar = false; bezig = false; begin = Date.now(); Speelhal.bezig(0); start(); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
