// Gezegdes: Welk gezegde past?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"v": "Je wacht rustig af voordat je iets doet.", "k": ["water naar de zee dragen", "de kat uit de boom kijken", "boter bij de vis", "de spijker op de kop slaan"], "j": 1}, {"v": "Je betaalt meteen, zonder uitstel.", "k": ["boter bij de vis", "een appeltje voor de dorst", "met de deur in huis vallen", "de kool en de geit sparen"], "j": 0}, {"v": "Je raakt precies de kern van de zaak.", "k": ["de spijker op de kop slaan", "iemand naar de kroon steken", "tussen wal en schip vallen", "water naar de zee dragen"], "j": 0}, {"v": "Je komt meteen ter zake, zonder inleiding.", "k": ["met de deur in huis vallen", "boter bij de vis", "de kool en de geit sparen", "de kat uit de boom kijken"], "j": 0}, {"v": "Je doet iets dat eigenlijk overbodig is.", "k": ["een appeltje voor de dorst", "iemand naar de kroon steken", "water naar de zee dragen", "de spijker op de kop slaan"], "j": 2}, {"v": "Je houdt beide partijen tevreden.", "k": ["de kool en de geit sparen", "tussen wal en schip vallen", "met de deur in huis vallen", "boter bij de vis"], "j": 0}, {"v": "Je legt geld opzij voor later.", "k": ["boter bij de vis", "water naar de zee dragen", "een appeltje voor de dorst", "de kat uit de boom kijken"], "j": 2}, {"v": "Je wilt twee dingen in een keer regelen.", "k": ["de kool en de geit sparen", "twee vliegen in een klap", "de spijker op de kop slaan", "iemand naar de kroon steken"], "j": 1}, {"v": "Je voelt je helemaal op je gemak.", "k": ["tussen wal en schip vallen", "met de handen in het haar zitten", "zich als een vis in het water voelen", "water naar de zee dragen"], "j": 2}];
  var AANTAL = Math.min(8, VRAGEN.length);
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
    klad.textContent = "Kies het juiste antwoord.";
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
