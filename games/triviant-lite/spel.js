// Triviant-lite: vragen uit zes vakken; elk goed antwoord is punten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [
    {"v":"[Aardrijkskunde] Wat is de hoofdstad van Frankrijk?","k":["Parijs","Lyon","Marseille","Nice"],"j":0},
    {"v":"[Geschiedenis] In welk jaar viel de Berlijnse Muur?","k":["1989","1975","1999","1961"],"j":0},
    {"v":"[Natuur] Hoeveel poten heeft een spin?","k":["Acht","Zes","Tien","Vier"],"j":0},
    {"v":"[Kunst] Wie schilderde de Nachtwacht?","k":["Rembrandt","Van Gogh","Vermeer","Monet"],"j":0},
    {"v":"[Sport] Hoeveel spelers staan er per team in het veld bij voetbal?","k":["Elf","Tien","Negen","Twaalf"],"j":0},
    {"v":"[Wetenschap] Welk gas ademen planten in?","k":["Koolstofdioxide","Zuurstof","Stikstof","Waterstof"],"j":0},
    {"v":"[Aardrijkskunde] Welke rivier stroomt door Egypte?","k":["De Nijl","De Amazone","De Rijn","De Donau"],"j":0},
    {"v":"[Geschiedenis] Wie was de eerste mens op de maan?","k":["Neil Armstrong","Buzz Aldrin","Joeri Gagarin","John Glenn"],"j":0},
    {"v":"[Natuur] Wat is het grootste dier op aarde?","k":["De blauwe vinvis","De olifant","De giraffe","De walrus"],"j":0},
    {"v":"[Kunst] Hoeveel snaren heeft een standaard gitaar?","k":["Zes","Vijf","Zeven","Vier"],"j":0},
    {"v":"[Sport] Hoe vaak wordt het WK voetbal gehouden?","k":["Elke vier jaar","Elke twee jaar","Elk jaar","Elke vijf jaar"],"j":0},
    {"v":"[Wetenschap] Hoeveel is 7 keer 8?","k":["56","54","64","48"],"j":0},
    {"v":"[Aardrijkskunde] Wat is het kleinste land ter wereld?","k":["Vaticaanstad","Monaco","Malta","Luxemburg"],"j":0},
    {"v":"[Natuur] Welke kleur heeft chlorofyl?","k":["Groen","Rood","Blauw","Geel"],"j":0}
  ];
  var AANTAL = 10;
  var lijst, ronde, score, slot, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:14px;align-items:center;max-width:660px;width:100%";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function nieuw() {
    lijst = VRAGEN.slice().sort(function () { return Math.random() - 0.5; }).slice(0, AANTAL);
    ronde = 0; score = 0; slot = false; klaar = false;
    klad.textContent = "Kies het juiste antwoord bij elke vraag.";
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
    slot = false; ronde++;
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
    var teller = document.createElement("p"); teller.className = "klad";
    teller.textContent = "Vraag " + (ronde + 1) + " van " + lijst.length + "  (score " + score + ")";
    scherm.appendChild(teller);
    var kop = document.createElement("p");
    kop.style.cssText = "font-size:1.1rem;font-weight:600;text-align:center;margin:0";
    kop.textContent = vraag.v;
    scherm.appendChild(kop);
    var bord = document.createElement("div");
    bord.style.cssText = "display:flex;flex-direction:column;gap:8px;width:100%";
    vraag.k.forEach(function (optie, i) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje klein"; knop.style.width = "100%";
      knop.textContent = optie;
      knop.addEventListener("click", function () { kies(i); });
      bord.appendChild(knop);
    });
    scherm.appendChild(bord);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();