// Lange woordreeksen onthouden: onthoud een reeks woorden en tik ze in de goede volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["huis", "tuin", "boom", "bloem", "raam", "deur", "dak", "lamp", "stoel", "tafel", "bank", "kast", "gras", "heg", "roos", "poort"];
  var reeks = [], alle = [], volgende = 0, fout = 0, klaar = false, fase = "toon";
  var kop = document.createElement("p"); kop.className = "vraag";
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(3, minmax(90px, 150px))"; rooster.style.gap = "10px"; rooster.style.justifyContent = "center";
  vlak.appendChild(kop); vlak.appendChild(rooster);

  function nieuw() {
    volgende = 0; fout = 0; klaar = false; fase = "toon";
    var pool = WOORDEN.slice().sort(function () { return Math.random() - 0.5; });
    reeks = pool.slice(0, 4);
    alle = pool.slice(0, 9).sort(function () { return Math.random() - 0.5; });
    Speelhal.bezig(0);
    kop.textContent = "Onthoud de reeks: " + reeks.join(" \u2192 ");
    rooster.innerHTML = "";
    setTimeout(function () { if (klaar) return; fase = "kies"; kop.textContent = "Tik de woorden in de goede volgorde."; teken(); }, 4000);
  }
  function teken() {
    rooster.innerHTML = "";
    alle.forEach(function (w) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.padding = "16px"; b.style.width = "100%"; b.style.fontSize = "1.1rem"; b.textContent = w;
      b.addEventListener("click", function () {
        if (klaar || fase !== "kies") return;
        if (w === reeks[volgende]) volgende++; else fout++;
        Speelhal.bezig(volgende);
        teken();
        if (volgende === reeks.length) { klaar = true; Speelhal.klaar({ score: volgende, zetten: fout, gewonnen: fout === 0, detail: "reeks met " + fout + " fouten" }); }
      });
      rooster.appendChild(b);
    });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
