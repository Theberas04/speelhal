// Puzzel: de kapotte lift -- vind de juiste verdiepingen
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RONDEN = [{"vraag": "Een man woont hoog in een flat. 's Ochtends neemt hij de lift helemaal naar beneden. 's Avonds gaat hij met de lift naar de negende verdieping en loopt de laatste verdiepingen. Waarom gaat hij 's avonds niet helemaal naar boven?", "opties": ["Hij is te klein om bij de knop van zijn verdieping te komen", "De lift is 's avonds kapot", "Hij wil graag bewegen", "De bovenste knop bestaat niet"], "juist": 0}, {"vraag": "In een lift met vier knoppen (1, 2, 3, 4) wordt de derde knop nooit ingedrukt. Hoeveel verdiepingen worden er dan wel gebruikt?", "opties": ["Drie", "Vier", "Twee", "Eén"], "juist": 0}, {"vraag": "De lift staat op verdieping 5. Hij gaat 3 omhoog, dan 6 omlaag en dan 4 omhoog. Op welke verdieping staat hij nu?", "opties": ["Verdieping 6", "Verdieping 8", "Verdieping 5", "Verdieping 4"], "juist": 0}, {"vraag": "Een flat heeft 10 verdiepingen. De lift stopt alleen op even verdiepingen. Op hoeveel verdiepingen stopt hij dan (zonder de begane grond)?", "opties": ["Vijf", "Tien", "Vier", "Zes"], "juist": 0}, {"vraag": "De lift gaat sneller als er minder mensen in staan. Met 4 mensen duurt een rit 40 seconden. Hoe lang duurt dezelfde rit met 2 mensen ongeveer?", "opties": ["Ongeveer 20 seconden", "Even lang", "Ongeveer 80 seconden", "Precies 40 seconden"], "juist": 0}, {"vraag": "Iemand stapt in op verdieping 2 en gaat naar verdieping 7. Daarna terug naar verdieping 3. Hoeveel verdiepingen reist hij in totaal?", "opties": ["Negen", "Tien", "Vijf", "Zeven"], "juist": 0}];
  var ronde, goed, klaar, wacht, begonnen, startTijd;
  var vraagvak = document.createElement("p");
  vraagvak.style.cssText = "font-size:1.05rem;margin:6px 0 14px;line-height:1.4;";
  var knoppen = document.createElement("div");
  knoppen.className = "grid";
  knoppen.style.gridTemplateColumns = "1fr";
  knoppen.style.gap = "10px";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(vraagvak);
  vlak.appendChild(knoppen);
  vlak.appendChild(klad);

  function nieuw() {
    ronde = 0; goed = 0; klaar = false; wacht = false; begonnen = false; startTijd = 0;
    Speelhal.bezig(0);
    klad.textContent = "Lees goed en kies het antwoord dat klopt.";
    toon();
  }
  function toon() {
    if (ronde >= RONDEN.length) { einde(); return; }
    if (!begonnen) { begonnen = true; startTijd = Date.now(); }
    var v = RONDEN[ronde];
    vraagvak.textContent = "Vraag " + (ronde + 1) + " van " + RONDEN.length + ": " + v.vraag;
    knoppen.innerHTML = "";
    wacht = false;
    v.opties.forEach(function (o, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.cssText = "text-align:left;padding:14px;";
      b.textContent = o;
      b.addEventListener("click", function () { kies(i, b); });
      knoppen.appendChild(b);
    });
  }
  function kies(i, b) {
    if (klaar || wacht) return;
    wacht = true;
    if (i === RONDEN[ronde].juist) { goed++; Speelhal.bezig(goed); b.style.background = "#0f9d58"; b.style.color = "#fff"; }
    else b.style.background = "#c0272d", b.style.color = "#fff";
    ronde++;
    setTimeout(function () { if (!klaar) toon(); }, 500);
  }
  function einde() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: goed, tijdMs: Date.now() - startTijd, zetten: RONDEN.length, gewonnen: goed > 0,
      detail: goed + " van " + RONDEN.length + " goed" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
