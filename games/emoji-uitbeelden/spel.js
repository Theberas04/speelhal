// Emoji uitbeelden: raad welk spreekwoord of woord met de plaatjes bedoeld wordt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RAADSELS = [
    { emoji: "🍎🌳⬇️", antwoord: "De appel valt niet ver van de boom", fout: ["Appels plukken", "Boom omhakken", "Herfst"] },
    { emoji: "🐦🖐️", antwoord: "Een vogel in de hand", fout: ["Vliegen", "Nest bouwen", "Verdwaald"] },
    { emoji: "🌧️☀️", antwoord: "Na regen komt zonneschijn", fout: ["Wisselvallig weer", "Regenboog", "Zomer"] },
    { emoji: "🐢🏁", antwoord: "Langzaam maar zeker", fout: ["Snel rennen", "Schildpad", "Wedstrijd"] },
    { emoji: "🦊🍇", antwoord: "Druiven zijn zuur", fout: ["Druiven plukken", "Jaloers", "Slim"] },
    { emoji: "🐘🚪", antwoord: "Olifant in de kamer", fout: ["Groot dier", "Weg wezen", "Nauw"] },
    { emoji: "🕯️🌬️", antwoord: "Kaars uitblazen", fout: ["Verjaardag", "Licht aan", "Donker"] },
    { emoji: "🥚🐔", antwoord: "Kip en het ei", fout: ["Ontbijt", "Boerderij", "Broeden"] }
  ];
  var volgorde, ronde, score, klaar, begin;
  var kop = document.createElement("h2");
  kop.style.cssText = "margin:0 0 .3rem;font-size:1.05rem;";
  var plaat = document.createElement("div");
  plaat.style.cssText = "font-size:3rem;margin:.4rem 0;";
  var opties = document.createElement("div");
  opties.style.cssText = "display:flex;flex-direction:column;gap:8px;align-items:center;max-width:340px;margin:0 auto;";
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  vlak.appendChild(kop); vlak.appendChild(plaat); vlak.appendChild(opties); vlak.appendChild(meld);

  function nieuw() {
    klaar = false; score = 0; ronde = 0; begin = Date.now();
    volgorde = RAADSELS.slice();
    for (var a = volgorde.length - 1; a > 0; a--) { var b = Math.floor(Math.random() * (a + 1)); var t = volgorde[a]; volgorde[a] = volgorde[b]; volgorde[b] = t; }
    startRonde();
  }

  function startRonde() {
    if (ronde >= volgorde.length) return einde();
    var r = volgorde[ronde];
    kop.textContent = "Raadsel " + (ronde + 1) + " van " + volgorde.length + "  (score " + score + ")";
    meld.textContent = "";
    plaat.textContent = r.emoji;
    var keuzes = [r.antwoord].concat(r.fout);
    for (var a = keuzes.length - 1; a > 0; a--) { var b = Math.floor(Math.random() * (a + 1)); var t = keuzes[a]; keuzes[a] = keuzes[b]; keuzes[b] = t; }
    opties.innerHTML = "";
    keuzes.forEach(function (k) {
      var kn = document.createElement("button");
      kn.type = "button"; kn.className = "knopje klein";
      kn.style.cssText = "width:100%;max-width:320px;font-size:1rem;";
      kn.textContent = k;
      kn.addEventListener("click", function () { kies(k === r.antwoord); });
      opties.appendChild(kn);
    });
    Speelhal.bezig(score);
  }

  function kies(goed) {
    if (klaar) return;
    if (goed) { score += 100; ronde++; meld.textContent = "Goed!"; setTimeout(startRonde, 400); }
    else { score = Math.max(0, score - 25); meld.textContent = "Nee, dat is het niet."; }
    Speelhal.bezig(score);
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: true, detail: "alle raadsels gedaan" });
    kop.textContent = "Klaar! Score " + score;
    plaat.textContent = ""; opties.innerHTML = "";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
