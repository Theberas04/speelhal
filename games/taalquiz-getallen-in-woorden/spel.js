// Taalquiz: tien meerkeuzevragen over getallen in woorden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"v": "Schrijf het getal uit: 21", "k": ["een-twintig", "twintig een", "twintigeneen", "eenentwintig"], "j": 3}, {"v": "Schrijf het getal uit: 15", "k": ["vijftien", "vijftiene", "vijfteen", "vijftig"], "j": 0}, {"v": "Schrijf het getal uit: 100", "k": ["honderd", "hondert", "honder", "hondred"], "j": 0}, {"v": "Schrijf het getal uit: 68", "k": ["zestigacht", "achtentwintig", "achtenzestig", "acht en zestig"], "j": 2}, {"v": "Schrijf het getal uit: 90", "k": ["negentien", "negentig", "negetig", "negenig"], "j": 1}, {"v": "Schrijf het getal uit: 7", "k": ["zeven", "zefen", "seven", "zeve"], "j": 0}, {"v": "Schrijf het getal uit: 44", "k": ["vierenveertig", "vierveertig", "veertenveertig", "veertigvier"], "j": 0}, {"v": "Schrijf het getal uit: 1000", "k": ["duizend", "duizent", "dusend", "duizendt"], "j": 0}, {"v": "Schrijf het getal uit: 12", "k": ["twalf", "twaalv", "twaalfde", "twaalf"], "j": 3}, {"v": "Schrijf het getal uit: 36", "k": ["dertigenzes", "zestigendrie", "zesendertig", "zesenveertig"], "j": 2}];
  var AANTAL = Math.min(10, VRAGEN.length);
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
    teller.textContent = "Vraag " + (ronde + 1) + " van " + lijst.length + " \\u2014 " + score + " punten";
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