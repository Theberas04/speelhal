// Gemiddelde van je cijfers: reken de som uit en kies het juiste antwoord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 8;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:.9rem;align-items:center;max-width:560px";
  var vraagEl = document.createElement("div");
  vraagEl.style.cssText = "font:700 1.35rem system-ui;text-align:center;min-height:2.4em";
  var knoppenEl = document.createElement("div");
  knoppenEl.style.cssText = "display:flex;flex-wrap:wrap;gap:.6rem;justify-content:center";
  var klad = document.createElement("p");
  klad.className = "klad";
  scherm.appendChild(vraagEl); scherm.appendChild(knoppenEl); scherm.appendChild(klad);
  vlak.appendChild(scherm);
  var goed = 0, gedaan = 0, klaar = false, antwoord = 0, beginTijd = 0;

  function maakSom() {
    var a = 3 + Math.floor(Math.random() * 7), b = 3 + Math.floor(Math.random() * 7);
    var c = 4 + Math.floor(Math.random() * 7), g = 0;
    while ((a + b + c) % 3 !== 0 && g++ < 30) c = 4 + Math.floor(Math.random() * 7);
    return { vraag: "Cijfers " + a + ", " + b + " en " + c + ". Wat is het gemiddelde?", antwoord: (a + b + c) / 3 };
  }

  function maakOpties(a) {
    var set = {}, uit = [a], g = 0;
    set[a] = 1;
    var sprong = Math.max(1, Math.round(Math.abs(a) * 0.12));
    while (uit.length < 4 && g++ < 200) {
      var d = a + (Math.floor(Math.random() * (2 * sprong + 1)) - sprong);
      if (d !== a && !set[d]) { set[d] = 1; uit.push(d); }
    }
    while (uit.length < 4) uit.push(a + uit.length * 3);
    for (var i = uit.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = uit[i]; uit[i] = uit[j]; uit[j] = t;
    }
    return uit;
  }

  function nieuw() {
    goed = 0; gedaan = 0; klaar = false; beginTijd = 0;
    Speelhal.bezig(0);
    volgende();
  }

  function volgende() {
    var som = maakSom();
    antwoord = som.antwoord;
    vraagEl.textContent = som.vraag;
    klad.textContent = "Vraag " + (gedaan + 1) + " van " + AANTAL + " -- goed: " + goed;
    knoppenEl.innerHTML = "";
    maakOpties(antwoord).forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "min-width:92px;min-height:58px;font-size:1.25rem;font-weight:700";
      b.textContent = o;
      b.addEventListener("click", function () { kies(o); });
      knoppenEl.appendChild(b);
    });
  }

  function kies(o) {
    if (klaar) return;
    if (!beginTijd) beginTijd = Date.now();
    gedaan += 1;
    if (o === antwoord) goed += 1;
    Speelhal.bezig(goed);
    if (gedaan >= AANTAL) return einde();
    volgende();
  }

  function einde() {
    klaar = true;
    var score = goed * 10;
    klad.textContent = "Klaar: " + goed + " van " + AANTAL + " goed.";
    Speelhal.klaar({ score: score, zetten: 8, gewonnen: goed >= 5, detail: goed + " van " + AANTAL + " goed" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
