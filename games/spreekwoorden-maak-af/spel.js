// Spreekwoorden: maak af: tien meerkeuzevragen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"v": "Maak het spreekwoord af: Wie het laatst lacht, ...", "k": ["krijgt de rekening", "lacht het best", "wint de prijs", "heeft de grootste mond"], "j": 1}, {"v": "Maak het spreekwoord af: Beter een goede buur ...", "k": ["dan een verre vriend", "dan een nieuwe jas", "dan een dure auto", "dan een volle kast"], "j": 0}, {"v": "Maak het spreekwoord af: De aanhouder ...", "k": ["heeft het druk", "verliest altijd", "wint", "geeft op"], "j": 2}, {"v": "Maak het spreekwoord af: Wie niet waagt, ...", "k": ["heeft altijd geluk", "wie niet wint", "krijgt altijd spijt", "blijft altijd thuis"], "j": 1}, {"v": "Maak het spreekwoord af: Oost west, ...", "k": ["bijna thuis", "reizen kost", "nergens beter", "thuis best"], "j": 3}, {"v": "Maak het spreekwoord af: Wie het kleine niet eert, ...", "k": ["krijgt niets cadeau", "mist het grote altijd", "blijft klein van geest", "is het grote niet weerd"], "j": 3}, {"v": "Maak het spreekwoord af: Na regen komt ...", "k": ["onweer", "de wind", "zonneschijn", "de kou"], "j": 2}, {"v": "Maak het spreekwoord af: Al is de leugen nog zo snel, ...", "k": ["ze raakt nooit iemand", "de waarheid achterhaalt haar wel", "men gelooft haar toch", "de tijd verstrijkt haar"], "j": 1}, {"v": "Maak het spreekwoord af: Een appeltje voor ...", "k": ["de reis", "de winter", "de dorst", "de honger"], "j": 2}, {"v": "Maak het spreekwoord af: Zoals het klokje thuis tikt, ...", "k": ["staat het stil", "gaat het altijd mis", "tikt het nergens", "slaat het harder"], "j": 2}];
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