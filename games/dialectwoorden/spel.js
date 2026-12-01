// Dialectwoorden: Wat betekent dit Brabantse woord?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"v": "Houdoe", "k": ["goedemorgen", "tot ziens", "dank je wel", "hoe gaat het"], "j": 1}, {"v": "Gij", "k": ["hij", "wij", "jij", "zij"], "j": 2}, {"v": "Bakkes", "k": ["schotel", "gezicht", "beker", "boterham"], "j": 1}, {"v": "Kwebbelen", "k": ["lekker eten", "hard werken", "snel lopen", "veel kletsen"], "j": 3}, {"v": "Smikkelen", "k": ["knoeien", "smakelijk eten", "schommelen", "lachen"], "j": 1}, {"v": "Aanstonds", "k": ["altijd", "gisteren", "lang geleden", "zo meteen"], "j": 3}, {"v": "Peuk", "k": ["klopje", "stuk hout", "sigaret", "broodje"], "j": 2}, {"v": "Schooien", "k": ["schoolgaan", "verhuizen", "sjouwen", "bedelen"], "j": 3}, {"v": "Kek", "k": ["krom", "gekookt", "leuk", "koud"], "j": 2}];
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
