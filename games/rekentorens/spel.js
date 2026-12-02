// Rekentorens: kies telkens het blok waarvan de som gelijk is aan het getal op de toren.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doel, blokken, hoogte, score, levens, klaar, begin;
  var kop = document.createElement("h2");
  kop.style.cssText = "margin:0 0 .3rem;font-size:1.05rem;";
  var toren = document.createElement("div");
  toren.style.cssText = "display:flex;flex-direction:column-reverse;gap:4px;align-items:center;min-height:120px;justify-content:flex-start;";
  var doelvak = document.createElement("div");
  doelvak.style.cssText = "font-size:2rem;font-weight:800;margin:.4rem 0;";
  var keuzes = document.createElement("div");
  keuzes.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center;max-width:340px;";
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  vlak.appendChild(kop); vlak.appendChild(toren); vlak.appendChild(doelvak); vlak.appendChild(keuzes); vlak.appendChild(meld);

  function maakSom(waarde) {
    var a = 1 + Math.floor(Math.random() * Math.max(1, waarde - 1));
    var b = waarde - a;
    if (b < 0) { a = waarde; b = 0; }
    if (Math.random() < 0.5 && waarde + a <= 40) return waarde + " + " + 0; // valt terug op optellen met 0 zelden
    return a + " + " + b;
  }

  function nieuw() {
    klaar = false; hoogte = 0; score = 0; levens = 3; begin = Date.now();
    meld.textContent = "";
    toren.innerHTML = "";
    nieuweRonde();
  }

  function nieuweRonde() {
    doel = 5 + Math.floor(Math.random() * 25);
    doelvak.textContent = "Maak: " + doel;
    kop.textContent = "Hoogte " + hoogte + "  (score " + score + ")";
    var waarden = [doel];
    while (waarden.length < 4) {
      var w = 3 + Math.floor(Math.random() * 30);
      if (waarden.indexOf(w) < 0) waarden.push(w);
    }
    for (var a = waarden.length - 1; a > 0; a--) { var b = Math.floor(Math.random() * (a + 1)); var t = waarden[a]; waarden[a] = waarden[b]; waarden[b] = t; }
    keuzes.innerHTML = "";
    waarden.forEach(function (w) {
      var kn = document.createElement("button");
      kn.type = "button"; kn.className = "knopje klein";
      kn.style.cssText = "min-width:96px;font-size:1.05rem;font-weight:700;";
      kn.textContent = maakSom(w);
      kn.addEventListener("click", function () { kies(w === doel, w); });
      keuzes.appendChild(kn);
    });
    Speelhal.bezig(score);
  }

  function kies(goed, w) {
    if (klaar) return;
    if (goed) {
      hoogte++; score += 50;
      var blok = document.createElement("div");
      blok.style.cssText = "width:" + (120 + hoogte * 6) + "px;height:24px;border-radius:5px;background:linear-gradient(180deg,#60a5fa,#2563eb);color:#fff;font-weight:700;display:grid;place-items:center;font-size:.85rem;";
      blok.textContent = "= " + doel;
      toren.appendChild(blok);
      if (hoogte >= 12) return win();
      nieuweRonde();
    } else {
      levens--; score = Math.max(0, score - 20);
      meld.textContent = "Nee, dat klopt niet. Levens: " + levens + ".";
      if (levens <= 0) return verlies();
      Speelhal.bezig(score);
    }
  }

  function win() {
    klaar = true;
    Speelhal.klaar({ score: score + 200, tijdMs: Date.now() - begin, zetten: hoogte, gewonnen: true, detail: "toren van " + hoogte + " blokken" });
    meld.textContent = "De toren is klaar!";
  }
  function verlies() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: hoogte, gewonnen: false, detail: "toren van " + hoogte + " blokken" });
    meld.textContent = "Geen levens meer.";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
