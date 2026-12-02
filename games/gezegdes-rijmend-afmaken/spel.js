// Gezegdes: rijmend afmaken: tien meerkeuzevragen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"v": "Maak af: Al draagt een aap een gouden ring, ...", "k": ["hij eet het liefst een kring", "het is en blijft een lelijk ding", "dan zingt hij heel de lente", "hij blijft toch wel een koning"], "j": 1}, {"v": "Maak af: Al te goed is ...", "k": ["altijd recht", "niet zo slecht", "buurmans gek", "veel te veel"], "j": 2}, {"v": "Maak af: Wie a zegt, moet ook ...", "k": ["c zeggen", "b zeggen", "zwijgen", "stoppen"], "j": 1}, {"v": "Maak af: Hoge bomen vangen ...", "k": ["veel zon", "veel wind", "geen blad", "de maan"], "j": 1}, {"v": "Maak af: Een ezel stoot zich in het gemeen geen tweemaal aan dezelfde ...", "k": ["maan", "grond", "steen", "been"], "j": 2}, {"v": "Maak af: Beter ten halve gekeerd dan ...", "k": ["ten hele gedwaald", "veel te laat", "nooit geleerd", "totaal verkeerd"], "j": 0}, {"v": "Maak af: Wie goed doet, ...", "k": ["niets verliest", "goed ontmoet", "altijd wint", "kwaad zaait"], "j": 1}, {"v": "Maak af: Boontje komt om zijn ...", "k": ["daglon", "boontje", "loontje", "kroontje"], "j": 2}, {"v": "Maak af: Wie zijn billen brandt, moet op de ...", "k": ["blaren zitten", "stoel blijven", "banken zitten", "grond slapen"], "j": 0}, {"v": "Maak af: Eind goed, ...", "k": ["half goed", "nog niet goed", "al goed", "veel te laat"], "j": 2}];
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