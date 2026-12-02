// Taalquiz: tien meerkeuzevragen over sterke werkwoorden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"v": "Wat is de verleden tijd van 'lopen'?", "k": ["loopte", "lopen", "liep", "loot"], "j": 2}, {"v": "Wat is de verleden tijd van 'zingen'?", "k": ["zongte", "zingt", "zingde", "zong"], "j": 3}, {"v": "Wat is de verleden tijd van 'zwemmen'?", "k": ["zwemte", "zwomt", "zwom", "zwemde"], "j": 2}, {"v": "Wat is de verleden tijd van 'schrijven'?", "k": ["schreef", "schref", "schrijfte", "schrijfde"], "j": 0}, {"v": "Wat is de verleden tijd van 'lezen'?", "k": ["leesde", "lezen", "las", "leeste"], "j": 2}, {"v": "Wat is de verleden tijd van 'vinden'?", "k": ["vondde", "vond", "vindde", "vonde"], "j": 1}, {"v": "Wat is de verleden tijd van 'vallen'?", "k": ["valte", "vielde", "valde", "viel"], "j": 3}, {"v": "Wat is de verleden tijd van 'dragen'?", "k": ["droeg", "draagde", "dreug", "drochte"], "j": 0}, {"v": "Wat is de verleden tijd van 'beginnen'?", "k": ["beginde", "began", "begon", "beginnde"], "j": 2}, {"v": "Wat is de verleden tijd van 'eten'?", "k": ["at", "atte", "eet", "eette"], "j": 0}];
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