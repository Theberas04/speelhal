// Bingo: markeer elk geroepen woord op je kaart. Vijf op een rij wint.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["DRAAK", "PRINSES", "KONING", "HEKS", "TROL", "RIDDER", "KASTEEL", "KROON", "SPIEGEL", "APPEL", "POMPOEN", "KOETS", "REUS", "DWERG", "TOREN", "BOS", "ZWAARD", "FEE", "WOLF", "GANS", "KIKKER", "SPROOKJE", "TOVERSTAF", "PRINS"];
  var kaart, gemarkeerd, geroepen, huidig, klaar, klok, begintijd, teller;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:520px";
  vlak.appendChild(scherm);
  var kop = document.createElement("div");
  kop.style.cssText = "font:700 1.4rem system-ui";
  var doos = document.createElement("div");
  doos.className = "grid"; doos.style.gap = "4px";
  var klad = document.createElement("p"); klad.className = "klad";
  scherm.appendChild(kop); scherm.appendChild(doos); scherm.appendChild(klad);

  function schud(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function nieuw() {
    kaart = schud(WOORDEN.slice()).slice(0, 24);
    kaart.splice(12, 0, "VRIJ");
    gemarkeerd = {}; geroepen = []; klaar = false; begintijd = Date.now(); teller = 0;
    Speelhal.bezig(0);
    teken();
    clearInterval(klok);
    klok = setInterval(roep, 2500);
    roep();
  }

  function roep() {
    if (klaar) return;
    var vrij = WOORDEN.filter(function (w) { return geroepen.indexOf(w) < 0; });
    if (!vrij.length) return;
    huidig = vrij[Math.floor(Math.random() * vrij.length)];
    geroepen.push(huidig);
    kop.textContent = "Roep: " + huidig;
  }

  function klik(w) {
    if (klaar || !huidig) return;
    if (w === huidig) { gemarkeerd[w] = true; Speelhal.bezig(Object.keys(gemarkeerd).length * 4); teken(); check(); }
  }

  function check() {
    for (var r = 0; r < 5; r++) {
      var rij = true, kol = true;
      for (var c = 0; c < 5; c++) {
        if (!gemarkeerd[kaart[r * 5 + c]]) rij = false;
        if (!gemarkeerd[kaart[c * 5 + r]]) kol = false;
      }
      if (rij || kol) return win();
    }
    var d1 = true, d2 = true;
    for (var i = 0; i < 5; i++) {
      if (!gemarkeerd[kaart[i * 5 + i]]) d1 = false;
      if (!gemarkeerd[kaart[i * 5 + (4 - i)]]) d2 = false;
    }
    if (d1 || d2) win();
  }

  function win() {
    klaar = true;
    clearInterval(klok);
    var ms = Date.now() - begintijd;
    Speelhal.klaar({ score: Object.keys(gemarkeerd).length, tijdMs: ms, zetten: teller,
      gewonnen: true, detail: "bingo met " + Object.keys(gemarkeerd).length + " vakjes" });
  }

  function teken() {
    doos.innerHTML = "";
    doos.style.gridTemplateColumns = "repeat(5, 84px)";
    kaart.forEach(function (w) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "height:62px;font-size:.8rem;font-weight:700;border-radius:8px;";
      b.textContent = w === "VRIJ" ? "★" : w;
      if (w === "VRIJ" || gemarkeerd[w]) b.style.background = "#d1fae5";
      b.addEventListener("click", function () { if (w !== "VRIJ") klik(w); });
      doos.appendChild(b);
    });
    klad.textContent = "Klik het geroepen woord aan. " + Object.keys(gemarkeerd).length + " gemarkeerd.";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();