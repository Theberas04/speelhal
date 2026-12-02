// Sjoelbak met tellen: mik en gooi om de beurt, wie haalt de meeste punten?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var MAX = 30, RONDES = 5, EENHEID = "punten";
  var pos = 0, richting = 1, raf = null, lopend = false, klaar = false;
  var speler = 0, comp = 0, ronde = 0, aanSpeler = true;

  var kop = document.createElement("p"); kop.className = "klad"; vlak.appendChild(kop);
  var baan = document.createElement("div");
  baan.style.cssText = "position:relative;width:min(320px,84vw);height:46px;margin:.6rem auto;" +
    "background:#eef1f9;border-radius:12px;overflow:hidden";
  var mik = document.createElement("div");
  mik.style.cssText = "position:absolute;top:0;bottom:0;width:8px;background:#2563eb;border-radius:4px;left:0";
  baan.appendChild(mik);
  var midden = document.createElement("div");
  midden.style.cssText = "position:absolute;top:0;bottom:0;left:50%;width:2px;background:#0f9d58";
  baan.appendChild(midden);
  vlak.appendChild(baan);
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje"; knop.textContent = "Gooi";
  knop.style.cssText = "display:block;margin:.4rem auto"; vlak.appendChild(knop);
  var meld = document.createElement("p"); meld.className = "klad"; meld.style.minHeight = "1.2em";
  vlak.appendChild(meld);

  function lus() {
    if (!lopend) return;
    pos += 0.02 * richting;
    if (pos > 1) { pos = 1; richting = -1; } else if (pos < 0) { pos = 0; richting = 1; }
    mik.style.left = (pos * 100) + "%";
    raf = requestAnimationFrame(lus);
  }
  function toon() {
    kop.textContent = "Ronde " + (ronde + 1) + " van " + RONDES + " -- jij " + speler + ", computer " + comp + " " + EENHEID;
  }
  function volgendeBeurt() {
    ronde++;
    if (ronde >= RONDES) return einde();
    aanSpeler = true; startMik();
  }
  function startMik() {
    if (klaar) return;
    aanSpeler = true; lopend = true; pos = 0; richting = 1;
    knop.disabled = false;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
    toon();
  }
  function computer() {
    aanSpeler = false; lopend = false; knop.disabled = true;
    cancelAnimationFrame(raf);
    var nauw = Math.random();
    var punten = Math.round(nauw * MAX * 0.9);
    comp += punten;
    meld.textContent = "De computer haalt " + punten + " " + EENHEID + ".";
    toon(); Speelhal.bezig(speler);
    setTimeout(volgendeBeurt, 700);
  }
  function gooi() {
    if (klaar || !aanSpeler) return;
    lopend = false; cancelAnimationFrame(raf); knop.disabled = true;
    var nauw = 1 - Math.abs(pos - 0.5) * 2;
    var punten = Math.max(0, Math.round(nauw * MAX));
    speler += punten;
    meld.textContent = "Jij haalt " + punten + " " + EENHEID + "!";
    Speelhal.bezig(speler); toon();
    setTimeout(computer, 500);
  }
  function einde() {
    klaar = true; lopend = false; cancelAnimationFrame(raf); knop.disabled = true;
    var gew = speler > comp;
    meld.textContent = gew ? "Je wint! " + speler + " tegen " + comp + "." : "De computer wint: " + comp + " tegen " + speler + ".";
    meld.style.color = gew ? "#0f9d58" : "#c0272d";
    kop.textContent = "Klaar.";
    Speelhal.klaar({ score: speler, zetten: RONDES, gewonnen: gew, detail: speler + " tegen " + comp + " " + EENHEID });
  }
  function nieuw() {
    speler = 0; comp = 0; ronde = 0; klaar = false; meld.textContent = "";
    Speelhal.bezig(0); startMik();
  }
  knop.addEventListener("click", gooi);
  window.spelOpnieuw = nieuw;
  nieuw();
})();
