// Uitdrukkingen: Wat betekent de uitdrukking?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"v": "De kat uit de boom kijken", "k": ["boos worden", "de kat voeren", "eerst rustig afwachten", "de kat roepen"], "j": 2}, {"v": "Een appeltje voor de dorst hebben", "k": ["dorst hebben", "appels bewaren", "honger hebben", "geld opzijgelegd hebben"], "j": 3}, {"v": "De spijker op de kop slaan", "k": ["precies de kern raken", "hard werken", "boos worden", "een spijker recht slaan"], "j": 0}, {"v": "Met de deur in huis vallen", "k": ["meteen ter zake komen", "de deur dichtslaan", "hard slaan", "onverwacht bezoek krijgen"], "j": 0}, {"v": "Boter bij de vis doen", "k": ["boter smeren", "meteen betalen", "vissen gaan", "onderhandelen"], "j": 1}, {"v": "Iemand naar de kroon steken", "k": ["iemand bekronen", "iemand overtroeven", "iemand feliciteren", "iemand helpen"], "j": 1}, {"v": "Met de handen in het haar zitten", "k": ["radeloos zijn", "kapper spelen", "haar kammen", "hard werken"], "j": 0}, {"v": "Tussen wal en schip vallen", "k": ["een keuze maken", "buiten de boot vallen", "in het water vallen", "vissen"], "j": 1}, {"v": "Water naar de zee dragen", "k": ["iets overbodigs doen", "geld verdienen", "gaan varen", "water halen"], "j": 0}, {"v": "De kool en de geit sparen", "k": ["een maaltijd koken", "beide partijen tevreden houden", "zuinig zijn", "dieren voeren"], "j": 1}];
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
