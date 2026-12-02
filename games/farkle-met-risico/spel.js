// Farkle met risico: zoals Farkle (opzij leggen, pas stoppen en banken vanaf 500
// punten), maar drie farkles op rij kosten je 1000 punten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RONDEN = 10, MIN_OM_TE_STOPPEN = 500, MAX_FARKLES = 3;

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

  var steen, gekozen, beurtPunten, totaal, ronde, farkles, klaar, begin;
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
    totaal = 0; ronde = 1; farkles = 0; klaar = false; begin = Date.now();
    Speelhal.bezig(0);
    nieuweBeurt();
  }
  function nieuweBeurt() {
    steen = rol(6); gekozen = []; beurtPunten = 0;
    if (!kanScore(steen)) { farkle("Farkle! Geen puntsteen in de eerste worp."); return; }
    Speelhal.bezig(totaal); teken();
  }
  function farkle(tekst) {
    beurtPunten = 0; farkles++;
    if (farkles >= MAX_FARKLES) { totaal = Math.max(0, totaal - 1000); farkles = 0; tekst += " Dat is de derde op rij: 1000 punten kwijt!"; }
    klad.textContent = tekst;
    volgendeBeurt();
  }
  function bewaar() {
    if (klaar) return;
    var keus = gekozen.map(function (i) { return steen[i]; });
    var w = waarde(keus);
    if (!keus.length || !w) { klad.textContent = "Kies eerst minstens \u00e9\u00e9n puntsteen (1, 5 of drie gelijk)."; return; }
    beurtPunten += w;
    farkles = 0;
    steen = steen.filter(function (v, i) { return gekozen.indexOf(i) < 0; });
    gekozen = [];
    steen = rol(steen.length ? steen.length : 6);
    if (!kanScore(steen)) { farkle("Farkle! Je verliest de punten van deze beurt."); return; }
    Speelhal.bezig(totaal + beurtPunten);
    teken();
  }
  function stop() {
    if (klaar) return;
    if (beurtPunten < MIN_OM_TE_STOPPEN) { klad.textContent = "Je mag pas stoppen met minstens " + MIN_OM_TE_STOPPEN + " punten."; return; }
    totaal += beurtPunten; beurtPunten = 0; farkles = 0;
    volgendeBeurt();
  }
  function volgendeBeurt() {
    ronde++;
    if (ronde > RONDEN) {
      klaar = true; teken();
      Speelhal.klaar({ score: totaal, gewonnen: true, tijdMs: Date.now() - begin, detail: RONDEN + " beurten: " + totaal + " punten." });
      return;
    }
    nieuweBeurt();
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
    b.textContent = "Leg opzij (" + waarde(gekozen.map(function (i) { return steen[i]; })) + " punten)";
    b.addEventListener("click", bewaar);
    bediening.appendChild(b);
    var s = document.createElement("button");
    s.type = "button"; s.className = "knopje klein";
    s.textContent = "Stop en bank " + beurtPunten;
    s.disabled = klaar || beurtPunten < MIN_OM_TE_STOPPEN;
    s.addEventListener("click", stop);
    bediening.appendChild(s);
    klad.textContent = "Beurt " + Math.min(ronde, RONDEN) + "/" + RONDEN + ". Deze beurt " + beurtPunten +
      ", totaal " + totaal + ". Farkles op rij: " + farkles + "/" + MAX_FARKLES + ".";
  }

  window.spelOpnieuw = nieuw;
  window.spelReken = { waarde: waarde, kanScore: kanScore, rol: rol, MIN_OM_TE_STOPPEN: MIN_OM_TE_STOPPEN, MAX_FARKLES: MAX_FARKLES, RONDEN: RONDEN };
  nieuw();
})();
