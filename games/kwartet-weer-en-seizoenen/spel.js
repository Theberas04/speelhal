// Kwartet: weer en seizoenen. Tik de vier kaarten die bij elkaar horen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var GROEPEN = [["bloem", "kuiken", "vlinder", "regenboog"], ["zon", "hitte", "vakantie", "ijsje"], ["blad", "eikel", "wind", "paraplu"], ["sneeuw", "kerstboom", "schaats", "slee"]];
  var kaartjes = [], gekozen = [], klaar = false, bezig = false, verzameld = 0, pogingen = 0;

  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(4,minmax(70px,110px));gap:.5rem;";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(rooster);
  vlak.appendChild(klad);

  function nieuw() {
    kaartjes = [];
    GROEPEN.forEach(function (leden, g) {
      leden.forEach(function (w) { kaartjes.push({ w: w, g: g, af: false }); });
    });
    kaartjes.sort(function () { return Math.random() - 0.5; });
    gekozen = []; klaar = false; bezig = false; verzameld = 0; pogingen = 0;
    klad.textContent = "Tik de vier kaarten van hetzelfde onderwerp bij elkaar.";
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    rooster.innerHTML = "";
    kaartjes.forEach(function (k, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.cssText = "min-height:66px;font-size:.85rem;padding:.3rem;display:grid;place-items:center;word-break:break-word;";
      b.textContent = k.w;
      if (k.af) { b.style.background = "#d8f3e2"; b.style.color = "#0f9d58"; }
      else if (gekozen.indexOf(i) >= 0) { b.style.outline = "3px solid #2563eb"; b.style.background = "#e6effe"; }
      else { b.style.background = "#fff"; }
      b.addEventListener("click", function () { kies(i); });
      rooster.appendChild(b);
    });
  }

  function kies(i) {
    if (klaar || bezig || kaartjes[i].af) return;
    var pos = gekozen.indexOf(i);
    if (pos >= 0) { gekozen.splice(pos, 1); teken(); return; }
    gekozen.push(i);
    teken();
    if (gekozen.length === 4) {
      pogingen += 1;
      var g = kaartjes[gekozen[0]].g;
      var goed = gekozen.every(function (j) { return kaartjes[j].g === g; });
      if (goed) {
        gekozen.forEach(function (j) { kaartjes[j].af = true; });
        verzameld += 1;
        gekozen = [];
        Speelhal.bezig(verzameld * 10);
        klad.textContent = verzameld + " van " + GROEPEN.length + " kwartetten compleet.";
        teken();
        if (verzameld >= GROEPEN.length) einde();
      } else {
        bezig = true;
        gekozen.forEach(function (j) {
          var b = rooster.children[j];
          if (b) { b.style.background = "#fbe3e3"; b.style.outline = "3px solid #c0272d"; }
        });
        setTimeout(function () { gekozen = []; bezig = false; teken(); }, 650);
      }
    }
  }

  function einde() {
    klaar = true;
    klad.textContent = "Alle kwartetten compleet in " + pogingen + " pogingen!";
    Speelhal.klaar({ score: verzameld * 10, tijdMs: 0, zetten: pogingen, gewonnen: true,
      detail: "alle kwartetten in " + pogingen + " pogingen" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
