// Farkle met risico: bewaar je punten op tijd en durf niet te veel te wagen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var steen, gekozen, beurtPunten, totaal, ronde, klaar, begin, RONDEN = 8;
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

  function waar(deel) {
    var t = [0, 0, 0, 0, 0, 0, 0], i, s = 0;
    for (i = 0; i < deel.length; i++) t[deel[i]]++;
    for (i = 1; i <= 6; i++) if (t[i] >= 3) { s += i === 1 ? 1000 : i * 100; t[i] -= 3; }
    s += t[1] * 100 + t[5] * 50;
    return s;
  }
  function rol(n) { var d = [], i; for (i = 0; i < n; i++) d.push(1 + Math.floor(Math.random() * 6)); return d; }
  function nieuweBeurt() {
    steen = rol(6); gekozen = []; beurtPunten = 0;
    if (waardeVan(steen) === 0) { klad.textContent = "Farkle! Geen puntsteen; je beurt is voorbij."; steen = rol(6); }
  }
  function waardeVan(d) { return waar(d); }
  function nieuw() {
    totaal = 0; ronde = 1; klaar = false; begin = Date.now(); nieuweBeurt();
    Speelhal.bezig(0); teken();
  }
  function bewaar() {
    if (klaar) return;
    var keus = gekozen.map(function (i) { return steen[i]; });
    var w = waar(keus);
    if (!keus.length || !w) { klad.textContent = "Kies eerst minstens \u00e9\u00e9n puntsteen (1, 5 of drie gelijk)."; return; }
    beurtPunten += w;
    steen = steen.filter(function (v, i) { return gekozen.indexOf(i) < 0; });
    gekozen = [];
    if (!steen.length) steen = rol(6); else steen = rol(steen.length);
    if (waardeVan(steen) === 0) { klad.textContent = "Farkle! Je verliest de punten van deze beurt."; beurtPunten = 0; volgendeBeurt(); return; }
    Speelhal.bezig(totaal + beurtPunten);
    teken();
  }
  function stop() {
    if (klaar) return;
    totaal += beurtPunten; beurtPunten = 0;
    volgendeBeurt();
  }
  function volgendeBeurt() {
    ronde++;
    if (ronde > RONDEN) {
      klaar = true; teken();
      Speelhal.klaar({ score: totaal, gewonnen: true, tijdMs: Date.now() - begin, detail: RONDEN + " beurten: " + totaal + " punten." });
      return;
    }
    nieuweBeurt(); Speelhal.bezig(totaal); teken();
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
    b.type = "button"; b.className = "knopje klein"; b.textContent = "Bewaar " + waar(gekozen.map(function (i) { return steen[i]; })) + " punten";
    b.addEventListener("click", bewaar);
    bediening.appendChild(b);
    var s = document.createElement("button");
    s.type = "button"; s.className = "knopje klein"; s.textContent = "Stop en bank " + beurtPunten;
    s.disabled = !beurtPunten;
    s.addEventListener("click", stop);
    bediening.appendChild(s);
    klad.textContent = "Beurt " + Math.min(ronde, RONDEN) + "/" + RONDEN + ". Deze beurt " + beurtPunten + ", totaal " + totaal + ".";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
