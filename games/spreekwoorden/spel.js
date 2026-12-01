// Spreekwoorden: Maak het spreekwoord af.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"v": "Wie het laatst lacht, ...", "k": ["heeft de grootste mond", "wint de prijs", "krijgt de rekening", "lacht het best"], "j": 3}, {"v": "Beter een goede buur ...", "k": ["dan een dure auto", "dan een nieuwe jas", "dan een volle kast", "dan een verre vriend"], "j": 3}, {"v": "De aanhouder ...", "k": ["geeft op", "wint", "verliest altijd", "heeft het druk"], "j": 1}, {"v": "Wie niet waagt, ...", "k": ["krijgt altijd spijt", "blijft altijd thuis", "heeft altijd geluk", "wie niet wint"], "j": 3}, {"v": "Oost west, ...", "k": ["bijna thuis", "nergens beter", "reizen kost", "thuis best"], "j": 3}, {"v": "Wie het kleine niet eert, ...", "k": ["mist het grote altijd", "blijft klein van geest", "is het grote niet weerd", "krijgt niets cadeau"], "j": 2}, {"v": "Na regen komt ...", "k": ["zonneschijn", "onweer", "de kou", "de wind"], "j": 0}, {"v": "Al is de leugen nog zo snel, ...", "k": ["men gelooft haar toch", "ze raakt nooit iemand", "de tijd verstrijkt haar", "de waarheid achterhaalt haar wel"], "j": 3}, {"v": "Een appeltje voor ...", "k": ["de reis", "de honger", "de dorst", "de winter"], "j": 2}, {"v": "Zoals het klokje thuis tikt, ...", "k": ["tikt het nergens", "staat het stil", "slaat het harder", "gaat het altijd mis"], "j": 0}];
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
