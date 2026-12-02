// Logigram: de bioscoop. Wie hoort bij wat? Gebruik de aanwijzingen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PERSONEN = ["Aya", "Ben", "Cato"], KOLOMMEN = [{"naam": "Film", "waarden": ["Komedie", "Actie", "Drama"]}, {"naam": "IJs", "waarden": ["Vanille", "Chocola", "Aardbei"]}], OPLOSSING = {"Aya": {"Film": "Actie", "IJs": "Chocola"}, "Ben": {"Film": "Drama", "IJs": "Vanille"}, "Cato": {"Film": "Komedie", "IJs": "Aardbei"}}, AANWIJZINGEN = ["Aya kijkt het liefst Actie.", "Cato eet graag Aardbei.", "Ben houdt niet van Komedie en niet van Chocola."];
  var klaar = false, begin = Date.now(), keuzes = {};
  var doos = document.createElement("div");
  doos.style.cssText = "width:100%;max-width:520px;margin:0 auto;";
  var lijst = document.createElement("ul");
  lijst.className = "klad";
  lijst.style.textAlign = "left";
  AANWIJZINGEN.forEach(function (t) { var li = document.createElement("li"); li.textContent = t; lijst.appendChild(li); });
  doos.appendChild(lijst);
  PERSONEN.forEach(function (p) {
    keuzes[p] = {};
    var rij = document.createElement("div");
    rij.style.cssText = "display:flex;gap:8px;align-items:center;margin:8px 0;flex-wrap:wrap;";
    var naam = document.createElement("b"); naam.textContent = p; naam.style.minWidth = "70px";
    rij.appendChild(naam);
    KOLOMMEN.forEach(function (k) {
      var s = document.createElement("select");
      s.className = "knopje"; s.style.cssText = "aspect-ratio:auto;padding:9px;";
      var leeg = document.createElement("option"); leeg.value = ""; leeg.textContent = "kies " + k.naam.toLowerCase(); s.appendChild(leeg);
      k.waarden.forEach(function (w) { var o = document.createElement("option"); o.value = w; o.textContent = w; s.appendChild(o); });
      keuzes[p][k.naam] = s;
      rij.appendChild(s);
    });
    doos.appendChild(rij);
  });
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje";
  knop.textContent = "Controleer";
  knop.style.cssText = "aspect-ratio:auto;padding:14px 24px;font-size:1.05rem;margin-top:12px;";
  var melding = document.createElement("p"); melding.className = "klad";
  doos.appendChild(knop); doos.appendChild(melding);
  vlak.appendChild(doos);

  knop.addEventListener("click", function () {
    if (klaar) return;
    var fout = 0;
    PERSONEN.forEach(function (p) {
      KOLOMMEN.forEach(function (k) { if (keuzes[p][k.naam].value !== OPLOSSING[p][k.naam]) fout++; });
    });
    if (fout === 0) {
      klaar = true;
      melding.textContent = "Alles goed!";
      Speelhal.klaar({ score: 1, tijdMs: Date.now() - begin, zetten: 1, gewonnen: true, detail: "logigram opgelost" });
    } else {
      melding.textContent = "Er kloppen nog " + fout + " vakjes niet. Kijk goed naar de aanwijzingen.";
      Speelhal.bezig(0);
    }
  });

  window.spelOpnieuw = function () {
    klaar = false; begin = Date.now(); melding.textContent = "";
    PERSONEN.forEach(function (p) { KOLOMMEN.forEach(function (k) { keuzes[p][k.naam].value = ""; }); });
    Speelhal.bezig(0);
  };
  Speelhal.bezig(0);
})();
