// Leenwoorden uit het Engels: Wat betekent dit Engelse leenwoord?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"v": "computer", "k": ["rekenaar", "telefoon", "televisie", "schrijfmachine"], "j": 0}, {"v": "manager", "k": ["kassier", "schoonmaker", "bode", "leidinggevende"], "j": 3}, {"v": "weekend", "k": ["werkweek", "vakantie", "weekeinde", "feestdag"], "j": 2}, {"v": "team", "k": ["wedstrijd", "ploeg", "clubhuis", "tribune"], "j": 1}, {"v": "goal", "k": ["doelpunt", "scheidsrechter", "veld", "keeper"], "j": 0}, {"v": "laptop", "k": ["beeldscherm", "draagbare computer", "toetsenbord", "printer"], "j": 1}, {"v": "fitness", "k": ["conditietraining", "gewichten", "hardloopbaan", "sportschool"], "j": 0}, {"v": "cool", "k": ["koud", "gaaf", "raar", "vervelend"], "j": 1}, {"v": "browser", "k": ["muis", "internetprogramma", "kabel", "e-mail"], "j": 1}, {"v": "publiek", "k": ["toeschouwers", "jury", "sponsors", "personeel"], "j": 0}];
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
