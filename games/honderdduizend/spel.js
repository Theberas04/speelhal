// Tienduizend: de klassieke duizend-race met zes dobbelstenen. Je legt de
// puntstenen opzij, moet in een beurt minstens 500 punten scoren om op het bord
// te komen en speelt tot 10.000 punten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var DOEL = 10000, OPEN_DREMPEL = 500, MAX_BEURTEN = 30;

  function waarde(d) {
    var t = [0, 0, 0, 0, 0, 0, 0], i, o, s = 0, n = d.length;
    for (i = 0; i < n; i++) t[d[i]]++;
    if (n === 6 && t[1] && t[2] && t[3] && t[4] && t[5] && t[6]) return 1500;
    var drie = 0, paar = 0;
    for (o = 1; o <= 6; o++) { if (t[o] === 3) drie++; if (t[o] === 2) paar++; }
    if (n === 6 && drie === 2) return 2500;
    if (n === 6 && paar === 3) return 1500;
    for (o = 1; o <= 6; o++) {
      if (t[o] >= 3) {
        var basis = o === 1 ? 1000 : o * 100;
        s += basis * Math.pow(2, t[o] - 3);
        t[o] = 0;
      }
    }
    s += t[1] * 100 + t[5] * 50;
    return s;
  }
  function kanScore(d) { return waarde(d) > 0; }
  function rol(n) { var d = [], i; for (i = 0; i < n; i++) d.push(1 + Math.floor(Math.random() * 6)); return d; }

  var steen, gekozen, beurtPunten, totaal, beurt, geopend, klaar, begin;
  var rij = document.createElement("div");
  rij.className = "grid";
  rij.style.gridTemplateColumns = "repeat(6, 62px)";
  rij.style.gap = "8px";
  vlak.appendChild(rij);
  var bediening = document.createElement("p");
  bediening.className = "klad";
  vlak.appendChild(bediening);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    totaal = 0; beurt = 0; geopend = false; klaar = false; begin = Date.now();
    Speelhal.bezig(0);
    beurtStart();
  }
  function beurtStart() {
    beurt++;
    if (beurt > MAX_BEURTEN) { klaar = true; teken(); Speelhal.klaar({ score: totaal, gewonnen: totaal >= DOEL, tijdMs: Date.now() - begin, detail: totaal + " van " + DOEL + " punten." }); return; }
    steen = rol(6); gekozen = []; beurtPunten = 0;
    if (!kanScore(steen)) { klad.textContent = "Farkle! Geen puntsteen in deze worp."; beurtStart(); return; }
    Speelhal.bezig(totaal); teken();
  }
  function bewaar() {
    if (klaar) return;
    var keus = gekozen.map(function (i) { return steen[i]; });
    var w = waarde(keus);
    if (!keus.length || !w) { klad.textContent = "Kies eerst minstens \u00e9\u00e9n puntsteen (1, 5 of drie gelijk)."; return; }
    beurtPunten += w;
    steen = steen.filter(function (v, i) { return gekozen.indexOf(i) < 0; });
    gekozen = [];
    steen = rol(steen.length ? steen.length : 6);
    if (!kanScore(steen)) { klad.textContent = "Farkle! Je verliest de punten van deze beurt."; beurtPunten = 0; beurtStart(); return; }
    Speelhal.bezig(totaal + beurtPunten); teken();
  }
  function stop() {
    if (klaar) return;
    if (!geopend && beurtPunten < OPEN_DREMPEL) { klad.textContent = "Om op het bord te komen moet je in \u00e9\u00e9n beurt minstens " + OPEN_DREMPEL + " punten scoren."; return; }
    if (!beurtPunten) return;
    totaal += beurtPunten; beurtPunten = 0; geopend = true;
    if (totaal >= DOEL) { klaar = true; teken(); Speelhal.klaar({ score: totaal, gewonnen: true, tijdMs: Date.now() - begin, detail: "Gehaald: " + totaal + " punten." }); return; }
    Speelhal.bezig(totaal); beurtStart();
  }
  function klik(i) {
    if (klaar) return;
    var p = gekozen.indexOf(i);
    if (p >= 0) gekozen.splice(p, 1); else gekozen.push(i);
    teken();
  }
  function teken() {
    rij.innerHTML = "";
    steen.forEach(function (v, i) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje";
      knop.style.cssText = "width:62px;height:62px;font-size:1.9rem;border-radius:10px;background:" +
        (gekozen.indexOf(i) >= 0 ? "#dbe6ff" : "#fff") + ";";
      knop.textContent = v;
      (function (index) { knop.addEventListener("click", function () { klik(index); }); })(i);
      rij.appendChild(knop);
    });
    bediening.innerHTML = "";
    var b = document.createElement("button");
    b.type = "button"; b.className = "knopje klein";
    b.textContent = "Leg opzij (" + waarde(gekozen.map(function (i) { return steen[i]; })) + ")";
    b.addEventListener("click", bewaar);
    bediening.appendChild(b);
    var s = document.createElement("button");
    s.type = "button"; s.className = "knopje klein";
    s.textContent = "Bank " + beurtPunten;
    s.disabled = klaar || !beurtPunten || (!geopend && beurtPunten < OPEN_DREMPEL);
    s.addEventListener("click", stop);
    bediening.appendChild(s);
    klad.textContent = "Nog " + Math.max(0, DOEL - totaal) + " punten tot " + DOEL + ". Deze beurt " + beurtPunten +
      (geopend ? "." : " (nog niet geopend: " + OPEN_DREMPEL + "+ nodig).");
  }

  window.spelOpnieuw = nieuw;
  window.spelReken = { waarde: waarde, kanScore: kanScore, rol: rol, DOEL: DOEL, OPEN_DREMPEL: OPEN_DREMPEL };
  nieuw();
})();
