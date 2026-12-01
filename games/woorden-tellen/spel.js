// Spreekwoorden: Maak het spreekwoord af.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"v": "Hoeveel woorden bevat: \"De fietsbel van de postbode rinkelt luid door de stille straat.\"", "k": ["13", "12", "10", "11"], "j": 3}, {"v": "Hoeveel woorden bevat: \"In het weekend wandelen mijn ouders graag langs de brede rivier.\"", "k": ["13", "11", "10", "12"], "j": 1}, {"v": "Hoeveel woorden bevat: \"Het kleine meisje leest elke avond een spannend boek in bed.\"", "k": ["10", "12", "13", "11"], "j": 3}, {"v": "Hoeveel woorden bevat: \"Morgen brengt de bakker vers brood naar alle huizen in de buurt.\"", "k": ["11", "12", "13", "14"], "j": 1}, {"v": "Hoeveel woorden bevat: \"Op zondag schaatsen de kinderen op het bevroren meer achter het dorp.\"", "k": ["13", "12", "14", "11"], "j": 1}, {"v": "Hoeveel woorden bevat: \"Gisteren vond de buurman een oude sleutel onder de houten vloer.\"", "k": ["10", "13", "12", "11"], "j": 3}, {"v": "Hoeveel woorden bevat: \"De jonge kat jaagt op muizen tussen de hoge struiken in de tuin.\"", "k": ["14", "15", "13", "12"], "j": 2}];
  var AANTAL =
 Math.min(8, VRAGEN.length);
  var lijst, ronde, score, slot, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:14px;align-items:center;max-width:660px;width:100%";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    lijst = VRAGEN.slice().sort(function () { return Math.random() - 0.5; }).slice(0, AANTAL);
    ronde = 0; score = 0; slot = false; klaar = false;
    klad.textContent = "Hoeveel woorden tel je?";
    Speelhal.bezig(0);
    teken();
  }

  function kies(i) {
    if (klaar || slot) return;
    var vraag = lijst[ronde];
    slot = true;
    if (i === vraag.j) { score += 10; klad.textContent = "Goed!"; }
    else { klad.textContent = "Helaas, het juiste antwoord is: " + vraag.k[vraag.j] + "."; }
    Speelhal.bezig(score);
    setTimeout(volgende, 900);
  }

  function volgende() {
    slot = false;
    ronde++;
    if (ronde >= lijst.length) return einde();
    teken();
  }

  function einde() {
    klaar = true;
    var max = lijst.length * 10;
    klad.textContent = "Klaar! " + score + " van " + max + " punten.";
    Speelhal.klaar({ score: score, gewonnen: score >= max / 2, detail: score / 10 + " van " + lijst.length + " goed" });
  }

  function teken() {
    scherm.innerHTML = "";
    var vraag = lijst[ronde];
    var teller = document.createElement("p");
    teller.className = "klad";
    teller.textContent = "Vraag " + (ronde + 1) + " van " + lijst.length;
    scherm.appendChild(teller);
    var kop = document.createElement("p");
    kop.style.cssText = "font-size:1.1rem;font-weight:600;text-align:center;margin:0";
    kop.textContent = vraag.v;
    scherm.appendChild(kop);
    var bord = document.createElement("div");
    bord.style.cssText = "display:flex;flex-direction:column;gap:8px;width:100%";
    vraag.k.forEach(function (optie, i) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje klein";
      knop.style.width = "100%";
      knop.textContent = optie;
      knop.addEventListener("click", function () { kies(i); });
      bord.appendChild(knop);
    });
    scherm.appendChild(bord);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
