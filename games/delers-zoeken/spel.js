// Delers zoeken: Welke getallen delen precies?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var nummers, goede, gevonden, mis, teVinden, score, fout, geklikt, klaar, beginTijd;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(5, 64px)";
  rooster.style.gap = "8px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  var GEN = function () {
    var doel = 12 * (2 + Math.floor(Math.random() * 6));
    var getallen = [];
    for (var d = 2; d < doel; d++) if (doel % d === 0) getallen.push(d);
    var t = 0;
    while (getallen.length < 20 && t < 500) {
      t++;
      var v = 2 + Math.floor(Math.random() * (doel - 2));
      if (doel % v !== 0 && getallen.indexOf(v) < 0) getallen.push(v);
    }
    getallen.sort(function () { return Math.random() - 0.5; });
    var goede = getallen.map(function (v) { return doel % v === 0; });
    return { getallen: getallen, goede: goede, uitleg: "Welke getallen delen " + doel + " precies? Klik ze aan." };
  };

  function nieuw() {
    var r = GEN();
    nummers = r.getallen;
    goede = r.goede;
    gevonden = nummers.map(function () { return false; });
    mis = nummers.map(function () { return false; });
    teVinden = goede.filter(function (g) { return g; }).length;
    score = 0; fout = 0; geklikt = 0; klaar = false; beginTijd = Date.now();
    klad.textContent = r.uitleg;
    Speelhal.bezig(0);
    teken();
  }

  function klik(i) {
    if (klaar || gevonden[i]) return;
    geklikt++;
    if (goede[i]) {
      gevonden[i] = true;
      score += 10;
      Speelhal.bezig(score);
      teken();
      if (gevonden.filter(function (g) { return g; }).length === teVinden) einde(true);
    } else {
      mis[i] = true;
      fout++;
      score = Math.max(0, score - 5);
      Speelhal.bezig(score);
      teken();
    }
  }

  function einde(gewonnen) {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: geklikt, gewonnen: gewonnen,
      detail: (gewonnen ? "alles gevonden" : "opgegeven") + " in " + geklikt + " klikken" });
  }

  function teken() {
    rooster.innerHTML = "";
    nummers.forEach(function (n, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      var achtergrond = gevonden[i] ? "#cdeed6" : (mis[i] ? "#ffd7d7" : "#e8efff");
      b.style.cssText = "width:64px;height:64px;font-size:1.3rem;border-radius:12px;background:" + achtergrond + ";";
      b.textContent = n;
      (function (index) { b.addEventListener("click", function () { klik(index); }); })(i);
      rooster.appendChild(b);
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
